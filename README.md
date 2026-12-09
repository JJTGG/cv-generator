# CV Studio

CV Studio is a browser-based CV editor for creating, previewing, and printing a professional CV. It is designed to work without accounts: your CV stays in this browser unless you export it yourself.

## Current features

- Edit personal details, profile, experience, education, skills, projects, and certifications.
- Preview one professional CV template while editing.
- Autosave the active document in browser local storage.
- Export and import a portable JSON backup.
- Print or save as PDF through the browser's print dialog.
- Reset the current document.

Users cannot yet create custom sections. The product roadmap focuses on completing the editing experience, adding useful templates, protecting local data, and improving export quality.

## Run locally

### Requirements

- Node.js (current LTS recommended)
- npm

### Install and start

```bash
npm ci
npm run dev
```

Open the local URL printed by Next.js (usually http://localhost:3000).

### Available scripts

```bash
npm run dev    # Start the local development server
npm run build  # Create a production build
npm run start  # Serve a production build
npm run lint   # Run ESLint
```

## Data and privacy

The editor stores the active CV in this browser's local storage. The current app does not require an account or send the CV to a CV Studio server. Browser storage is local to the browser profile and can be removed when site data is cleared; use **Export** to keep a backup. Avoid using a shared device without clearing your information afterward.

See [docs/PRIVACY.md](docs/PRIVACY.md) for the current data-flow summary and planned safeguards.

## Project direction

The goal is a complete, dependable CV editor with flexible sections, useful templates, reliable local data, and readable exports.

- [Product requirements and roadmap](docs/PRODUCT.md)
- [Architecture and data model](docs/ARCHITECTURE.md)
- [Privacy and data handling](docs/PRIVACY.md)

## Contributing

Use the issue tracker to discuss product changes before large implementation work. Keep CV content out of logs and analytics. See [CONTRIBUTING.md](CONTRIBUTING.md) for the contribution workflow.

## License

No license file is present yet. Until the project owner adds one, reuse and redistribution terms are not defined.
