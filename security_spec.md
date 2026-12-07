# BorrowedTime Firestore Security Specification (Phase 0 TDD)

## 1. Core Data Invariants
1. **PII Isolation**: `/users/{userId}` contains private email and phone fields; only `request.auth.uid == userId` may read or write it. Listing `/users` is strictly denied.
2. **Master Gate on Subcollections**: `/users/{userId}/notifications/{notificationId}` requires `exists(/databases/$(database)/documents/users/$(userId))` and strict ownership.
3. **Atomic Anti-Double-Booking**: Transitioning `/slots/{slotId}` from `status == 'available'` to `status == 'booked'` is permitted ONLY if `existing().status == 'available'`, `incoming().bookedByUserId == request.auth.uid`, and `existsAfter(/databases/$(database)/documents/bookings/$(incoming().bookingId))` confirms the booking document is created atomically in the same transaction.
4. **Terminal State Locking**: Once a slot is `'booked'` or `'cancelled'`, or a booking is `'completed'` or `'cancelled'`, no further updates are permitted.
5. **No Shadow Fields / strict keys**: Every collection validates `hasAll` and `hasOnly` on create and `affectedKeys().hasOnly(...)` on every action-based update.
6. **Verified Auth & Server Timestamps**: All mutations require `request.auth.token.email_verified == true` and enforce `createdAt == request.time` / `updatedAt == request.time`.

## 2. The "Dirty Dozen" Adversarial Payloads (Must Return PERMISSION_DENIED)
1. **Cross-User PII Read**: Authenticated user B calls `get(/users/userA)` -> DENIED.
2. **User Directory Scrape**: Authenticated user calls `list(/users)` -> DENIED.
3. **Shadow Field Injection on User**: User A creates `/users/userA` with `{ ..., "isAdmin": true }` -> DENIED (`hasOnly`).
4. **Provider Spoofing**: User B creates `/slots/slot1` referencing `providerId` owned by User A -> DENIED (`get(/providers/...)` ownership check).
5. **Double Booking Race**: User B updates `/slots/slot1` when `existing().status == 'booked'` -> DENIED (terminal state lock).
6. **Orphaned Slot Lock (Non-Atomic)**: User B updates `/slots/slot1` to `status: 'booked'` without creating `/bookings/{bookingId}` in the same transaction -> DENIED (`existsAfter`).
7. **Price Tampering During Booking**: Customer tries to alter `discountedPrice` while booking a slot -> DENIED (`affectedKeys().hasOnly(['status', 'bookedByUserId', 'bookingId', 'updatedAt'])`).
8. **Self-Verification Injection**: Provider tries to update `verified: true` or `rating: 5.0` on `/providers/{providerId}` -> DENIED.
9. **ID Poisoning**: Creating `/slots/<200-char-junk-id!@#>` -> DENIED (`isValidId`).
10. **Forged Timestamp**: Creating `/waitlists/wl1` with client-supplied past timestamp `createdAt` -> DENIED (`request.time`).
11. **Booking Hijack Read**: User C attempts to list `/bookings` without matching `customerId` or `providerOwnerId` -> DENIED (`allow list` evaluates `resource.data`).
12. **Unverified Email Write**: User with `email_verified: false` attempts to create a slot or booking -> DENIED (`isVerifiedUser()`).
