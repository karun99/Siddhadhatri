# SIDDHADHATRI

**Discover knowledge. Connect evidence. Advance research.**

SIDDHADHATRI is an open-source Personal Research Intelligence System. The first interface is a ChatGPT-compatible MCP App built with [Skybridge](https://github.com/alpic-ai/skybridge), TypeScript and React.

> **Development status:** early foundation. The approved product specification is in [SPEC.md](./SPEC.md). Only OpenAlex metadata search is currently connected. Persistent storage, authentication, production authorization and additional provider adapters are not yet configured. The app deliberately returns explicit setup states instead of fabricating scholarly results or exposing unprotected records.

## Current foundation

- Three MCP entry points: research opportunity discovery, topic investigation and project continuity.
- Three matching interactive research views.
- OpenAlex scholarly metadata search for topic investigation, with provenance and explicit open-access labelling.
- Domain-level opportunity ranking heuristic with transparent inputs.
- Deny-by-default memory access policy helpers.
- Initial unit tests for ranking and memory access.
- Skybridge development/build scripts.

## Requirements

- Node.js 24.18+
- npm 10+ (or pnpm)

## Local setup

```bash
git clone https://github.com/karun99/Siddhadhatri.git
cd Siddhadhatri
npm install
cp .env.example .env
npm run dev
```

Skybridge serves the MCP endpoint at `http://localhost:3000/mcp` and its local developer interface at `http://localhost:3000/`.

## Verification

```bash
npm test
npm run typecheck
npm run build
```

## Architecture direction

The core remains platform-independent. Skybridge provides the initial MCP/ChatGPT interface. The planned persistence layer is PostgreSQL with pgvector and a PostgreSQL-backed graph abstraction. External research artifacts remain researcher-controlled. The implementation will add authenticated repositories and provider adapters behind explicit interfaces.

## Security principles

- Never treat model or UI input as authorization.
- Keep personal, project, shared and institutional memory scopes separate.
- Require server-side identity and resource authorization before reading or writing research data.
- Do not send confidential research to an unapproved model provider.
- Require explicit researcher approval for consequential external actions.
- Keep secrets in environment variables or a secret manager; never commit them.
- Clearly distinguish evidence, inference, hypotheses and generated suggestions.

## Roadmap

1. Validate Skybridge bootstrap and MCP view rendering.
2. Implement identity, OAuth and server-side authorization.
3. Add PostgreSQL migrations, repository layer, tenant isolation and audit events.
4. Expand scholarly adapters (Crossref, Semantic Scholar and Unpaywall) with rate limits and provenance.
5. Implement project memory, semantic retrieval and knowledge graph.
6. Add supervised workflows, approvals and specialist agents.
7. Add evaluation, deployment and operational controls.

## License

Apache License 2.0. See [LICENSE](./LICENSE).
