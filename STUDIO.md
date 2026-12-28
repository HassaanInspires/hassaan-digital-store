# Hassaan Supply · Studio preview

Use Node 24. Run `npm ci`, `npm run build`, then `npm start`. The preview uses the E-Store project’s public client key. No database password, admin credential or paid workbook belongs in this repository.

## Testing

- Run `node tests/checkout.mjs` from the project root. It uses fixtures without making a payment or writing real orders.
- Run `npx eslint src` and `npx tsc --noEmit`. Use `python tests/studio.py` against a local build with Python Playwright and Chromium installed. The test uses a new browser profile. It never submits an email or payment.
- For account testing, use the exact preview branch URL registered in Supabase. Open the email link in the requesting browser. Verify favorites, chapter changes, sign out, and sign back in. Guest saves are separate. Email delivery and production SMTP require independent verification.
- The E-Store database is already initialized. Only use supabase/studio-bootstrap.sql as a reference for a new empty instance. The old schema.sql describes the earlier store. Do not run either against the existing project.

## Checkout limits

The preview allows one sandbox workbook. The API checks the active E-Store price and title. The pinned Lemon Squeezy test checkout controls the final price. Vercel production checkout is disabled. Never use real card information on the preview. Test mode does not grant a license or deliver the paid ZIP.

The webhook handler has fixture coverage only. It fails closed without server-only ESTORE_TEST_WEBHOOK_SECRET, ESTORE_TEST_STORE_ID and ESTORE_SERVICE_ROLE_KEY. Isolate any preview credentials from untrusted branches. Do not put credentials in public variables. Verify signed order_created and order_refunded deliveries from the provider before relying on reporting. The orders page directs users to the provider. No browser flag grants paid access.

Before production, confirm merchant eligibility and payout for Pakistan, choose a supported long-term processor, verify the support mailbox, check account email delivery, and test payment, fulfillment, refunds and customer support end to end. Review terms, licenses, privacy and refunds with the owner. This branch disables indexing.
