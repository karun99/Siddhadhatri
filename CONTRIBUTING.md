# Contributing

Thanks for helping build SIDDHADHATRI.

## Before contributing

1. Read SPEC.md and docs/architecture/current-state.md.
2. Open an issue for substantial features or architecture changes.
3. Keep provider-specific code behind replaceable adapters.
4. Never add real credentials, private research data or unpublished manuscripts to fixtures.

## Development

Requirements: Node.js 24.18+.

```bash
npm install
npm run dev
npm test
npm run typecheck
npm run build
```

## Engineering expectations

- Add or update tests for behavioral changes.
- Enforce authorization on the server, not in UI components.
- Preserve provenance for scholarly claims and imported records.
- Distinguish verified facts, inferences, hypotheses and generated text.
- Do not fabricate sources, citations, experiments or test results.
- Consequential external actions require explicit researcher approval.
- Document configuration and migration changes.

## Pull requests

Include the problem, proposed change, tests run, security/privacy impact, migration impact and any new external service or cost. Do not claim checks passed unless they were actually run.
