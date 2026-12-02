# Architecture and implementation status

## Runtime

- **MCP/App framework:** Skybridge 2.x.
- **Language and UI:** TypeScript, React.
- **Initial client:** ChatGPT-compatible MCP App.
- **Domain core:** platform-independent TypeScript modules.
- **Planned persistence:** PostgreSQL + pgvector.
- **Planned graph:** PostgreSQL-backed typed relationship model.
- **Planned scholarly connectors:** OpenAlex, Crossref, Semantic Scholar and Unpaywall.

## Implemented in the foundation

| Capability | State | Notes |
|---|---|---|
| MCP app entry point | Scaffolded | Skybridge app registration |
| Opportunity discovery tool | Contract/UI scaffold | Returns setup state; no live provider |
| Topic investigation tool | OpenAlex connected | Retrieves metadata records; no generated literature synthesis |
| Project continuity tool | Contract/UI scaffold | Returns setup state; no project database |
| Opportunity ranking | Initial heuristic | Tested domain helper; not a novelty score |
| Memory access policy | Initial helper | Must be enforced by authenticated server services |
| Unit tests | Added | Not yet confirmed in a CI run |
| CI workflow | Added | Test, typecheck and build jobs |
| Authentication/OAuth | Not implemented | Required before user data access |
| PostgreSQL persistence | Not implemented | Migration and repository layer required |
| OpenAlex adapter | Initial implementation | Metadata search with OA labelling; provider integration tests still needed |
| Other scholarly adapters | Not implemented | API terms, quotas and attribution need validation |
| Embeddings/pgvector | Not implemented | Provider and model selection remain configurable |
| Knowledge graph persistence | Not implemented | Schema and graph service are future work |
| Agent orchestration/workers | Not implemented | Approval, budgets and resumability required |
| Production deployment | Not implemented | Hosting/region decision remains open |

## Security boundary

The current MCP handlers intentionally return empty setup states. They do not read private records, call unapproved providers, or claim that scholarly research has been performed. This is deliberate until authenticated identity, tenant isolation, persistence and permission checks exist.

The pure canAccessMemory helper is a domain rule, not an authorization system. Production access must derive the researcher identity from a verified authentication context and enforce ownership/membership in the server and database. Never accept a researcher ID from tool input as proof of identity.

## Next implementation sequence

1. Validate the generated Skybridge app with Node 24 and run CI.
2. Implement authentication and a verified researcher context.
3. Add PostgreSQL migrations, tenant-aware repositories and audit events.
4. Add integration adapters with source provenance, rate limits and usage-policy checks.
5. Implement memory scopes, semantic retrieval and graph relationships.
6. Add project lifecycle, approval gates and supervised workflows.
7. Add evaluation datasets, security tests, deployment and backup/restore.
