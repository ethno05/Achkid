import React, { useEffect, useState } from 'react';
import { type User } from 'firebase/auth';
import {
  collection,
  doc,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where,
  type Timestamp,
} from 'firebase/firestore';
import { CheckCircle2, Clock, LogOut, X, XCircle } from 'lucide-react';
import {
  ADMIN_EMAIL,
  db,
  handleFirestoreError,
  OperationType,
  signInWithGoogle,
  signOutUser,
} from '../firebase';

interface ReservationRecord {
  id: string;
  referenceCode: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  eventType: string;
  eventDate: string;
  guestCount: number;
  formulaId: string;
  formulaName: string;
  selectedDishes: string[];
  venueCity: string;
  estimatedTotal: number;
  notes: string;
  status: 'en_attente' | 'confirmee' | 'annulee';
  ownerUid: string;
  createdAt?: Timestamp | null;
}

interface BookingsModalProps {
  isOpen: boolean;
  authReady: boolean;
  user: User | null;
  onClose: () => void;
}

export const BookingsModal: React.FC<BookingsModalProps> = ({
  isOpen,
  authReady,
  user,
  onClose,
}) => {
  const [bookings, setBookings] = useState<ReservationRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [statusFilter, setStatusFilter] = useState<'toutes' | 'en_attente' | 'confirmee' | 'annulee'>('toutes');
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [fatalError, setFatalError] = useState<Error | null>(null);

  if (fatalError) {
    throw fatalError;
  }

  const isAdmin = Boolean(user && user.emailVerified && user.email === ADMIN_EMAIL);

  useEffect(() => {
    if (!isOpen || !authReady || !user || !user.emailVerified) {
      setBookings([]);
      return;
    }

    setLoading(true);
    const colRef = collection(db, 'reservations');
    const q = isAdmin
      ? query(colRef, orderBy('createdAt', 'desc'), limit(50))
      : query(colRef, where('ownerUid', '==', user.uid), limit(50));

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const items: ReservationRecord[] = snapshot.docs.map((d) => {
          const data = d.data();
          return {
            id: d.id,
            referenceCode: String(data.referenceCode ?? ''),
            clientName: String(data.clientName ?? ''),
            clientEmail: String(data.clientEmail ?? ''),
            clientPhone: String(data.clientPhone ?? ''),
            eventType: String(data.eventType ?? ''),
            eventDate: String(data.eventDate ?? ''),
            guestCount: Number(data.guestCount ?? 0),
            formulaId: String(data.formulaId ?? ''),
            formulaName: String(data.formulaName ?? ''),
            selectedDishes: Array.isArray(data.selectedDishes) ? data.selectedDishes : [],
            venueCity: String(data.venueCity ?? ''),
            estimatedTotal: Number(data.estimatedTotal ?? 0),
            notes: String(data.notes ?? ''),
            status: (data.status as ReservationRecord['status']) ?? 'en_attente',
            ownerUid: String(data.ownerUid ?? ''),
            createdAt: data.createdAt ?? null,
          };
        });

        // Client-side sort for user query so no composite index is required
        items.sort((a, b) => {
          const tA = a.createdAt?.toMillis?.() ?? 0;
          const tB = b.createdAt?.toMillis?.() ?? 0;
          return tB - tA;
        });

        setBookings(items);
        setLoading(false);
      },
      (error) => {
        setLoading(false);
        try {
          handleFirestoreError(error, OperationType.LIST, 'reservations');
        } catch (wrapped) {
          setFatalError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
        }
      },
    );

    return unsubscribe;
  }, [isOpen, authReady, user, isAdmin]);

  if (!isOpen) return null;

  const filteredBookings =
    statusFilter === 'toutes'
      ? bookings
      : bookings.filter((b) => b.status === statusFilter);

  const handleStatusUpdate = async (
    item: ReservationRecord,
    newStatus: 'confirmee' | 'annulee',
  ) => {
    setUpdatingId(item.id);
    try {
      await updateDoc(doc(db, 'reservations', item.id), {
        status: newStatus,
        updatedAt: serverTimestamp(),
      });
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.UPDATE, `reservations/${item.id}`);
      } catch (wrapped) {
        setFatalError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    } finally {
      setUpdatingId(null);
    }
  };

  const renderStatusLabel = (status: ReservationRecord['status']) => {
    if (status === 'confirmee') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3B5F3E]">
          <CheckCircle2 className="w-4 h-4" />
          <span>Confirmée par Achkid</span>
        </span>
      );
    }
    if (status === 'annulee') {
      return (
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#614E48]">
          <XCircle className="w-4 h-4" />
          <span>Annulée</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7A0F1D]">
        <Clock className="w-4 h-4" />
        <span>En attente de validation</span>
      </span>
    );
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Mes Réservations Achkid"
      className="fixed inset-0 z-50 bg-[#221512]/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[88vh] bg-[#F7F2E9] border border-[#D4AF37] rounded-2xl shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 bg-[#7A0F1D] text-[#F7F2E9] flex items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-[#D4AF37]">
              {isAdmin ? 'Espace Gestion Traiteur' : 'Suivi de vos réceptions'}
            </p>
            <h2 className="font-display text-2xl font-semibold">
              {isAdmin ? 'Toutes les demandes de réservation' : 'Mes réservations'}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {user && (
              <button
                type="button"
                onClick={() => signOutUser()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#5C0B15] text-[#F7F2E9] rounded-lg hover:bg-[#490810] transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Déconnexion</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer la fenêtre"
              className="w-9 h-9 rounded-lg bg-[#5C0B15] text-[#F7F2E9] flex items-center justify-center hover:bg-[#490810] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {!authReady ? (
            <p className="text-sm text-[#614E48] text-center py-10">
              Vérification de votre session...
            </p>
          ) : !user ? (
            <div className="bg-white border border-[#D4AF37]/40 rounded-xl p-8 text-center max-w-md mx-auto my-4">
              <p className="font-arabic text-2xl text-[#7A0F1D] mb-2" dir="rtl" lang="ar">
                أشكيد
              </p>
              <h3 className="font-display text-2xl font-semibold text-[#221512]">
                Accédez à vos réservations
              </h3>
              <p className="text-sm text-[#614E48] mt-2 mb-6 leading-relaxed">
                Connectez-vous avec votre compte Google pour consulter le statut de vos demandes de devis ou gérer vos événements à venir.
              </p>
              <button
                type="button"
                onClick={() => signInWithGoogle()}
                className="w-full py-3 px-5 bg-[#7A0F1D] text-[#F7F2E9] text-sm font-medium rounded-lg hover:bg-[#5C0B15] transition-colors cursor-pointer"
              >
                Continuer avec Google
              </button>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Filter Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs text-[#614E48]">
                  Compte : <strong className="text-[#221512]">{user.email}</strong>
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {(['toutes', 'en_attente', 'confirmee', 'annulee'] as const).map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setStatusFilter(s)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer ${
                        statusFilter === s
                          ? 'bg-[#7A0F1D] text-[#F7F2E9]'
                          : 'bg-white text-[#614E48] border border-[#D4AF37]/35 hover:text-[#221512]'
                      }`}
                    >
                      {s === 'toutes'
                        ? 'Toutes'
                        : s === 'en_attente'
                          ? 'En attente'
                          : s === 'confirmee'
                            ? 'Confirmées'
                            : 'Annulées'}
                    </button>
                  ))}
                </div>
              </div>

              {loading ? (
                <p className="text-sm text-[#614E48] text-center py-10">
                  Chargement des dossiers en cours...
                </p>
              ) : filteredBookings.length === 0 ? (
                <div className="bg-white border border-[#D4AF37]/35 rounded-xl p-8 text-center">
                  <p className="font-display text-2xl text-[#221512]">
                    Aucune réservation enregistrée
                  </p>
                  <p className="text-sm text-[#614E48] mt-1">
                    Complétez le formulaire de réservation pour créer votre premier dossier traiteur.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredBookings.map((item) => (
                    <article
                      key={item.id}
                      className="bg-white border border-[#D4AF37]/40 rounded-xl p-5 space-y-3"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <div className="flex items-center gap-2 text-xs text-[#614E48]">
                            <span className="font-mono font-semibold text-[#7A0F1D]">
                              {item.referenceCode}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{item.eventType}</span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{item.eventDate}</span>
                          </div>
                          <h3 className="font-display text-xl font-semibold text-[#221512] mt-0.5">
                            {item.clientName} — {item.formulaName}
                          </h3>
                        </div>

                        {renderStatusLabel(item.status)}
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs text-[#614E48] pt-2 border-t border-[#D4AF37]/20">
                        <div>
                          <span className="block text-[#614E48]/80">Convives &amp; Lieu</span>
                          <span className="font-medium text-[#221512] tabular-nums">
                            {item.guestCount} pers. · {item.venueCity}
                          </span>
                        </div>
                        <div>
                          <span className="block text-[#614E48]/80">Contact</span>
                          <span className="font-medium text-[#221512]">
                            {item.clientPhone}
                          </span>
                        </div>
                        <div>
                          <span className="block text-[#614E48]/80">Estimation</span>
                          <span className="font-semibold text-[#7A0F1D] tabular-nums">
                            {item.estimatedTotal.toLocaleString('fr-FR')} € TTC
                          </span>
                        </div>
                      </div>

                      {item.selectedDishes.length > 0 && (
                        <p className="text-xs text-[#614E48]">
                          <strong className="text-[#221512]">Plats :</strong>{' '}
                          {item.selectedDishes.join(' · ')}
                        </p>
                      )}

                      {item.notes && (
                        <p className="text-xs text-[#614E48] italic">
                          « {item.notes} »
                        </p>
                      )}

                      {/* Actions */}
                      <div className="pt-2 flex flex-wrap items-center justify-end gap-2">
                        {isAdmin && item.status !== 'confirmee' && (
                          <button
                            type="button"
                            disabled={updatingId === item.id}
                            onClick={() => handleStatusUpdate(item, 'confirmee')}
                            className="px-3.5 py-1.5 text-xs font-medium bg-[#3B5F3E] text-[#F7F2E9] rounded-lg hover:bg-[#2F4D32] disabled:opacity-50 transition-colors cursor-pointer"
                          >
                            Confirmer la réservation
                          </button>
                        )}
                        {(isAdmin || item.status === 'en_attente') &&
                          item.status !== 'annulee' && (
                            <button
                              type="button"
                              disabled={updatingId === item.id}
                              onClick={() => handleStatusUpdate(item, 'annulee')}
                              className="px-3.5 py-1.5 text-xs font-medium border border-[#7A0F1D]/40 text-[#7A0F1D] rounded-lg hover:bg-[#7A0F1D]/10 disabled:opacity-50 transition-colors cursor-pointer"
                            >
                              Annuler la demande
                            </button>
                          )}
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
