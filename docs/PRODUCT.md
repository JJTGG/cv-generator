# Product requirements

## Summary

CV Studio helps people create, organize, and export professional CVs. It runs without customer accounts; CVs stay in the user's browser and can be exported as backups.

## Audience

Initial audience: individual job seekers, including students, early-career candidates, career changers, and working professionals. The first release should be useful without assuming a particular industry or country.

## Product promise

Create and tailor a readable CV, see the result as you edit, and export it without registration or a cloud account.

## Principles

1. **No account required.** Create, edit, save, and export without registration.
2. **User-owned data.** Explain browser storage and support backup, import, and reset.
3. **Readable output first.** Prioritize legibility, accessible structure, selectable PDF text, and reliable pagination.
4. **Honest content.** Never invent a qualification, employer, date, or achievement.
5. **Privacy by default.** Do not send CV contents to analytics or other services.
6. **Low friction.** Keep the main editing and export flow direct and understandable.

## Product surfaces

- Public product home with a clear explanation of the workflow and local data model.
- Browser-local workspace for recent CVs, document creation, and template selection.
- Focused editor with structured sections, live preview, and print/PDF export.

## Core product scope

- Personal details, profile, work experience, education, skills, projects, certifications, and user-created sections.
- Add, edit, delete, reorder, and show/hide sections and repeatable entries.
- Live preview and clean print/PDF output.
- Local autosave with clear save status and safe handling of storage failures.
- JSON backup export/import with validation and useful errors.
- Multiple named CV documents stored locally.
- Accessible, responsive editing and helpful empty states.
- A small set of distinct, readable templates.

## Out of scope

- Customer accounts and cloud CV storage.
- Payments, subscriptions, advertising, and paid feature gates.
- Job-board scraping, automatic applications, and public CV hosting.
- AI processing of CV content.

## Success measures

- Users who start a CV and complete key sections.
- Users who reach preview and create a PDF.
- Time to first successful export.
- Return use and number of local CV variants created.
- User-reported confidence in the exported CV.

If analytics are added, use only aggregate interaction events; never include CV text or contact information.

## Roadmap

### 1. Product foundation — implemented
The account-free local workflow, structured editor, import/export, and privacy guidance are in place.

### 2. Reliable editor — implemented; usability verification remains
Users can edit standard and custom sections, reorder and show or hide sections, and import validated backups. Verify responsive and keyboard interaction with users and supported browsers.

### 3. Document management — implemented
Users can create, rename, duplicate, switch, and delete multiple locally stored CVs.

### 4. Templates and export — templates implemented; print verification remains
Professional and Modern templates are available. Verify page sizes, print layout, selectable text, and pagination in supported browsers.

### 5. Platform experience — implemented
A product home, document workspace, template gallery, and focused editor now form the main user journey.

### 6. Launch quality — remaining
Run usability sessions, resolve major friction, publish final support and privacy information, choose a license, and verify print output in supported browsers.

## Open product decisions

- Final product name and visual identity.
- Which template styles best serve the first users.
- Whether A4, Letter, or both should be supported at launch.
- Which browsers to support.
