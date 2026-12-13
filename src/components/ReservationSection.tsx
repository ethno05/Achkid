import React, { useEffect, useMemo, useState } from 'react';
import { type User } from 'firebase/auth';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { Calendar, CheckCircle2, MapPin, ShieldCheck, Trash2, Users } from 'lucide-react';
import {
  CATERING_FORMULAS,
  MENU_ITEMS,
} from '../data/cateringData';
import {
  db,
  handleFirestoreError,
  OperationType,
  signInWithGoogle,
} from '../firebase';
import { AchkidLogo } from './AchkidLogo';

const EVENT_TYPES = [
  'Mariage',
  'Fiançailles',
  "Réception d'entreprise",
  'Dîner privé',
  'Baptême / Henné',
] as const;

type EventType = (typeof EVENT_TYPES)[number];

interface ReservationSectionProps {
  user: User | null;
  selectedFormulaId: string;
  selectedDishes: string[];
  onChangeFormulaId: (formulaId: string) => void;
  onRemoveDish: (dishName: string) => void;
  onOpenBookingsModal: () => void;
}

interface ConfirmedBooking {
  referenceCode: string;
  clientName: string;
  clientEmail: string;
  eventType: string;
  eventDate: string;
  guestCount: number;
  formulaName: string;
  venueCity: string;
  estimatedTotal: number;
  selectedDishes: string[];
  linkedAccount: boolean;
}

function generateReferenceCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = 'ACH-';
  for (let i = 0; i < 6; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

function generateDocId(): string {
  const randomPart = Math.random().toString(36).slice(2, 10);
  return `res_${Date.now()}_${randomPart}`;
}

export const ReservationSection: React.FC<ReservationSectionProps> = ({
  user,
  selectedFormulaId,
  selectedDishes,
  onChangeFormulaId,
  onRemoveDish,
  onOpenBookingsModal,
}) => {
  const todayStr = useMemo(() => {
    const d = new Date();
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }, []);

  const [eventType, setEventType] = useState<EventType>('Mariage');
  const [eventDate, setEventDate] = useState('');
  const [guestCount, setGuestCount] = useState<number>(80);
  const [venueCity, setVenueCity] = useState('');
  const [clientName, setClientName] = useState(user?.displayName ?? '');
  const [clientEmail, setClientEmail] = useState(user?.email ?? '');
  const [clientPhone, setClientPhone] = useState('');
  const [notes, setNotes] = useState('');

  const [formError, setFormError] = useState<string | null>(null);
  const [fatalError, setFatalError] = useState<Error | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmed, setConfirmed] = useState<ConfirmedBooking | null>(null);

  useEffect(() => {
    if (user?.displayName && !clientName) {
      setClientName(user.displayName);
    }
    if (user?.email && !clientEmail) {
      setClientEmail(user.email);
    }
  }, [user, clientName, clientEmail]);

  if (fatalError) {
    throw fatalError;
  }

  const selectedFormula = useMemo(() => {
    return CATERING_FORMULAS.find((f) => f.id === selectedFormulaId) ?? null;
  }, [selectedFormulaId]);

  const estimatedTotal = useMemo(() => {
    const count = Number.isFinite(guestCount) ? Math.max(10, Math.min(2000, guestCount)) : 10;
    if (selectedFormula) {
      return count * selectedFormula.pricePerGuest;
    }
    // Custom selection: average selected dish prices or base 45 EUR/guest
    if (selectedDishes.length > 0) {
      const matchedPrices = selectedDishes
        .map((name) => MENU_ITEMS.find((m) => m.name === name)?.pricePerGuest ?? 22)
        .reduce((acc, val) => acc + val, 0);
      return Math.min(1000000, count * matchedPrices);
    }
    return count * 45;
  }, [guestCount, selectedFormula, selectedDishes]);

  const handleGoogleConnect = async () => {
    try {
      const signedInUser = await signInWithGoogle();
      if (!clientName.trim() && signedInUser.displayName) {
        setClientName(signedInUser.displayName);
      }
      if (!clientEmail.trim() && signedInUser.email) {
        setClientEmail(signedInUser.email);
      }
    } catch (error) {
      console.error('Google Sign-In error:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    const cleanName = clientName.trim();
    const cleanEmail = clientEmail.trim();
    const cleanPhone = clientPhone.trim();
    const cleanVenue = venueCity.trim();
    const cleanNotes = notes.trim().slice(0, 1000);

    if (cleanName.length < 2 || cleanName.length > 100) {
      setFormError('Veuillez saisir votre nom complet (entre 2 et 100 caractères).');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail) || cleanEmail.length > 160) {
      setFormError('Veuillez saisir une adresse e-mail valide.');
      return;
    }
    if (cleanPhone.length < 8 || cleanPhone.length > 30) {
      setFormError('Veuillez indiquer un numéro de téléphone valide (8 caractères minimum).');
      return;
    }
    if (!/^\d{4}-\d{2}-\d{2}$/.test(eventDate) || eventDate < todayStr) {
      setFormError('Veuillez choisir une date future valide pour votre réception.');
      return;
    }
    if (!Number.isInteger(guestCount) || guestCount < 10 || guestCount > 2000) {
      setFormError('Le nombre de convives doit être compris entre 10 et 2 000 personnes.');
      return;
    }
    if (cleanVenue.length < 2 || cleanVenue.length > 120) {
      setFormError('Veuillez indiquer la ville ou le lieu de votre réception.');
      return;
    }

    const formulaId = selectedFormula ? selectedFormula.id : 'sur-mesure';
    const formulaName = selectedFormula ? selectedFormula.name : 'Menu Sur Mesure';
    const boundedDishes = selectedDishes.slice(0, 15).map((d) => d.slice(0, 80));
    const referenceCode = generateReferenceCode();
    const docId = generateDocId();
    const ownerUid = user && user.emailVerified ? user.uid : '';

    const payload = {
      referenceCode,
      clientName: cleanName,
      clientEmail: cleanEmail,
      clientPhone: cleanPhone,
      eventType,
      eventDate,
      guestCount,
      formulaId,
      formulaName,
      selectedDishes: boundedDishes,
      venueCity: cleanVenue,
      estimatedTotal,
      notes: cleanNotes,
      status: 'en_attente' as const,
      ownerUid,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    setIsSubmitting(true);
    try {
      await setDoc(doc(db, 'reservations', docId), payload);
      setConfirmed({
        referenceCode,
        clientName: cleanName,
        clientEmail: cleanEmail,
        eventType,
        eventDate,
        guestCount,
        formulaName,
        venueCity: cleanVenue,
        estimatedTotal,
        selectedDishes: boundedDishes,
        linkedAccount: ownerUid !== '',
      });
    } catch (error) {
      try {
        handleFirestoreError(error, OperationType.CREATE, `reservations/${docId}`);
      } catch (wrapped) {
        setFatalError(wrapped instanceof Error ? wrapped : new Error(String(wrapped)));
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="reservation" className="bg-[#F7F2E9] py-16 lg:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mb-10">
          <div className="flex items-center gap-2.5 text-xs uppercase tracking-[0.18em] text-[#7A0F1D] font-semibold mb-2">
            <span>Réservation &amp; Devis</span>
            <span aria-hidden="true">·</span>
            <span className="font-arabic text-base normal-case tracking-normal text-[#B69024]" dir="rtl" lang="ar">
              حجز موعد
            </span>
          </div>
          <h2
            className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#221512]"
            style={{ textWrap: 'balance' }}
          >
            Réservez votre date auprès de la Maison Achkid
          </h2>
          <p className="text-[#614E48] text-base mt-3 leading-relaxed">
            Indiquez les détails de votre événement pour bloquer une option de date et recevoir votre proposition gastronomique personnalisée sous 24 heures.
          </p>
        </div>

        {confirmed ? (
          <div className="bg-white border-2 border-[#D4AF37] rounded-2xl p-8 sm:p-10 max-w-3xl mx-auto shadow-sm">
            <div className="flex flex-col items-center text-center pb-6 border-b border-[#D4AF37]/30">
              <AchkidLogo variant="compact" tone="dark" className="mb-4" />
              <div className="inline-flex items-center gap-2 text-[#3B5F3E] font-medium text-sm mb-2">
                <CheckCircle2 className="w-5 h-5" />
                <span>Demande de réservation enregistrée</span>
              </div>
              <h3 className="font-display text-3xl font-semibold text-[#221512]">
                Merci {confirmed.clientName}
              </h3>
              <p className="text-sm text-[#614E48] mt-1">
                Référence dossier :{' '}
                <strong className="text-[#7A0F1D] font-mono tabular-nums">
                  {confirmed.referenceCode}
                </strong>
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 py-6 text-sm">
              <div>
                <p className="text-xs uppercase tracking-wider text-[#614E48]">Événement</p>
                <p className="font-medium text-[#221512] mt-0.5">{confirmed.eventType}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-[#614E48]">Date &amp; Lieu</p>
                <p className="font-medium text-[#221512] mt-0.5 tabular-nums">
                  {confirmed.eventDate} · {confirmed.venueCity}
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-[#614E48]">Formule &amp; Convives</p>
                <p className="font-medium text-[#221512] mt-0.5 tabular-nums">
                  {confirmed.formulaName} · {confirmed.guestCount} personnes
                </p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-[#614E48]">Estimation indicative</p>
                <p className="font-display text-2xl font-semibold text-[#7A0F1D] tabular-nums">
                  {confirmed.estimatedTotal.toLocaleString('fr-FR')} € TTC
                </p>
              </div>
            </div>

            {confirmed.selectedDishes.length > 0 && (
              <div className="pt-4 border-t border-[#D4AF37]/25 mb-6">
                <p className="text-xs uppercase tracking-wider text-[#614E48] mb-2">
                  Spécialités sélectionnées
                </p>
                <p className="text-sm text-[#221512]">
                  {confirmed.selectedDishes.join(' · ')}
                </p>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-center gap-4 pt-4 border-t border-[#D4AF37]/30">
              {confirmed.linkedAccount && (
                <button
                  type="button"
                  onClick={onOpenBookingsModal}
                  className="px-5 py-2.5 bg-[#3B5F3E] text-[#F7F2E9] text-sm font-medium rounded-lg hover:bg-[#2F4D32] transition-colors cursor-pointer"
                >
                  Suivre dans Mes Réservations
                </button>
              )}
              <button
                type="button"
                onClick={() => setConfirmed(null)}
                className="px-5 py-2.5 border border-[#D4AF37] text-[#7A0F1D] text-sm font-medium rounded-lg hover:bg-[#F7F2E9] transition-colors cursor-pointer"
              >
                Faire une nouvelle demande
              </button>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Form Column */}
            <form
              onSubmit={handleSubmit}
              noValidate
              className="lg:col-span-8 bg-white border border-[#D4AF37]/40 rounded-2xl p-6 sm:p-8 space-y-8"
            >
              {/* Optional Account Link Notice */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-[#D4AF37]/25">
                <div className="flex items-start gap-2.5 text-sm text-[#614E48]">
                  <ShieldCheck className="w-5 h-5 text-[#3B5F3E] shrink-0 mt-0.5" />
                  <div>
                    {user ? (
                      <p>
                        Connecté en tant que <strong className="text-[#221512]">{user.email}</strong>. Votre réservation apparaîtra dans « Mes Réservations ».
                      </p>
                    ) : (
                      <p>
                        Réservez directement ci-dessous ou associez votre compte Google pour suivre l’avancement de votre dossier.
                      </p>
                    )}
                  </div>
                </div>
                {!user && (
                  <button
                    type="button"
                    onClick={handleGoogleConnect}
                    className="px-3.5 py-2 text-xs font-medium border border-[#D4AF37] text-[#7A0F1D] rounded-lg hover:bg-[#F7F2E9] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Associer Google
                  </button>
                )}
              </div>

              {/* Step 1: Event Details */}
              <div className="space-y-5">
                <h3 className="font-display text-2xl font-semibold text-[#221512]">
                  01. Votre réception
                </h3>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#614E48] font-semibold mb-2">
                    Type d’événement
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {EVENT_TYPES.map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setEventType(type)}
                        className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                          eventType === type
                            ? 'bg-[#7A0F1D] text-[#F7F2E9] border-[#7A0F1D]'
                            : 'bg-[#F7F2E9]/60 text-[#221512] border-[#D4AF37]/40 hover:border-[#7A0F1D]'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label
                      htmlFor="res-date"
                      className="block text-xs uppercase tracking-wider text-[#614E48] font-semibold mb-1.5"
                    >
                      Date souhaitée
                    </label>
                    <div className="relative">
                      <Calendar className="w-4 h-4 text-[#614E48] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="res-date"
                        type="date"
                        min={todayStr}
                        required
                        value={eventDate}
                        onChange={(e) => setEventDate(e.target.value)}
                        className="w-full pl-9 pr-3 py-2.5 text-sm bg-[#F7F2E9]/50 border border-[#D4AF37]/45 rounded-lg text-[#221512] focus:outline-none focus:border-[#7A0F1D] tabular-nums"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="res-guests"
                      className="block text-xs uppercase tracking-wider text-[#614E48] font-semibold mb-1.5"
                    >
                      Nombre de convives
                    </label>
                    <div className="relative">
                      <Users className="w-4 h-4 text-[#614E48] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="res-guests"
                        type="number"
                        min={10}
                        max={2000}
                        required
                        value={guestCount}
                        onChange={(e) => setGuestCount(Number(e.target.value))}
                        className="w-full pl-9 pr-3 py-2.5 text-sm bg-[#F7F2E9]/50 border border-[#D4AF37]/45 rounded-lg text-[#221512] focus:outline-none focus:border-[#7A0F1D] tabular-nums"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="res-city"
                      className="block text-xs uppercase tracking-wider text-[#614E48] font-semibold mb-1.5"
                    >
                      Ville / Lieu
                    </label>
                    <div className="relative">
                      <MapPin className="w-4 h-4 text-[#614E48] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="res-city"
                        type="text"
                        required
                        maxLength={120}
                        placeholder="Ex. Paris, Lyon, Château..."
                        value={venueCity}
                        onChange={(e) => setVenueCity(e.target.value)}
                        className="w-full pl-9 pr-3 py-2.5 text-sm bg-[#F7F2E9]/50 border border-[#D4AF37]/45 rounded-lg text-[#221512] focus:outline-none focus:border-[#7A0F1D]"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Step 2: Formula */}
              <div className="space-y-4 pt-6 border-t border-[#D4AF37]/25">
                <h3 className="font-display text-2xl font-semibold text-[#221512]">
                  02. Formule souhaitée
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {CATERING_FORMULAS.map((formula) => (
                    <button
                      key={formula.id}
                      type="button"
                      onClick={() => onChangeFormulaId(formula.id)}
                      className={`p-4 rounded-xl border text-left transition-colors cursor-pointer ${
                        selectedFormulaId === formula.id
                          ? 'bg-[#7A0F1D]/5 border-[#7A0F1D]'
                          : 'bg-[#F7F2E9]/40 border-[#D4AF37]/35 hover:border-[#D4AF37]'
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-display text-lg font-semibold text-[#221512]">
                          {formula.name}
                        </span>
                        <span className="text-sm font-semibold text-[#7A0F1D] tabular-nums">
                          {formula.pricePerGuest} € / pers.
                        </span>
                      </div>
                      <p className="text-xs text-[#614E48] mt-1">{formula.subtitle}</p>
                    </button>
                  ))}

                  <button
                    type="button"
                    onClick={() => onChangeFormulaId('sur-mesure')}
                    className={`p-4 rounded-xl border text-left transition-colors cursor-pointer ${
                      selectedFormulaId === 'sur-mesure'
                        ? 'bg-[#7A0F1D]/5 border-[#7A0F1D]'
                        : 'bg-[#F7F2E9]/40 border-[#D4AF37]/35 hover:border-[#D4AF37]'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-display text-lg font-semibold text-[#221512]">
                        Menu Sur Mesure
                      </span>
                      <span className="text-sm font-semibold text-[#3B5F3E]">Selon sélection</span>
                    </div>
                    <p className="text-xs text-[#614E48] mt-1">
                      Composez librement vos plats depuis la carte Achkid
                    </p>
                  </button>
                </div>
              </div>

              {/* Step 3: Contact Info */}
              <div className="space-y-4 pt-6 border-t border-[#D4AF37]/25">
                <h3 className="font-display text-2xl font-semibold text-[#221512]">
                  03. Vos coordonnées
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label
                      htmlFor="res-name"
                      className="block text-xs uppercase tracking-wider text-[#614E48] font-semibold mb-1.5"
                    >
                      Nom complet
                    </label>
                    <input
                      id="res-name"
                      type="text"
                      required
                      maxLength={100}
                      placeholder="Ex. Nadia El Amrani"
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F7F2E9]/50 border border-[#D4AF37]/45 rounded-lg text-[#221512] focus:outline-none focus:border-[#7A0F1D]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="res-email"
                      className="block text-xs uppercase tracking-wider text-[#614E48] font-semibold mb-1.5"
                    >
                      Adresse e-mail
                    </label>
                    <input
                      id="res-email"
                      type="email"
                      required
                      maxLength={160}
                      placeholder="nom@exemple.fr"
                      value={clientEmail}
                      onChange={(e) => setClientEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F7F2E9]/50 border border-[#D4AF37]/45 rounded-lg text-[#221512] focus:outline-none focus:border-[#7A0F1D]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="res-phone"
                      className="block text-xs uppercase tracking-wider text-[#614E48] font-semibold mb-1.5"
                    >
                      Téléphone
                    </label>
                    <input
                      id="res-phone"
                      type="tel"
                      required
                      maxLength={30}
                      placeholder="+33 6 12 34 56 78"
                      value={clientPhone}
                      onChange={(e) => setClientPhone(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#F7F2E9]/50 border border-[#D4AF37]/45 rounded-lg text-[#221512] focus:outline-none focus:border-[#7A0F1D]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="res-notes"
                    className="block text-xs uppercase tracking-wider text-[#614E48] font-semibold mb-1.5"
                  >
                    Précisions, allergies ou demandes particulières
                  </label>
                  <textarea
                    id="res-notes"
                    rows={3}
                    maxLength={1000}
                    placeholder="Service à l'assiette, options sans gluten, décoration de table, horaire souhaité..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#F7F2E9]/50 border border-[#D4AF37]/45 rounded-lg text-[#221512] focus:outline-none focus:border-[#7A0F1D]"
                  />
                </div>
              </div>

              {formError && (
                <div
                  role="alert"
                  className="p-4 rounded-lg bg-[#7A0F1D]/10 border border-[#7A0F1D]/40 text-sm text-[#7A0F1D] font-medium"
                >
                  {formError}
                </div>
              )}

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs text-[#614E48]">
                  Sans engagement immédiat · Réponse détaillée et dégustation sur rendez-vous.
                </p>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-7 py-3.5 bg-[#7A0F1D] text-[#F7F2E9] text-sm font-medium rounded-lg hover:bg-[#5C0B15] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {isSubmitting ? 'Enregistrement en cours...' : 'Confirmer ma demande'}
                </button>
              </div>
            </form>

            {/* Live Summary Sidebar */}
            <aside className="lg:col-span-4 bg-[#7A0F1D] text-[#F7F2E9] rounded-2xl p-6 sm:p-7 border border-[#D4AF37]/50 sticky top-24">
              <p className="text-xs uppercase tracking-[0.18em] text-[#D4AF37] mb-1">
                Récapitulatif de votre table
              </p>
              <h3 className="font-display text-2xl font-semibold">
                {selectedFormula ? selectedFormula.name : 'Menu Sur Mesure'}
              </h3>

              <div className="mt-5 pt-5 border-t border-[#D4AF37]/25 space-y-3 text-sm">
                <div className="flex justify-between gap-4">
                  <span className="text-[#F7F2E9]/75">Événement</span>
                  <span className="font-medium text-right">{eventType}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#F7F2E9]/75">Convives estimés</span>
                  <span className="font-medium tabular-nums">{guestCount} personnes</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-[#F7F2E9]/75">Date souhaitée</span>
                  <span className="font-medium tabular-nums">{eventDate || 'À définir'}</span>
                </div>
              </div>

              {/* Selected Dishes List */}
              <div className="mt-5 pt-5 border-t border-[#D4AF37]/25">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs uppercase tracking-wider text-[#D4AF37]">
                    Plats ajoutés ({selectedDishes.length})
                  </span>
                  <a
                    href="#carte"
                    className="text-xs underline text-[#F7F2E9]/85 hover:text-[#D4AF37]"
                  >
                    Modifier la carte
                  </a>
                </div>

                {selectedDishes.length === 0 ? (
                  <p className="text-xs text-[#F7F2E9]/70 leading-relaxed">
                    Aucun plat individuel ajouté. Vous pouvez sélectionner des spécialités depuis la carte ou opter pour la formule complète.
                  </p>
                ) : (
                  <ul className="space-y-2 max-h-48 overflow-y-auto pr-1">
                    {selectedDishes.map((dish) => (
                      <li
                        key={dish}
                        className="flex items-center justify-between gap-2 text-xs bg-[#5C0B15]/70 border border-[#D4AF37]/25 rounded-lg px-3 py-2"
                      >
                        <span className="truncate">{dish}</span>
                        <button
                          type="button"
                          onClick={() => onRemoveDish(dish)}
                          aria-label={`Retirer ${dish}`}
                          className="text-[#F7F2E9]/70 hover:text-[#D4AF37] shrink-0 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Estimated Budget */}
              <div className="mt-6 pt-5 border-t border-[#D4AF37]/40">
                <p className="text-xs uppercase tracking-wider text-[#D4AF37]">
                  Estimation indicative
                </p>
                <p className="font-display text-4xl font-semibold text-[#F7F2E9] mt-1 tabular-nums">
                  {estimatedTotal.toLocaleString('fr-FR')} €
                </p>
                <p className="text-xs text-[#F7F2E9]/75 mt-1">
                  Inclut préparation gastronomique et dressage traditionnel. Le devis final est affiné selon le service en salle.
                </p>
              </div>
            </aside>
          </div>
        )}
      </div>
    </section>
  );
};
