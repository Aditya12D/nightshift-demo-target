# Nightshift Demo Target

A tiny public repository containing a few safe SonarQube issues for the
**Tech-Debt Night Crew** hackathon demo.

## Issues included

- `javascript:S1481` — unused local variables in `src/math.js` and `src/format.js`

The Night Crew should fix these automatically, verify with `npm test` and
SonarQube, then open a PR without merging.

## Local check

```bash
npm test
```
