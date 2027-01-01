# CV Studio

CV Studio is a browser-based CV workspace for creating, organizing, and exporting professional CVs. Start from the product home, manage documents in your workspace, choose a design, and edit with a live preview. No account is required; CVs stay in this browser unless you export them.


[Live project](https://cv-generator-dusky-ten.vercel.app) · [Source](https://github.com/JJTGG/cv-generator)

![CV Studio public interface](docs/portfolio/cv-generator-public-2026-12-29.jpg)

*Actual public deployment, captured 29 December 2026. The screenshot is not a mockup.*

## Implementation and verification

Next.js App Router, React and TypeScript. The workspace updates a versioned local CV collection, renders the active template and saves changes locally after a short debounce.

```mermaid
flowchart LR
 A[Workspace] --> B[Typed CV collection]
 B --> C[Local storage]
 B --> D[Template preview]
 D --> E[Browser print or PDF]
 B --> F[JSON backup]
```

[Latest Build workflow](https://github.com/JJTGG/cv-generator/actions/runs/51654445257) succeeded on the audited main revision. The public home loaded; no personal CV data was opened. Build success is not proof of an end-to-end export test.

## Product areas

- **Product home** (`/`): explains the workflow, privacy model, and available designs.
- **Workspace** (`/workspace`): manage local CVs, start from a template, import backups, and continue editing.
- **Editor**: tailor sections, compare the live preview, and print or save a PDF.

## Current features

- Edit personal details, profile, experience, education, skills, projects, certifications, and custom sections.
- Add, edit, remove, reorder, and show or hide sections.
- Choose between Professional and Modern templates.
- Create, switch, duplicate, rename, and delete multiple CVs stored in this browser.
- Autosave the local CV collection and see its save status.
- Import a validated JSON backup as a separate CV and export the active CV.
- Print or save as PDF through the browser's print dialog.
- Reset the active CV.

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

The workspace stores CVs in this browser's local storage. The current app does not require an account or send the CV to a CV Studio server. Browser storage is local to the browser profile and can be removed when site data is cleared; use **Export** to keep a backup. Avoid using a shared device without clearing your information afterward.

Before switching browsers, devices, or clearing site data, export a JSON backup of each CV you want to retain. A printed PDF is a finished document, not a restorable workspace backup. Treat exported JSON files as sensitive personal data.

Browser storage is also scoped to the site's origin (scheme, hostname, and port). Local development, preview deployments, and the public site can therefore have separate workspaces. Use JSON export and import to transfer a CV between origins.

See [docs/PRIVACY.md](docs/PRIVACY.md) for the current data-flow summary and planned safeguards.

## Project direction

The product goal is a dependable CV workspace with clear entry points, multiple local documents, flexible editing, useful templates, and readable exports.

- [Product requirements and roadmap](docs/PRODUCT.md)
- [Architecture and data model](docs/ARCHITECTURE.md)
- [Privacy and data handling](docs/PRIVACY.md)

## Export verification

Before sharing a PDF, inspect every page in print preview for clipped text, unexpected page breaks, and missing sections. Use sample CV data when reporting export issues rather than attaching a document containing personal information.

## Contributing

Use the issue tracker to discuss product changes before large implementation work. Keep CV content out of logs and analytics. See [CONTRIBUTING.md](CONTRIBUTING.md) for the contribution workflow.

## License

No license file is present yet. Until the project owner adds one, reuse and redistribution terms are not defined.
