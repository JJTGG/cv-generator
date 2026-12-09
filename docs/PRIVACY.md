# Privacy and data handling

## Current behavior

The active CV is stored in the browser's local storage. JSON export creates a portable copy; JSON import reads a file selected by the user. PDF output uses the browser print dialog.

The app has no account service or CV database. Browser-local storage is not encrypted storage: anyone with access to the same browser profile may be able to access the CV, and clearing site data may remove it.

## User guidance

- Explain where the document is saved and how to export a backup.
- Warn users about shared or public devices.
- Provide a clear reset action and explain that it removes local CV data.
- On import errors, preserve the currently loaded CV.
- Handle browser storage limits or disabled storage without claiming a save succeeded.

## Data minimization

- Do not send CV text, contact details, or imported documents to analytics.
- Do not add advertising trackers to the editing experience.
- Do not send CV data to third-party services.
- Avoid logging user-entered document data.

## Before launch

Publish a privacy notice that accurately describes browser storage, backup/import behavior, any deployment logs or analytics, support data, and deletion steps. Review the runtime and dependencies for unexpected data collection before claiming that CV data never leaves the device.

## Future local-data features

Multiple CVs should remain in the browser by default. Provide an export/backup path and explain that users can lose local data if they clear browser storage or change devices.
