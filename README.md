# Nightshift Demo Target

A tiny public repository used as the demo target for the
**Tech-Debt Night Crew** hackathon project.

The crew reads SonarQube Cloud issues from this project, fixes only safe and
scoped smells with Tirion, verifies with `npm test` and SonarQube, and opens a
pull request. It never merges automatically; a human reviews and merges.

## Demo history

- PR #1: pinned a GitHub Action to a full commit SHA (`githubactions:S7637`).
- PR #2: anchored a super-linear regex in `src/format.js` (`javascript:S8786`).
- PR #3: simplified two seeded regex smells; human review followed up with
  proper anchoring so SonarCloud actually cleared them.
- `chore(demo)` commits seed small, safe smells so the unattended run has real
  work to do.

SonarCloud: https://sonarcloud.io/project/overview?id=Aditya12D_nightshift-demo-target

## Local check

```bash
npm test
```
