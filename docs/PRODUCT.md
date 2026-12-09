# Product requirements

## Summary

CV Studio helps job seekers turn their experience into a clear, professional CV they can confidently send to employers. It is designed to work without customer accounts: users edit locally, save in their browser, and can export a portable backup.

## Audience hypothesis

Start with individual job seekers who need to create or update a CV quickly: students, early-career candidates, career changers, and working professionals.

## Product promise

Create a readable CV, see how it will look, and export it without needing an account or handing over personal career data.

## Principles

1. **No account required.** Editing, saving, and exporting a usable CV must work without registration.
2. **User-owned data.** Provide backup, import, reset, and clear explanations of local storage.
3. **Readable output first.** Prioritize legibility, accessible structure, selectable PDF text, and reliable pagination.
4. **Honest assistance.** Never invent a qualification, employer, date, or achievement for the user.
5. **Clear pricing.** Tell users what is free and what costs money before they invest time.
6. **Privacy by default.** Do not send CV contents to analytics, advertising, or AI services without a deliberate, explicit feature choice.

## MVP scope

### Must have

- Personal details, profile, work experience, education, skills, projects, certifications, and custom sections.
- Add, edit, remove, reorder, and show/hide sections and repeatable entries.
- Live preview and robust print/PDF output.
- Local autosave with safe handling of storage failures.
- JSON backup export and import with validation and useful errors.
- First-run guidance, empty states, and clear save/data-location messaging.
- Responsive and keyboard-accessible editing.
- Setup, privacy, support, and feature-status documentation.

### Not in MVP

- Customer accounts, CV cloud storage, or subscriptions.
- Public CV hosting, job-board scraping, or automatic applications.
- AI writing features.
- Live checkout before the product owner has a Paystack merchant account and credentials.

## Paid value hypothesis

Keep the core builder and one good template free. Test a one-time paid bundle for premium templates and multiple local CV variants. Consider other paid features only after user feedback shows a real need. A recurring plan is out of scope unless the product gains durable ongoing value.

## Success measures

- Users who start a CV and complete key sections.
- Users who reach preview and produce a PDF.
- Time to first successful export.
- Return use and number of variants created.
- Paid conversion, refunds, support burden, and reasons for purchase.
- User-reported confidence in the exported CV.

Analytics should use aggregate events only and never include CV text or contact information.

## Release roadmap

### 1. Product foundation
Complete accurate README and product, architecture, privacy, and monetization documentation. Confirm supported browsers and define known limitations.

### 2. Reliable editor
Review editing flows, accessibility, mobile layout, import validation, autosave failure recovery, and print pagination. Add checks for key behaviors.

### 3. User validation
Test the end-to-end workflow with target users. Address the biggest friction points before expanding features.

### 4. One-time premium bundle
After confirming demand, add a small set of differentiated templates and local named variants. Design the entitlement and recovery flow before checkout integration.

### 5. Optional ongoing features
Only consider cloud sync, AI assistance, or a subscription after separately validating user value, privacy, and ongoing operating costs.

## Open decisions

- First target audience and launch markets.
- Product name and visual identity.
- Which premium features belong in the first paid bundle.
- Whether support and license delivery are manual at first or automated.
