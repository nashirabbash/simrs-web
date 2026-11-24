# Apple HIG checklist files

This folder contains a browsable Markdown set and a machine-readable checklist derived from Apple's Human Interface Guidelines. It summarizes the guidance for review and links to Apple for the authoritative, current wording.

## Files

- [Scope, platform fit, and design principles](01-scope-and-design.md)
- [Foundations, accessibility, and inclusion](02-foundations-and-accessibility.md)
- [Patterns and common user tasks](03-patterns-and-tasks.md)
- [Components and content](04-components-and-content.md)
- [Inputs and interaction](05-inputs-and-interaction.md)
- [Privacy and integrated technologies](06-privacy-and-technologies.md)
- [Mobile PWA and technician workflows](07-mobile-pwa-technician-workflows.md)
- [Structured checklist JSON](checklist.json)
- [Single-page Markdown checklist](../APPLE_HIG_CHECKLIST.md)

## Use

In `checklist.json`, each item starts with `status: "todo"`; set it to `"done"` or `"na"` during review. Add a reason to an N/A item in the review notes or issue tracker. SIMRS is a responsive web app/PWA with desktop workflows and phone field workflows, including QR lookup, offline issue reporting, and technician work. Apply Apple-only platform features only when they fit the actual target; focus on transferable interaction, accessibility, layout, privacy, and feedback guidance.

The checklist is a review aid, not a mirror of Apple's full documentation. Follow each linked Apple topic for platform-specific requirements and updates.
