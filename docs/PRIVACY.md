# Phantom Privacy Policy

**Effective date: {{EFFECTIVE_DATE}}**

Phantom ("Phantom", "the app", "we", "us", "our") is a secure, end-to-end
encrypted messenger for iOS and Android (bundle / package identifier
`space.aeternia.phantom`). This Privacy Policy explains exactly what data the
app and its servers do and do not collect, how that data is used, the legal
basis for processing it, how long it is kept, and the rights you have over it.

We have designed Phantom so that the smallest possible amount of personal data
ever reaches our servers. **We cannot read your messages, your attachments, or
your calls.** This is not a promise about how we behave — it is a property of
the cryptography described below.

---

## 1. Who is responsible for your data (Data Controller)

The data controller responsible for the limited personal data Phantom
processes is the operator of the Phantom service.

- **Contact / Data Protection point of contact:** admin@wedo4u.app

If you are in the European Economic Area (EEA), the United Kingdom, or another
jurisdiction with comparable data-protection law, you may contact us using the
address above to exercise any of the rights described in Section 9.

---

## 2. The short version

- **No phone number and no email address are required** to create an account
  or to use Phantom.
- **No message content, no attachment content, no voice/video call media, and
  no call recordings are ever stored on, or readable by, our servers.** All of
  it is end-to-end encrypted on your device.
- The server only ever **relays encrypted data ("ciphertext") in transit** and
  routes calls. Messages and call sessions are **ephemeral and self-destruct**.
- Your **private cryptographic keys never leave your device.** They are held in
  the operating system's secure storage (iOS Keychain / Android Keystore via
  Expo SecureStore).
- We do **not** sell your data, we do **not** use it for advertising, and we do
  **not** track you across other apps or websites.
- You can **delete your account inside the app at any time**, which erases your
  server-side records.

---

## 3. What we collect and store

The list below is exhaustive for the Phantom service. It is written to map
directly onto the Google Play **Data Safety** form and the Apple App Store
**privacy nutrition labels**.

### 3.1 Account identity data (stored on our server)

When you register, the app generates a cryptographic identity on your device
and registers the **public** parts with the server. The server stores only:

| Data | What it is | Why |
|------|-----------|-----|
| **Account ID** | A random, app-generated identifier (not derived from any phone number, email, or device hardware ID). | To identify your account so others can reach you. |
| **Device identity / device / signing public keys** | The **public** halves of cryptographic key pairs. The matching **private** keys never leave your device. | To let your contacts verify they are talking to your device and to authenticate your devices to the service. |
| **Display name** (optional) | A cosmetic, free-text label you choose. It may be left empty. It is not verified and is not used as a trust anchor. | Shown to people you talk to. |
| **Timestamps** | Account/device creation time and a "last seen" timestamp that is refreshed when your device authenticates. | Operating the service and managing device lifecycle. |

We do **not** store any private key, any password, any phone number, any email
address, your contacts/address book, your real name, your precise or coarse
location, or any advertising identifier.

### 3.2 Authentication data (transient)

To log in, your device proves it controls its private signing key by signing a
one-time random challenge issued by the server.

- These **login challenges** are short-lived random values held in a temporary
  in-memory store (Redis) with a Time-To-Live of approximately **5 minutes**,
  and each challenge is **consumed once** and then discarded.
- After a successful login, the server issues an **opaque session token** to
  your device. The server stores **only a SHA-256 hash** of that token, never
  the token itself, together with its expiry. Tokens are time-bounded
  (typically up to 7 days, capped at 30 days) and are revoked/rotated on
  re-authentication.

### 3.3 Message, attachment, and call data (end-to-end encrypted, ephemeral)

This is the core of how Phantom works. **The server never has the keys to read
any of it.**

- **Text messages** are encrypted on your device (AES-GCM with per-session
  keys) before they are sent. The server stores only **ciphertext and a
  nonce**, in temporary memory (Redis), bound to the session's lifetime, and
  capped per session. It is automatically purged when the session expires or is
  destroyed.
- **Attachments** (images, files, voice messages) are encrypted on your device
  before upload. The server stores **only the ciphertext and an initialization
  vector (IV)** — **no filename, no media type, no size, no duration, no
  "kind"**. All of that metadata travels *inside* the encrypted payload and is
  never visible to the server.
