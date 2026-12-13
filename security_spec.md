# Spécification de Sécurité Firestore — Traiteur Achkid

## 1. Invariants de Données
1. Une réservation doit obligatoirement respecter la structure complète de `Reservation` (`hasAll` et `hasOnly`) sans champ fantôme.
2. À la création, le statut initial doit impérativement être `'en_attente'`, et `createdAt == request.time`, `updatedAt == request.time`.
3. Les champs identitaires et immuables (`referenceCode`, `ownerUid`, `createdAt`) ne peuvent jamais être modifiés après création.
4. La lecture (`get`, `list`) d'une réservation contenant des données personnelles (PII : email, téléphone, adresse) est strictement réservée au propriétaire (`ownerUid == request.auth.uid` avec compte vérifié) ou à un administrateur vérifié (`isAdmin()`).
5. Aucun utilisateur non-administrateur ne peut passer une réservation au statut `'confirmee'`, ni modifier une réservation déjà `'confirmee'` ou `'annulee'` (verrouillage d'état terminal).
6. La collection `/admins/{uid}` n'est jamais modifiable depuis le client par un utilisateur non-admin.

## 2. Les 12 Charges Utiles Malveillantes (« Dirty Dozen »)
1. **Champ fantôme (Shadow Field)** : Envoi d'une réservation avec `isVipApproved: true` -> Rejeté par `keys().hasOnly(...)`.
2. **Usurpation d'identité (Owner Spoofing)** : Utilisateur authentifié A créant une réservation avec `ownerUid: "user-B"` -> Rejeté par `ownerUid == request.auth.uid`.
3. **Contournement de statut initial** : Création d'une réservation avec `status: "confirmee"` -> Rejeté par `status == 'en_attente'`.
4. **Falsification temporelle** : Création avec `createdAt` antidaté ou différent de `request.time` -> Rejeté par `createdAt == request.time`.
5. **Poisoning d'identifiant (ID Poisoning)** : Document ID contenant 500 caractères ou caractères spéciaux -> Rejeté par `isValidId(reservationId)`.
6. **Déni de portefeuille (Large String)** : Champ `notes` de 50 Ko -> Rejeté par `notes.size() <= 1000`.
7. **Débordement de liste (Array Overflow)** : `selectedDishes` avec 50 éléments -> Rejeté par `selectedDishes.size() <= 15`.
8. **Lecture PII non autorisée** : Utilisateur authentifié B tentant `get` ou `list` sur les réservations de A -> Rejeté par `ownerUid == request.auth.uid`.
9. **Escalade de privilèges** : Utilisateur standard tentant `update` pour passer `status` de `'en_attente'` à `'confirmee'` -> Rejeté (seul `isAdmin()` peut confirmer).
10. **Modification après état terminal** : Utilisateur tentant de modifier une réservation déjà `'annulee'` ou `'confirmee'` -> Rejeté par le verrouillage terminal.
11. **Spoof d'email non vérifié** : Utilisateur avec email admin mais `email_verified: false` -> Rejeté par `request.auth.token.email_verified == true`.
12. **Auto-promotion admin** : Utilisateur tentant d'écrire son UID dans `/admins/{uid}` -> Rejeté par `allow write: if false` (ou `isAdmin()`).
