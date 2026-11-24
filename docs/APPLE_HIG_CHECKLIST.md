# Apple Human Interface Guidelines Checklist

> A practical review checklist synthesized from Apple's current Human Interface Guidelines. It links back to the official topic groups and summarizes the checks; it does not reproduce Apple's guidance. Use **N/A** with a short reason when a topic does not apply.

**Project:** ____________________  
**Feature / screen:** ____________________  
**Reviewer / date:** ____________________  
**Supported platforms and input methods:** ____________________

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

## 3. Accessibility and inclusion

Sources: [Accessibility](https://developer.apple.com/design/human-interface-guidelines/accessibility), [Inclusion](https://developer.apple.com/design/human-interface-guidelines/inclusion), [VoiceOver](https://developer.apple.com/design/human-interface-guidelines/voiceover)

- [ ] Text remains legible at enlarged text settings; content reflows without clipping or hiding actions.
- [ ] Foreground and background contrast are adequate in every supported appearance.
- [ ] Color is not the only way to distinguish status, errors, categories, or selected states.
- [ ] Controls have clear accessible names, roles, values, and state descriptions.
- [ ] Screen-reader order follows the visual and task order; decorative content is ignored.
- [ ] Focus is visible, logical, and not trapped; keyboard and assistive-device users can reach every core action.
- [ ] Controls are large and spaced well enough for their target platform and interaction method.
- [ ] Core actions do not depend on a complex gesture; an accessible alternative is provided.
- [ ] Audio-only information has captions, transcripts, visual cues, or another equivalent where relevant.
- [ ] Meaningful visual information has text alternatives or another nonvisual way to understand it.
- [ ] Motion, flashing, sound, and haptics do not carry essential information alone; reduced-motion or other relevant system preferences are respected.
- [ ] Language is respectful, understandable, and free of assumptions about a person's identity, ability, or circumstances.
- [ ] Dates, numbers, names, and other content account for localization and reading direction where supported.
- [ ] Accessibility has been reviewed with the platform's assistive features, not only by visual inspection.

## 4. Visual foundations

Sources: [Color](https://developer.apple.com/design/human-interface-guidelines/color), [Dark Mode](https://developer.apple.com/design/human-interface-guidelines/dark-mode), [Layout](https://developer.apple.com/design/human-interface-guidelines/layout), [Materials](https://developer.apple.com/design/human-interface-guidelines/materials), [Typography](https://developer.apple.com/design/human-interface-guidelines/typography), [Icons](https://developer.apple.com/design/human-interface-guidelines/icons), [SF Symbols](https://developer.apple.com/design/human-interface-guidelines/sf-symbols), [Images](https://developer.apple.com/design/human-interface-guidelines/images), [Motion](https://developer.apple.com/design/human-interface-guidelines/motion), [Writing](https://developer.apple.com/design/human-interface-guidelines/writing), [Branding](https://developer.apple.com/design/human-interface-guidelines/branding)

- [ ] Layout establishes hierarchy, alignment, spacing, and grouping; it adapts to available space.
- [ ] Text uses a readable type scale, line length, weight, and contrast; hierarchy is consistent.
- [ ] Color communicates intentionally, supports status meaning, and works in every supported appearance.
- [ ] Light and dark appearances preserve contrast, image legibility, and semantic color meaning.
- [ ] Icons are recognizable, consistent, and paired with labels when their meaning may be unclear.
- [ ] Images are relevant, appropriately cropped and scaled, and do not replace necessary text.
- [ ] Materials, translucency, shadows, and layering clarify hierarchy rather than reduce legibility.
- [ ] Motion communicates cause, state, or spatial relationships; it is brief and nonessential to task completion.
- [ ] Copy is concise, concrete, consistent, and written in the user's language; labels describe the action or result.
- [ ] Brand elements are recognizable without making the product feel foreign to its platform.

## 5. Navigation, content, and common task patterns

Sources: [Patterns](https://developer.apple.com/design/human-interface-guidelines/patterns), [Navigation and search](https://developer.apple.com/design/human-interface-guidelines/navigation-and-search), [Content](https://developer.apple.com/design/human-interface-guidelines/content)

- [ ] Navigation makes the current location, available destinations, and back path understandable.
- [ ] Search is easy to find when content is extensive; results, empty states, filters, and recovery are clear.
- [ ] Charts and data displays have meaningful labels, units, legends, and accessible equivalents.
- [ ] Content views distinguish reading, editing, and selection states and preserve user changes appropriately.
- [ ] Forms request only necessary information, use suitable input types, and explain format requirements before errors occur.
- [ ] Validation identifies the affected field and explains how to fix it without discarding valid input.
- [ ] Loading states appear only when needed, communicate progress when possible, and avoid blocking unrelated work.
- [ ] Empty, unavailable, and error states explain what happened and offer a relevant next step.
- [ ] Feedback confirms important actions and reports outcomes at the right level of urgency.
- [ ] Modals are reserved for focused tasks; dismissal and consequences are clear, and context is preserved.
- [ ] Destructive or irreversible actions are clearly identified and protected from accidental activation.
- [ ] Undo or another recovery path is available for consequential edits when practical.
- [ ] Onboarding teaches only what people need to start; it can be skipped or revisited when appropriate.
- [ ] Help is contextual and easy to find without interrupting a task.
- [ ] Account creation and sign-in do not create an unnecessary barrier; account and recovery states are understandable.
- [ ] Settings are organized around user goals and explain the effect of important choices.
- [ ] Notifications are timely, relevant, controllable, and do not expose sensitive information unexpectedly.
- [ ] Sharing, collaboration, file handling, printing, ratings, and reviews are included only where they serve a real user task.
- [ ] Audio, video, full-screen, multitasking, and live-viewing behaviors account for interruption and changing context when relevant.

## 6. Components and interaction controls

Sources: [Components](https://developer.apple.com/design/human-interface-guidelines/components), [Content](https://developer.apple.com/design/human-interface-guidelines/content), [Layout and organization](https://developer.apple.com/design/human-interface-guidelines/layout-and-organization), [Menus and actions](https://developer.apple.com/design/human-interface-guidelines/menus-and-actions), [Presentation](https://developer.apple.com/design/human-interface-guidelines/presentation), [Selection and input](https://developer.apple.com/design/human-interface-guidelines/selection-and-input), [Status](https://developer.apple.com/design/human-interface-guidelines/status), [System experiences](https://developer.apple.com/design/human-interface-guidelines/system-experiences)

- [ ] A system-defined component is used where it matches the task and provides expected behavior.
- [ ] Custom controls preserve familiar semantics and communicate how to use them.
- [ ] Each control has a clear enabled, disabled, selected, focused, pressed, loading, and error state as applicable.
- [ ] Menus group related actions, use concise labels, and distinguish destructive actions.
- [ ] Selection is visible and understandable; multi-select behavior and exit path are clear.
- [ ] Status indicators distinguish progress, success, warning, and failure without relying on color alone.
- [ ] Presentation style matches the importance and scope of the task; the underlying context is not obscured unnecessarily.
- [ ] Text, image, chart, and web content remain legible, responsive, and accessible in their containers.
- [ ] Repeated components share consistent spacing, labels, states, and behavior.
- [ ] System experiences and system-owned UI are used where appropriate instead of imitating them.

## 7. Input methods

Sources: [Inputs](https://developer.apple.com/design/human-interface-guidelines/inputs), [Gestures](https://developer.apple.com/design/human-interface-guidelines/gestures), [Keyboards](https://developer.apple.com/design/human-interface-guidelines/keyboards), [Pointing devices](https://developer.apple.com/design/human-interface-guidelines/pointing-devices), [Focus and selection](https://developer.apple.com/design/human-interface-guidelines/focus-and-selection)

- [ ] Touch, pointer, keyboard, remote, or other supported inputs can complete the core task.
- [ ] Focus and selection are visible and move in a predictable order.
- [ ] Keyboard shortcuts and hardware controls supplement discoverable on-screen actions.
- [ ] Gestures are consistent, discoverable when needed, and have an alternative for essential actions.
- [ ] Pointer hover, click, drag, and target behavior is appropriate where pointing devices are supported.
- [ ] Hardware-specific inputs (Action button, Camera Control, Digital Crown, Apple Pencil, eyes, motion sensors, or remotes) are supported only when relevant and documented in the experience.
- [ ] Input methods do not conflict with assistive technology or platform navigation.

## 8. Privacy, accounts, and integrated technologies

Sources: [Privacy](https://developer.apple.com/design/human-interface-guidelines/privacy), [Technologies](https://developer.apple.com/design/human-interface-guidelines/technologies)

- [ ] Requests for personal data or device capabilities are contextual, necessary, and explained before access is requested.
- [ ] People can understand what data is used, how it affects the experience, and how to manage or revoke access.
- [ ] Sensitive content is not exposed in notifications, previews, shared screens, or public contexts without a clear choice.
- [ ] Sign-in, purchases, payments, subscriptions, and account changes clearly identify the action, cost, and consequences.
- [ ] AI or machine-learning features communicate when content is generated or transformed, provide meaningful controls, and support correction when appropriate.
- [ ] Cloud sync, sharing, location, maps, media, health, home, wallet, NFC, and other integrations are included only when they support a defined user need.
- [ ] Integrated features handle unavailable permission, network, device, or service states gracefully.
- [ ] Background, always-on, and cross-device behavior preserves privacy and keeps information current where applicable.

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

SIMRS is described in its root README as a responsive web app and PWA, including phone workflows for mobile QR lookup, offline issue reporting, and technician work/vendor tracking. Apply transferable HIG guidance to both desktop and phone experiences. Treat camera access, offline queues, cached data, and synchronization as actual PWA workflows; mark Apple-only hardware or native services N/A unless a native target is introduced. This checklist complements web accessibility and PWA requirements.

## Official HIG index

[Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines)
