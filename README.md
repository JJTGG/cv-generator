# CV Studio

CV Studio is a browser-based CV editor for creating, previewing, and printing a professional CV. The project is being developed as an account-free product: your CV stays in this browser unless you export it yourself.

## Current features

- Edit personal details, profile, experience, education, skills, projects, and certifications.
- Preview a professional CV template while editing.
- Autosave the active document in browser local storage.
- Export and import a portable JSON backup.
- Print or save as PDF using the browser's print dialog.
- Reset the current document.

The app currently has one template and does not yet let users create custom sections. It has no account system or remote CV storage; the roadmap focuses on completing the editing experience and export quality.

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

The editor stores the active CV in this browser's local storage. The current app does not require an account or send the CV to a CV Studio server. Browser storage is local to the browser profile and can be removed when site data is cleared; use **Export** to keep a backup. Do not use a shared device without clearing your information afterward.

See [docs/PRIVACY.md](docs/PRIVACY.md) for the current data-flow summary and planned safeguards.

## Product direction

The product direction is a dependable, account-free CV editor with flexible sections, useful templates, reliable local data, and readable exports. The roadmap focuses on completing and polishing that core experience.

- [Product requirements and roadmap](docs/PRODUCT.md)
- [Architecture and data model](docs/ARCHITECTURE.md)
- [Account-free monetization plan](docs/MONETIZATION.md)
- [Privacy and data handling](docs/PRIVACY.md)

## Contributing

Use the issue tracker to discuss product changes before large implementation work. Keep CV content out of logs and analytics. See [CONTRIBUTING.md](CONTRIBUTING.md) for the planned contribution workflow as it is completed.

## License

No license file is present yet. Until the project owner adds one, reuse and redistribution terms are not defined.
