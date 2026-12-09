# CV Studio

CV Studio is a browser-based CV editor for creating, previewing, and printing a professional CV. The project is being developed as an account-free product: your CV stays in this browser unless you export it yourself.

## Current features

- Edit personal details, profile, experience, education, skills, projects, certifications, and custom sections.
- Preview a professional CV template while editing.
- Autosave the active document in browser local storage.
- Export and import a portable JSON backup.
- Print or save as PDF using the browser's print dialog.
- Reset the current document.

The app currently has one template. It does not currently provide customer accounts, cloud sync, online checkout, AI writing, or a server-side CV database.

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

The first release prioritizes a dependable free CV workflow and readable PDF output. Future paid value may include additional templates and saved CV variants as a one-time purchase. Paystack is the planned checkout provider, but live checkout is not implemented and will wait for merchant onboarding and credentials. Customer accounts and subscriptions are not part of the current plan.

- [Product requirements and roadmap](docs/PRODUCT.md)
- [Architecture and data model](docs/ARCHITECTURE.md)
- [Account-free monetization plan](docs/MONETIZATION.md)
- [Privacy and data handling](docs/PRIVACY.md)

## Contributing

Use the issue tracker to discuss product changes before large implementation work. Keep CV content out of logs and analytics. See [CONTRIBUTING.md](CONTRIBUTING.md) for the planned contribution workflow as it is completed.

## License

No license file is present yet. Until the project owner adds one, reuse and redistribution terms are not defined.