- **Voice and video calls** are peer-to-peer WebRTC media protected by
  **DTLS-SRTP**. **No call audio, video, or recording is ever stored.** When a
  direct connection is impossible (for example on restrictive mobile
  networks), encrypted media may be **relayed** through a TURN server, which
  forwards encrypted packets without being able to decrypt or store their
  contents.
- **Sessions** (the conversations/calls themselves) live only in temporary
  memory (Redis) and are **TTL-bound** — by default they expire after about one
  hour and at most 24 hours — and self-destruct on expiry, when the creator
  closes them, or when all participants leave. Destruction deletes the session,
  its messages, its attachments, and its wrapped keys.
- **Wrapped (encrypted) session keys** are briefly relayed through the server so
  participants can establish a shared key. The server cannot unwrap them.

We **cannot** recover, decrypt, hand over readable copies of, or restore any of
this content, because we never hold the keys and never store the plaintext.

### 3.4 IP address (transient, abuse prevention only)

Like any internet service, our servers necessarily receive your device's **IP
address** when it connects, because that is how the internet routes traffic.
We use the IP address **only transiently** to enforce per-IP rate limits and to
prevent abuse, spam, and automated attacks. We do not build advertising or
behavioral profiles from it.

### 3.5 Call relay (TURN) credentials

When you place a call, the server issues your device **short-lived TURN
credentials** in the form of an HMAC token that **expires after about 15
minutes**. These let your device authenticate to the relay server. The relay
never sees decrypted media.

### 3.6 Diagnostic / metadata logging

Operational metadata logging that would include user/session/call identifiers
is **disabled by default**. It exists only as a narrowly-scoped, operator-
controlled switch for short incident-debugging windows, and production log
retention is bounded. In normal operation we do not log who talks to whom.

### 3.7 Device permissions you may grant

The app may ask for these OS permissions; they are used **only on your device**
and never to collect data for us:

- **Camera** — to scan contact verification (QR) codes.
- **Microphone** — for encrypted voice messages and calls.
- **Photos / media** — only the items you choose, to send as encrypted
  attachments.

You can decline or revoke these in your device settings; related features will
simply be unavailable.

---

## 4. What we do NOT collect

To be explicit (and to support the "Data Not Collected" declarations in the
app-store privacy forms), Phantom does **not** collect or store:

- Message, attachment, or call **content** (we cannot read it).
- **Phone numbers** or **email addresses**.
- Your **contacts / address book**.
- **Location** data (precise or coarse).
- **Advertising identifiers** or cross-app tracking identifiers.
- **Biometric** data (any biometric unlock happens on-device via the OS and is
  never sent to us).
- **Private keys** of any kind.
- **Health, financial, browsing-history**, or similar sensitive categories.

---

## 5. How we use data

We process the limited data in Section 3 strictly to:

1. Create and operate your account and let your contacts reach you.
2. Authenticate your devices and protect your account.
3. Relay end-to-end encrypted messages and route calls between participants.
4. Maintain availability and security, including rate limiting and abuse
   prevention.

We do **not** use your data for advertising, profiling, sale, or any
machine-learning training.

---

## 6. Legal bases for processing (GDPR Article 6)

Where the GDPR or comparable law applies, we rely on the following lawful
bases:

- **Performance of a contract (Art. 6(1)(b))** — to provide the messaging and
  calling service you asked for (account identity, authentication, relaying
  ciphertext, routing calls).
- **Legitimate interests (Art. 6(1)(f))** — to keep the service secure,
  available, and free from abuse (transient use of IP addresses for rate
  limiting, short-lived auth challenges and token hashes). Our interest is
  balanced against your rights, which is why this data is minimal and
  short-lived.
- **Consent (Art. 6(1)(a))** — for optional device permissions (camera,
  microphone, photos), which you grant through the operating system and can
  withdraw at any time.

---

## 7. Data sharing and third parties

We do not sell or rent your data, and we do not share it for advertising.

Limited data is handled by infrastructure providers acting as our processors,
strictly to run the service:

