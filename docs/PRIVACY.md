# Privacy and data handling

## Current behavior

The active CV is stored in the browser's local storage under the app's storage key. JSON export creates a portable copy; JSON import reads a file selected by the user. PDF output uses the browser print dialog.

The current repository contains no account service or CV database. Do not treat browser-local storage as encrypted storage: anyone with access to the same browser profile may be able to access the CV, and clearing site data may remove it.

## User guidance

- Tell users where their document is saved and how to export a backup.
- Warn users about shared/public devices.
- Provide a clear reset action and explain that it removes the local CV.
- On import errors, preserve the currently loaded CV.
- Handle browser storage limits or disabled storage without claiming a save succeeded.

## Data minimization rules

- Do not send CV text, contact details, or imported documents to analytics.
- Do not add advertising trackers to the editing experience.
- Do not send CV data to AI providers unless an explicit AI feature is later approved with clear disclosure and user action.
- Avoid collecting more checkout information than the payment provider requires.

## Before launching payments

Publish a privacy notice that explains payment data handled by Paystack, the email used to deliver a purchase/license, what CV Studio stores, analytics choices, support data, retention, and deletion procedures. Payment and license records should be kept separate from CV content where possible.

## Future account-free license data

If paid features are added, store the entitlement token locally and let the buyer recover it from their purchase email/receipt. Do not create a CV Studio profile as a prerequisite. Define expiration, transfer, refund, revocation, and recovery behavior before launch.
