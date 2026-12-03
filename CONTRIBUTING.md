# Contributing

Contributions to `repo-blueprint-skills` are welcome.

## Guidelines

1. **Keep skills domain-agnostic**: Never hardcode company, bank, or proprietary product names into `SKILL.md` or `references/`.
2. **Respect progressive disclosure**: Keep `SKILL.md` concise and place detailed checklists or patterns in `references/`.
3. **Use Conventional Commits**:
   - `feat(repo-blueprint): ...`
   - `fix(repo-domain-guide): ...`
   - `docs: ...`
   - `ci: ...`

## Local Verification

Before opening a pull request, run:

```bash
node --check skills/repo-blueprint/scripts/verify-blueprint.mjs
node skills/repo-blueprint/scripts/verify-blueprint.mjs skills/repo-blueprint/templates/blueprint-shell.html
npx --yes skills add . --list
```
