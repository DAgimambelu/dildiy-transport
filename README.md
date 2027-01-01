# Dildiy Transport website starter

The public page is split across `index.html`, `style.css`, and `app.js`. The
Express/Firebase Admin server is a starter: health checks work, while payment,
SMS, authentication, and booking routes intentionally return “not configured.”
No credentials or live provider integrations were supplied.

## Local setup

1. Install Node.js, then run `npm install`.
2. Copy `.env.example` to `.env` and enter your own project values. Keep `.env`
   private and do not commit it.
3. Configure a Firebase service account in
   `FIREBASE_SERVICE_ACCOUNT_JSON` as one-line JSON. Never place this admin
   credential in browser files.
4. Enter the Firebase Web App values in `firebase-config.js`. The web API key
   is public project configuration, not a server secret. Restrict it in Firebase.
5. Set the payment provider and callback base URL after choosing Chapa or
   SantimPay. Chapa provides a secret key in its dashboard. SantimPay uses a
   merchant ID and an ECDSA private key file, not a Chapa-style secret key. Set
   the SMS provider and API values after choosing AfroMessage or GeezSMS. These
   server secrets belong only in `.env` or your host's secret manager.
6. Run `npm start`. Startup stops if Firebase Admin credentials are missing.

## Initial listings

Add only real, approved listings to a private JSON file based on
`data/initial-listings.example.json`, then run:

```sh
npm run seed:listings -- path/to/your-listings.json
```

The seed tool uses Firebase Admin SDK, validates IDs and writes via a batch.
Firestore client creates, updates, and deletes under `listings` are denied.
The public collection is intended for public-safe fields only; store owner
names, phone numbers, plate numbers, identity evidence, and payment state in
separate private documents. Rules here are a starter and must match the final
data model before deployment.

## Before launch

- Confirm actual contact-unlock prices, refunds/credits, and payment callbacks.
- Confirm whether Fayda, license, plate, and selfie checks are actually
  performed, by whom, and how evidence is protected and deleted.
- Confirm that shipment photos, OTP delivery, and receipt checks are operational.
- Have the disclaimer and claims reviewed against actual service and legal
  obligations. The current page copy came from the supplied website blueprint;
  it is not verification that those promises are currently fulfilled.
- Implement authenticated owner/admin APIs, rate limits, input validation,
  payment signature verification, SMS delivery handling, logging, and monitoring
  before exposing customer or payment workflows.
