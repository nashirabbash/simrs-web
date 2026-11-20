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