- **Hosting / database / cache providers** that run our servers and the
  temporary (Redis) and persistent (PostgreSQL) stores described above. They
  process only the minimal data in Section 3, and they too cannot read your
  end-to-end encrypted content.
- **STUN/TURN relay** infrastructure used to establish and, when necessary,
  relay encrypted call media. Relays forward encrypted packets only.

We may disclose the limited account data we actually hold (see Section 3.1)
**if compelled by valid legal process**, but we **cannot** produce message,
attachment, or call content because we never possess the keys or the
plaintext. Phantom's service publishes a **warrant canary** statement (served
on the public health endpoint) that is **removed**, rather than altered, if we
are ever served certain compelled-secrecy demands.

---

## 8. International data transfers

Our infrastructure providers may process data in countries other than your own.
Where data is transferred out of the EEA or the United Kingdom, such transfers
are made under appropriate safeguards (for example, the European Commission's
Standard Contractual Clauses or an adequacy decision). Because the only
personal data that ever leaves your device is the minimal set in Section 3 —
and your message content is end-to-end encrypted — the privacy impact of any
transfer is limited by design.

---

## 9. Your rights

Subject to your local law (including the GDPR, UK GDPR, and similar regimes),
you have the right to:

- **Access** the personal data we hold about you (the items in Section 3.1).
- **Rectify** inaccurate data — you can edit your display name in-app.
- **Erase** your data ("right to be forgotten") — see Section 10.
- **Restrict** or **object** to certain processing based on legitimate
  interests.
- **Data portability** for data you provided to us.
- **Withdraw consent** for device permissions at any time via OS settings.
- **Lodge a complaint** with your local data-protection supervisory authority.

To exercise these rights, contact **admin@wedo4u.app**. Note that most of your
information (your messages, contacts, and keys) lives only on your own device
and is therefore directly under your control; we may not hold a server-side
copy of it to act upon.

---

## 10. Data retention and deletion

- **Messages, attachments, calls, and sessions:** retained only for the
  ephemeral lifetime of the session (default ~1 hour, max 24 hours) and then
  automatically and irrecoverably destroyed. Destroyed sessions wipe their
  messages, attachments, and wrapped keys.
- **Login challenges:** ~5 minutes, single-use.
- **Session/auth token hashes:** kept until expiry (typically up to 7 days,
  max 30 days) or until revoked.
- **Account identity records** (account ID, public keys, display name,
  timestamps): kept while your account exists.
- **IP addresses:** used transiently for rate limiting and not retained as a
  user profile.

**Deleting your account.** You can delete your account from within the app.
Deletion **cascades** on the server: your account record and all linked
device-key records, lifecycle records, and token hashes are removed. Any
ephemeral session data expires on its own.

**Deletion by request.** You may also request deletion of the account data we
hold by emailing **admin@wedo4u.app**. We will verify the request and process
it. This availability of in-app and by-request data deletion is provided in
line with **Apple App Store** and **Google Play** account-deletion
requirements.

---

## 11. Security

- **End-to-end encryption** of message, attachment, and call content; the
  server only relays ciphertext.
- **Private keys never leave your device** and are stored in the OS secure
  enclave / keystore.
- **DTLS-SRTP** for call media.
- **Token hashing** — only SHA-256 hashes of session tokens are stored, never
  the tokens themselves.
- **Transport security** (HTTPS/WSS, HSTS, strict content-security headers) and
  **rate limiting**.
- **Contact verification** via safety numbers / QR codes so you can confirm you
  are talking to the right device.

No system is perfectly secure, but Phantom is architected so that a compromise
of our servers does not expose your message, attachment, or call content.

---

## 12. Children / age requirement

Phantom is intended for users **aged 17 and over**. Phantom enables
unmoderated, encrypted communication between users, and it is not directed to
children. We do not knowingly collect personal data from anyone under the
applicable minimum age. If you believe a child has provided us data, contact
**admin@wedo4u.app**.

---

## 13. Changes to this policy

We may update this Privacy Policy from time to time. When we make material
changes, we will update the **Effective date** above and, where appropriate,
notify you in the app. Continued use of Phantom after an update constitutes
acceptance of the revised policy.

---

## 14. Contact

Questions, requests, or complaints about privacy:

**admin@wedo4u.app**
