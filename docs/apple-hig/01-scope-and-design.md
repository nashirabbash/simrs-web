# Scope, platform fit, design principles

## 1. Scope and platform fit

Source: [Getting started](https://developer.apple.com/design/human-interface-guidelines/getting-started)

- [ ] The target platforms, device sizes, orientations, and input methods are named before design review.
- [ ] The design serves the task and context people use the product for, rather than copying platform chrome without a reason.
- [ ] Platform conventions are followed where the product runs natively; custom behavior has a clear user benefit.
- [ ] The experience adapts when the same task moves between supported device sizes or contexts.
- [ ] Platform-specific sections below are marked applicable or N/A with a reason.

## 2. Design principles and experience quality

Source: [Design principles](https://developer.apple.com/design/human-interface-guidelines/design-principles)

- [ ] The primary purpose and next useful action are clear on entry.
- [ ] Content is prioritized by importance; visual hierarchy makes the task easy to scan.
- [ ] Familiar patterns are used where they reduce learning, and novel patterns are explained in context.
- [ ] The interface feels direct: actions produce understandable, timely results.
- [ ] The design avoids unnecessary steps, interruptions, and repeated data entry.
- [ ] People can recover from mistakes and understand consequences before destructive actions.
- [ ] The visual style supports the product's identity without obscuring content or controls.
- [ ] Similar screens and actions behave consistently across the product.

## 9. Platform-specific review

Source: [Designing for iOS, iPadOS, macOS, tvOS, visionOS, watchOS, and games](https://developer.apple.com/design/human-interface-guidelines/getting-started)

For each supported platform, review the corresponding Apple HIG page and mark below:

- [ ] iOS
- [ ] iPadOS
- [ ] macOS
- [ ] tvOS
- [ ] visionOS / spatial experiences
- [ ] watchOS / glanceable experiences
- [ ] Games
- [ ] iPhone Duo / multiple-display behavior, if supported
- [ ] Right-to-left layout and localization, if supported

For each checked platform:

- [ ] Screen size, safe areas, windowing, orientation, and system UI are accounted for.
- [ ] Platform navigation, input, text, controls, and accessibility conventions are followed.
- [ ] Multitasking, interruptions, device state, and handoff between contexts are considered.
- [ ] The feature is tested on the smallest and largest supported layouts and with the primary input method.

## 10. Mobile PWA and technician workflows

Source: [SIMRS README](https://github.com/nashirabbash/simrs/blob/main/README.md)

- [ ] Phone workflows prioritize the confirmed field tasks for clinicians and technicians, without assuming unverified roles or requirements.
- [ ] Mobile QR lookup is reachable and understandable; when camera access is unavailable or denied, a manual equipment lookup remains available where supported.
- [ ] Offline status is clear, and cached equipment details show enough context to avoid presenting stale data as current.
- [ ] An issue report created offline is preserved, visibly queued, and synchronized when connectivity returns.
- [ ] Sync progress, success, failure, retry, duplicate prevention, and conflict handling are clear; a temporary network loss does not silently discard entered information.
- [ ] Technician assignments, repair progress, vendor service evidence, and maintenance/calibration tasks use concise mobile flows and show their relevant states.
- [ ] Mobile controls support touch and assistive technologies; essential actions do not depend on hover or gesture alone.
- [ ] Phone field workflows and desktop inventory/admin workflows are each reviewed at their relevant viewport sizes.

## 11. Final review

- [ ] Every applicable section above has been reviewed; N/A items include a reason.
- [ ] The most important task can be completed without instructions from a designer.
- [ ] The screen has been checked for loading, empty, error, success, disabled, and destructive states.
- [ ] Accessibility, enlarged text, contrast, keyboard/focus, and assistive-technology behavior have been reviewed.
- [ ] The experience has been reviewed on all supported screen sizes, appearances, and input methods.
- [ ] The design uses platform-specific recommendations only for platforms the product actually supports.
- [ ] Open issues and deliberate exceptions are recorded with an owner or follow-up.

## Applicability note for simrs-web

This project is a web frontend. Apply the HIG's transferable guidance on clarity, accessibility, hierarchy, feedback, forms, navigation, privacy, and responsive behavior. Mark Apple-only hardware, native system services, and platform-specific UI as N/A unless the product adds a native Apple target. This checklist complements the web platform's own accessibility and interaction requirements.

## Official HIG index

[Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines)
