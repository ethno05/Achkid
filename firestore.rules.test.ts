/**
 * Spécification de test pour les règles de sécurité Firestore — Traiteur Achkid
 * Vérifie les 12 vecteurs d'attaque (« Dirty Dozen ») contre firestore.rules.
 */

export const DIRTY_DOZEN_PAYLOADS = [
  {
    name: '1. Champ fantôme (Shadow Field)',
    operation: 'create',
    payload: { isVipApproved: true, status: 'en_attente' },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '2. Usurpation d’identité (Owner Spoofing)',
    operation: 'create',
    auth: { uid: 'user-A', email_verified: true },
    payload: { ownerUid: 'user-B', status: 'en_attente' },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '3. Contournement de statut initial',
    operation: 'create',
    payload: { status: 'confirmee' },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '4. Falsification temporelle',
    operation: 'create',
    payload: { createdAt: '2020-01-01T00:00:00Z' },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '5. Poisoning d’identifiant',
    operation: 'create',
    docId: 'invalid/id$with*spaces',
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '6. Déni de portefeuille (Large String)',
    operation: 'create',
    payload: { notes: 'x'.repeat(50000) },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '7. Débordement de liste (Array Overflow)',
    operation: 'create',
    payload: { selectedDishes: Array.from({ length: 50 }, (_, i) => `Plat ${i}`) },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '8. Lecture PII non autorisée',
    operation: 'get',
    auth: { uid: 'user-B', email_verified: true },
    targetOwnerUid: 'user-A',
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '9. Escalade de privilèges client',
    operation: 'update',
    auth: { uid: 'user-A', email_verified: true },
    payload: { status: 'confirmee' },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '10. Modification après état terminal',
    operation: 'update',
    auth: { uid: 'user-A', email_verified: true },
    existingStatus: 'annulee',
    payload: { status: 'en_attente' },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '11. Spoof d’email non vérifié',
    operation: 'list',
    auth: { uid: 'attacker', email: 'ethno.style.novels@gmail.com', email_verified: false },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '12. Auto-promotion administrateur',
    operation: 'create',
    collection: 'admins',
    auth: { uid: 'user-A', email_verified: true },
    payload: { email: 'user@example.com', role: 'admin' },
    expected: 'PERMISSION_DENIED',
  },
] as const;
