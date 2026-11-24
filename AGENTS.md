## UI and UX work

For any user-facing UI, layout, component, or interaction change:

1. Read [the Apple HIG checklist index](docs/apple-hig/README.md) and the Markdown checklist file(s) relevant to the change. Use [the structured checklist](docs/apple-hig/checklist.json) when a machine-readable checklist is useful.
2. Identify the target roles, their main tasks, supported screen sizes, and input methods before choosing a visual direction. When available, read the SIMRS root README and relevant PRD/SRS/domain docs; if those sources are not in the workspace, do not invent product behavior. Preserve established product behavior and design conventions.
3. Consult the relevant official [Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines) topic pages; the repository checklist is a summary, not a substitute for the current source. Prefer Apple’s Markdown page versions. For `/design` pages, try the `/tutorials/data` Markdown URL described in the source-reading guidance; verify that it contains the requested page. If that route fails, use the official page’s Markdown alternative or direct `.md` version when available. If the page cannot be read, say so and do not claim to have applied it.
4. Apply the HIG’s transferable principles—clarity, hierarchy, accessibility, feedback, predictable interaction, and responsive layout—to SIMRS’s responsive web app/PWA. The product includes desktop workflows and phone workflows for field use, including mobile QR lookup and technician work. Do not assume this is a separate native app or copy Apple-native navigation, controls, or system chrome into the web UI by default. Apply Apple-specific APIs and system UI only when the actual target supports them.
5. Design and implement all relevant states, including loading, empty, error, success, validation, disabled, destructive, offline, queued, syncing, sync failure, and conflict states as applicable. For mobile field workflows, preserve drafts and queued reports across interruptions, show cached-data freshness, and provide clear retry/recovery paths. Keep controls functional and consistent with the app’s actual data and behavior.
6. Review desktop administration workflows and phone field workflows at relevant viewport sizes. Check touch and keyboard access, visible focus, semantic structure and labels, contrast, text scaling, reduced motion where applicable, QR/camera permission denial and fallback, and offline-to-online synchronization. Inspect the rendered result and iterate when visual review is available.
7. In the completion summary, name the HIG topics applied and note any important N/A items or constraints.

## Verification

After every change, run `bun run format`, `bun run lint`, and `bun run check` from `web/`. All three must pass before marking the work complete.

For frontend behavior changes, run Jest unit tests. For React component changes, also run Cypress Component Testing. For HTTP behavior changes, run Supertest integration tests against the frontend server. Add or update tests when existing coverage misses the changed behavior. Report the commands and results; required tests must pass before completion.

<!-- intent-skills:start -->
## Skill Loading

Use the repository’s installed Intent. If it is unavailable, report the missing dependency instead of downloading a replacement.
Before editing files for a substantial task:
- Run `bunx --no-install --package @tanstack/intent intent list` from the workspace root to see available local skills.
- If a listed skill matches the task, run `bunx --no-install --package @tanstack/intent intent load <package>#<skill>` before changing files.
- Use the loaded `SKILL.md` guidance while making the change.
- Monorepos: when working across packages, run the skill check from the workspace root and prefer the local skill for the package being changed.
- Multiple matches: prefer the most specific local skill for the package or concern you are changing; load additional skills only when the task spans multiple packages or concerns.
<!-- intent-skills:end -->
