# Mobile PWA and technician workflows

SIMRS is described as a responsive web app and PWA, with mobile QR lookup, offline-capable issue reporting, and technician work/vendor tracking. This checklist adds SIMRS-specific review items to the general HIG checklist; confirm details against the current product requirements.

Source: [SIMRS README](https://github.com/nashirabbash/simrs/blob/main/README.md)

- [ ] Phone workflows prioritize the confirmed field tasks for clinicians and technicians, without assuming unverified roles or requirements.
- [ ] Mobile QR lookup is reachable and understandable; when camera access is unavailable or denied, a manual equipment lookup remains available where supported.
- [ ] Offline status is clear, and cached equipment details show enough context to avoid presenting stale data as current.
- [ ] An issue report created offline is preserved, visibly queued, and synchronized when connectivity returns.
- [ ] Sync progress, success, failure, retry, duplicate prevention, and conflict handling are clear; a temporary network loss does not silently discard entered information.
- [ ] Technician assignments, repair progress, vendor service evidence, and maintenance/calibration tasks use concise mobile flows and show their relevant states.
- [ ] Mobile controls support touch and assistive technologies; essential actions do not depend on hover or gesture alone.
- [ ] Phone field workflows and desktop inventory/admin workflows are each reviewed at their relevant viewport sizes.
