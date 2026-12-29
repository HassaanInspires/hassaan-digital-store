# Hassaan Editions email preview

The sign-in template keeps the existing link and adds the one-time code as a second way to verify. Apply the same template to Confirm sign up and Magic link after the account page that accepts codes is deployed. Use the subject “Your Hassaan Editions sign-in”. Test with a new and a returning address.

For a sandbox access email, set the following server-only variables on the review branch. Use a Paddle sandbox notification destination subscribed to `transaction.completed` at `/api/webhooks/paddle-sandbox`.

- `PADDLE_SANDBOX_NOTIFICATION_SECRET` is the signing secret from that sandbox destination.
- `EDITIONS_SANDBOX_EMAIL_TO` is the single approved test checkout email.
- `EDITIONS_SANDBOX_RESEND_KEY` is a dedicated domain-scoped sending key.
- `EDITIONS_SANDBOX_ORDER_URL` is the review deployment's accessible HTTPS `/orders` URL. Include the review share query if required.

The webhook rechecks the confirmed transaction, its product, any refund and the Paddle checkout email before sending. It emails only the configured test recipient. Retrying delivery uses the same Resend idempotency key for the transaction. The email opens the order lookup. The buyer must still sign in with their verified checkout email.
