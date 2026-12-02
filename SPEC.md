# SIDDHADHATRI

## Product Requirements and Technical Specification

**Product:** SIDDHADHATRI --- Personal Research Intelligence System\
**Tagline:** Discover knowledge. Connect evidence. Advance research.\
**Document status:** Draft prepared from approved product discovery and
architecture decisions\
**Version:** 0.1.0\
**Date:** 2 December 2026\
**Architecture status:** Consolidated architecture approved\
**Implementation status:** Not yet implemented

------------------------------------------------------------------------

## 1. Executive Summary

SIDDHADHATRI is an open-source, researcher-centred Personal Research
Intelligence System. It helps researchers discover meaningful research
opportunities, investigate topics using trustworthy scholarly evidence,
preserve research continuity, and advance projects through supervised
AI-assisted workflows.

The first release is a ChatGPT App built using the OpenAI Apps SDK and
Model Context Protocol (MCP). Its backend and research engine must
remain platform-independent so that web, mobile, institutional and
self-hosted interfaces can be added without redesigning the core.

SIDDHADHATRI combines conversational orchestration with interactive
research views, a permission-aware research memory, a hybrid semantic
and knowledge-graph layer, specialist research agents, and
researcher-controlled external artifact storage.

The system is designed to support an individual researcher's personal
workspace and, progressively, multi-researcher collaboration across
faculty, scholars, students, co-authors, reviewers and institutions.

### 1.1 Core promise

-   Discover research opportunities grounded in a researcher's academic
    profile and relevant evidence.
-   Investigate a topic through open-access scholarly sources and
    transparent synthesis.
-   Continue research projects with preserved context, decisions,
    evidence and reproducible history.
-   Keep researchers in control of research data, AI providers, agent
    permissions, collaboration and consequential actions.

### 1.2 Product principles

1.  Researcher authority: AI recommends and assists; researchers retain
    final academic authority.
2.  Evidence before assertion: claims should be linked to sources,
    provenance and uncertainty.
3.  Continuity: preserve research context and decisions across sessions,
    projects and supported providers.
4.  Privacy by default: private research and memory are not shared
    automatically.
5.  Open source: the core is fully open source under Apache License 2.0.
6.  Modular integration: connectors, agents, models and interfaces can
    be enabled, disabled or replaced.
7.  Reproducibility: preserve the information needed to understand and
    reproduce research work.
8.  Transparency: distinguish verified facts, interpretations,
    hypotheses and AI-generated suggestions.
9.  Human approval: consequential actions require configured researcher
    approval.
10. Portability: researcher intelligence and project records should be
    exportable and migratable.

------------------------------------------------------------------------

## 2. Product Scope and Audience

### 2.1 Initial audience

The initial pilot is personal-first, using the pilot researcher's
academic profile, publications, projects, teaching and research
artifacts as validation material. The architecture must support multiple
independent researchers from the beginning.

Target users include: - Individual researchers and independent
scholars. - Faculty members and research supervisors. - Undergraduate
and postgraduate research students. - Co-authors and research
collaborators. - Research groups and institutions.

### 2.2 Personal and multi-researcher modes

**Personal mode** initializes an individual researcher's profile,
research interests, academic history, projects and preferences.

**Multi-researcher mode** supports independent profiles, workspaces,
project membership, granular collaboration permissions and
institution-level governance.

Private profile data and personal memory must not become shared merely
because a user joins a project or institution.

### 2.3 Initial platform strategy

-   Initial user-facing release: ChatGPT App using Apps SDK and MCP.
-   Core engine: platform-independent services and APIs.
-   Later interfaces: web, mobile, institution-hosted and self-hosted
    deployments.
-   Rollout: personal alpha, faculty beta, institutional pilot, then
    open-source release.

### 2.4 In scope

-   Researcher intelligence initialization.
-   Research opportunity discovery and ranking.
-   Scholarly literature investigation and synthesis.
-   Research gap and question development.
-   Research project lifecycle and continuity.
-   Research memory and knowledge graph.
-   Dataset, experiment and result management.
-   Manuscript and publication support.
-   Collaboration and supervision.
-   Research impact and proactive intelligence.
-   Extensible agents, tools and connectors.
-   Research governance, privacy, audit and portability.

### 2.5 Out of scope for autonomous execution

The system must not, without explicit authorization: - Submit a
manuscript, grant, patent or other formal application. - Publish or
publicly disclose private research. - Change ownership or licensing
declarations. - Share confidential project materials. - Delete external
artifacts or repositories. - Send unpublished work to an unapproved AI
provider. - Claim ethics approval, publication acceptance, legal
compliance or scientific validity merely because automated checks
passed.

------------------------------------------------------------------------

## 3. Researcher Intelligence and Onboarding

### 3.1 Identity sources

Support optional adapters for: - ORCID. - Google Scholar, subject to
supported access methods and terms. - Vidwan, subject to supported
access methods and terms. - Researcher-provided CVs, publications,
manuscripts, proposals, notes and project documents.

Authentication identity and academic identity are separate concepts. A
login account must not be assumed to prove an academic identity.

### 3.2 Initialization workflow

1.  Authenticate the researcher.
2.  Obtain explicit consent for each connected identity and document
    source.
3.  Import or retrieve available academic information.
4.  Extract expertise, methods, topics, publications, projects and
    collaborators.
5.  Identify conflicts, missing fields and uncertain inferences.
6.  Reconcile records using provenance and evidence.
7.  Present a researcher verification and correction step.
8.  Initialize personal research memory and knowledge graph.
9.  Generate the first research briefing with ranked opportunities.
10. Let the researcher select a direction before full investigation
    begins.

### 3.3 Profile data quality

Each profile assertion should be labelled as one of: - Verified from a
connected or supplied source. - Researcher-confirmed. - Extracted but
unverified. - Inferred by the system. - Conflicting or unresolved.

Researchers must be able to inspect, correct, pause personalization and
reset supported profile intelligence.

### 3.4 Pilot profile

The initial pilot may use the researcher's supplied academic profile and
project context, including expertise in Data Science, Artificial
Intelligence, Generative AI, machine learning, predictive analytics,
explainable AI, full-stack development, RAG, multi-agent systems and AI
education. The pilot includes the research work titled *Intelligent
Communication and Engagement Prediction Platform Using Machine Learning
and Large Language Models*, reported as using XGBoost, explainability
and LLM-assisted outreach generation, with reported accuracy of 83.6%
and ROC-AUC of 0.87. These figures are researcher-supplied claims until
independently verified from the underlying study and data.

The pilot profile is test data, not a hard-coded product identity or a
default public profile.

------------------------------------------------------------------------

## 4. Core User Experience

### 4.1 Interaction model

Use a hybrid conversational workspace: - Conversation handles
instructions, clarification, reasoning and summaries. - Interactive
views handle browsing, comparison, selection, approval and structured
project interaction. - Backend tools perform authorized operations and
persist approved changes. - Local UI state is used for temporary
selections and display state. - Persistent changes are made through
backend action tools.

### 4.2 Three primary interactive views

#### View A: Discover Research Opportunities

Proposed MCP view tool: `discover_research_opportunities`

Responsibilities: - Retrieve permitted researcher intelligence. -
Discover potential research domains and titles without requiring the
researcher to nominate a domain first. - Rank candidate opportunities
against expertise, interests, evidence, gaps, objectives, feasibility,
deadlines and potential impact. - Present supporting evidence, relevant
literature, potential novelty, feasibility and uncertainty. - Allow
comparison, refinement, bookmarking and researcher selection.

The first briefing is researcher-selects: preliminary evidence discovery
may be autonomous, but the researcher chooses the direction before full
investigation or project commitment.

#### View B: Investigate a Research Topic

Proposed MCP view tool: `investigate_research_topic`

Responsibilities: - Accept a topic, question or selected opportunity. -
Discover relevant open-access scholarly evidence. - Classify source
type, peer-review status, recency, relevance and evidence strength. -
Synthesize literature and identify agreements, disagreements and
limitations. - Identify evidence-backed gaps and candidate research
questions. - Support hypotheses, objectives and methodology
development. - Preserve source links, citations and provenance.

#### View C: Continue a Research Project

Proposed MCP view tool: `continue_research_project`

Responsibilities: - Select a project and retrieve its authorized
research memory. - Summarize objectives, questions, decisions, evidence,
progress and outstanding work. - Show tasks, milestones, experiments,
manuscripts and pending approvals. - Recommend next actions based on
project context. - Execute only approved tasks. - Preserve outputs,
decisions and workflow state.

### 4.3 Shared workspace context

All three views use common researcher and project context subject to
permissions. A view must not expose private memory or project content
outside the caller's authorized scope.

### 4.4 Accessibility and internationalization

Support responsive desktop, tablet and mobile layouts; configurable
language and research-processing language; keyboard and screen-reader
access; contrast and theme settings; voice, text and alternative inputs
where supported; regional date, number and citation conventions.

------------------------------------------------------------------------

## 5. Research Lifecycle Capabilities

### 5.1 Research project configuration

Researchers can define project types, domains, methodologies,
objectives, stages, templates and evaluation criteria. The system must
not force a fixed taxonomy or methodology.

Workflows may start blank or from optional templates and remain
customizable at every stage.

### 5.2 Evidence and scholarly discovery

Researchers configure scholarly sources, publishers, journals,
conferences, repositories, theses, books, datasets, patents, technical
reports, languages, dates, geographic coverage and quality criteria.

**Full-text access policy:** use open-access papers, repositories and
datasets. Respect licenses and usage rights. Exclude paywalled full-text
content. Metadata and source links may be retained where permitted.

Preprint inclusion is researcher-configurable. Preprints must be
labelled distinctly from peer-reviewed publications, and later published
versions should be linked when identified.

Source selection should be discipline-adaptive. Examples include
computer science proceedings and preprints, PubMed and clinical evidence
for healthcare, ERIC for education, and appropriate journals and
official datasets for social sciences.

### 5.3 Citation and reference management

Provide integrated reference discovery, import, organization,
annotation, metadata verification, duplicate detection and citation
formatting. Support DOI metadata and styles including IEEE, APA, MLA and
Chicago. External reference managers may be integrated later.

### 5.4 Research ethics and integrity

Ethics, institutional and publication requirements are configurable per
project. Support checks for approvals, consent, data protection,
originality, citations, AI disclosure and policy requirements. The
system may identify missing evidence or checklist items but must never
infer actual ethics approval from checklist completion.

### 5.5 Datasets and experiments

Dataset management includes: - Local, repository, API and institutional
imports. - External references rather than unnecessary duplication. -
Dataset versions, metadata, provenance and lineage. - Cleaning and
transformation records. - Sensitive-data permissions and quality
checks. - Reproducibility, retention, export and deletion controls.

Experiment management includes protocols, hypotheses, variables,
parameters, baselines, execution, scheduling, metrics, logs, results,
visualizations, versioning and reproducibility. AI may help design and
analyze experiments under project permissions and configured approval
gates.

### 5.6 Results and scientific analysis

Support configurable statistical tests, discipline-specific metrics,
validation, significance and confidence thresholds, cross-validation,
benchmarking, uncertainty and error analysis, visualizations and
Python/R/SPSS/MATLAB integrations where available.

AI interpretations must be evidence-backed and distinguish statistical
results from causal claims, assumptions and hypotheses. Reports should
be reproducible.

### 5.7 Manuscripts and publication

Support configurable structures and templates; IEEE, APA and other
styles; figures, tables and equations; DOCX, LaTeX, PDF and Markdown;
version history; co-author editing, comments and reviews; citation and
evidence validation; originality checks; cover letters and supplementary
materials; reviewer responses; submission checklists; preprints,
repositories, open access and DOI tracking.

Actual submission or publication requires explicit researcher
authorization. Never claim acceptance or successful submission without
reliable confirmation.

### 5.8 Funding and grants

Support discovery of national and international grants, agencies and
programmes; eligibility and deadline extraction; proposal and abstract
drafting; budgets; co-investigator coordination; milestones;
deliverables; reports; expenditure tracking; funding acknowledgements
and publication links. Eligibility must not be assumed.

### 5.9 Intellectual property

Record project-configured ownership declarations, contributor
attribution, copyright, licenses, institutional and sponsor policies,
patent/commercialization intentions, reuse and derivative-work
permissions, AI contribution disclosures and audit history. The system
records declarations and does not independently determine legal
ownership.

### 5.10 Impact and dissemination

Impact monitoring is automatic subject to consent and source
availability. Monitor citations and scholarly mentions, publication
visibility, related studies, follow-up opportunities, industry,
educational, policy and community adoption evidence, collaboration
opportunities, reports, DOI and repository links.

Distinguish verified evidence from estimated influence. Citations alone
do not establish societal impact.

### 5.11 Collaboration and communication

Support independent researchers, supervisors, scholars, students,
co-authors, reviewers and institutions. Features include project roles,
supervision, contribution tracking, tasks and milestones, shared
literature, threaded comments, annotations, review cycles, project
discussion, meeting coordination, searchable history and notifications.

Private conversations must not automatically enter shared project
memory.

### 5.12 Networking and community

Researcher-configured expertise discovery, collaboration preferences,
visibility, communities, groups, forums, mentoring, events and expert
exchange. Recommendations require appropriate researcher controls.
Verified credentials must be distinguished from inferred expertise.

### 5.13 Proactive intelligence and dashboards

Researchers configure monitored topics, triggers, frequency, autonomy,
notifications, approvals and quiet hours. The system may identify
trends, gaps, deadlines, citations, publications, experiments and
collaboration opportunities.

Dashboards are customizable and may show progress, milestones, evidence
quality, experiments, publications, collaboration, agent/resource
analytics, citations and impact. Role-based analytics must not expose
unauthorized research content.

------------------------------------------------------------------------

## 6. Research Memory and Knowledge Graph

### 6.1 Memory scopes

Maintain four logically separated memory scopes: 1. Personal: expertise,
academic history, preferences and individual research context. 2.
Project: objectives, questions, evidence, decisions, findings and
progress. 3. Shared: explicitly shared knowledge for collaborators. 4.
Institutional: institution-approved knowledge, templates and policies.

### 6.2 Memory lifecycle

Memory evolves continuously, with: - Provenance and timestamps. -
Fact/inference/hypothesis separation. - Visibility and ownership
metadata. - Inspection, correction, export and deletion. - Version
history and change attribution. - Personal/shared/institutional
separation. - Cross-project reuse only where permissions allow. -
Protection against confidential information leaking between users or
projects.

### 6.3 Knowledge graph

Use a hybrid architecture combining: - Typed graph relationships. -
Semantic/vector retrieval. - Structured metadata. - Configurable schemas
and discipline ontologies.

Initial graph implementation is PostgreSQL-backed. A dedicated graph
database may be evaluated only when workload and query requirements
justify it.

### 6.4 Graph updates

Automatically detect candidate entities and relationships. Review
uncertain or conflicting links. Preserve provenance, timestamps,
versions and duplicate detection.

### 6.5 Conflict resolution

Reconcile conflicting information by considering source credibility,
recency, methodology, evidence strength and provenance. Preserve
disagreements and uncertainty. Escalate inconclusive conflicts to the
researcher.

### 6.6 Knowledge lifecycle

Detect corrected, retracted, outdated and superseded research. Preserve
historical records and flag affected projects, claims, citations and
conclusions.

### 6.7 Continuity and portability

Research intelligence must remain portable across supported models,
providers, devices and deployments. Provide researcher-configured
import/export and synchronization with provenance preserved.

------------------------------------------------------------------------

## 7. Multi-Agent Research Engine

### 7.1 Orchestration

A Chief Research Orchestrator coordinates task-bounded specialist
agents. Agents may execute sequentially, in parallel or conditionally,
with checkpoints, approvals, delegation, reassignment, retries, pause,
resume and cancellation.

### 7.2 Specialist agents

Initial logical roles: - Discovery Agent. - Literature Agent. - Gap
Analysis Agent. - Methodology Agent. - Data Science and Experiment
Agent. - Academic Writing Agent. - Validation Agent. - Memory Agent. -
Collaboration Agent.

Roles are logical capabilities, not a requirement for separate deployed
services or separate model instances.

### 7.3 Agent governance

Researchers configure agent roles, activation, tools, data and
repository access, memory access, autonomy, approval requirements,
delegation, model/provider, budgets, timeouts and failure policy. The
orchestrator enforces these settings.

An agent cannot inherit or expand permissions merely through delegation.
Every operation is checked server-side.

### 7.4 Quality authority

Combine automated validation, independent specialist-agent review and
researcher final authority. Scores are decision signals, not proof.
Expose disagreements, limitations and uncertainty.

### 7.5 Model selection

Researchers configure models, providers, evaluation criteria, routing
and cost limits per project or agent. Support comparisons and per-agent
assignment. Never silently fail over to an unapproved provider.

### 7.6 Failure recovery

Use resilient supervised recovery: safe retries, idempotent actions
where possible, approved providers only, preserved workflow state,
failure isolation and escalation of uncertain failures. Incomplete work
must never be reported as successful.

------------------------------------------------------------------------

## 8. Backend and MCP Architecture

### 8.1 Architecture style

Use a modular monolith with independent background workers and
well-defined MCP and REST API boundaries. Avoid premature microservices
while preserving future extraction paths.

### 8.2 Three primary view tools

-   `discover_research_opportunities`
-   `investigate_research_topic`
-   `continue_research_project`

Each view should receive the data needed for its initial experience
without unnecessary duplicate tools or avoidable lazy-loading calls.

### 8.3 Supporting action tools

Proposed action capabilities include: - `create_research_project` -
`save_research_artifact` - `approve_research_action` -
`execute_research_workflow` - `update_research_memory` -
`manage_research_collaboration`

The exact tool inventory and schemas must be validated against the Apps
SDK/MCP implementation and actual UX. Do not create redundant tools for
UI-only state.

### 8.4 API organization

Proposed REST API namespace:

``` text
/api/v1
  /researchers
  /projects
  /opportunities
  /investigations
  /evidence
  /artifacts
  /workflows
  /agents
  /memory
  /collaboration
  /approvals
  /integrations
  /audit
```

MCP exposes focused capabilities. REST APIs support other interfaces and
integrations.

### 8.5 Shared data contracts

Initial domain objects: - Researcher. - AcademicIdentity. - Project. -
Opportunity. - Evidence. - ArtifactReference. - Workflow. -
AgentExecution. - MemoryRecord. - CollaborationMembership. - Approval. -
Integration. - AuditEvent.

Use stable identifiers, versioned JSON schemas, explicit timestamps,
provenance, visibility, ownership and consistent error/status
structures.

### 8.6 Authorization

Every operation must enforce authenticated researcher, tenant, project,
resource, role and action permissions server-side. Never trust UI state
or model-generated claims as authorization.

### 8.7 Idempotency and audit

Consequential write operations should support idempotency keys or
equivalent duplicate-action protection. Audit events should record
actor, action, target, authorization context, timestamp and outcome
without unnecessarily logging sensitive research content.

------------------------------------------------------------------------

## 9. Storage and Data Architecture

### 9.1 Initial stack

  Layer                  Recommended initial technology
  ---------------------- --------------------------------------------
  Structured records     PostgreSQL
  Semantic retrieval     pgvector
  Knowledge graph        PostgreSQL-backed graph abstraction
  Primary artifacts      Researcher-controlled external storage
  API/backend            Python and FastAPI
  Interactive UI         React
  Interface protocol     Apps SDK and MCP
  Background execution   Independent workers and a queue
  Deployment             Container-compatible hybrid infrastructure

These are approved architecture defaults, not proof that a particular
provider or product has been selected or deployed.

### 9.2 Data ownership

Primary artifacts remain in researcher-controlled repositories and
storage. Examples include GitHub for code, notebooks and configuration;
institutional repositories; researcher-owned cloud storage; and external
dataset repositories.

SIDDHADHATRI stores metadata, memory, decisions, provenance and artifact
references/indexes. It must not silently duplicate all primary
artifacts.

### 9.3 Storage and deletion

Provide per-project retention, archival, export and deletion.
Distinguish platform data deletion from deletion of externally stored
artifacts. External deletion requires separate authorization and must
respect repository ownership and permissions.

### 9.4 Backup and disaster recovery

Hybrid backup model: - Automatic platform backups for metadata,
configuration and supported memory. - Researcher/institution-controlled
backups for external artifacts. - Configurable schedules, retention,
encryption and versioned snapshots. - Selective restore, integrity
checks, recovery testing and audit.

External artifact backups remain governed by their repositories unless a
separately authorized backup integration is configured.

------------------------------------------------------------------------

## 10. Deployment, Identity and Security

### 10.1 Deployment topology

Hybrid deployment: - ChatGPT App and managed cloud orchestration for the
initial release. - Optional researcher/institution-controlled storage,
inference and services. - Future web, mobile, institutional and
self-hosted interfaces. - Platform-independent core engine.

### 10.2 Authentication

Support, where technically available: - ChatGPT identity and
authorization. - Google and Microsoft OAuth/OIDC. - Institutional SSO. -
Independent researcher accounts.

Academic identity is distinct from login identity. Actual provider
support, scopes and approval requirements must be verified during
implementation.

### 10.3 Security controls

-   Encryption in transit and at rest.
-   Tenant and project isolation.
-   Role- and resource-based authorization.
-   Server-side secret management.
-   Scoped and revocable integration credentials.
-   Session and token revocation.
-   Agent permission boundaries.
-   Explicit sharing and export controls.
-   Audit logging.
-   Secure extension installation and revocation.
-   No sensitive research content in ordinary diagnostics.

### 10.4 AI processing and confidentiality

Researchers choose approved cloud or local models. Sensitive projects
may restrict processing to approved infrastructure. No unpublished or
confidential research may be sent to an unapproved provider. Provider,
model, project, permissions and consequential processing decisions
should be traceable. No silent provider fallback is permitted.

### 10.5 Privacy and consent

Consent is granular and purpose-specific for academic identity, document
processing, AI providers, integrations, sharing, memory, networking,
retention and notifications. Consent must be traceable and revocable,
subject to applicable legal and institutional obligations.

### 10.6 Compliance

Provide configurable checks for applicable jurisdictions and
institutional policies, including the GDPR and India's Digital Personal
Data Protection framework, data residency, cross-border transfer,
retention, deletion, research ethics, consent, AI transparency and
licensing/IP. Automated checks are not legal verification;
jurisdiction-specific obligations require appropriate review.

------------------------------------------------------------------------

## 11. Integrations and Extension Ecosystem

### 11.1 Initial integration bundle

Target modular adapters: - ORCID, Google Scholar and Vidwan, subject to
actual access and supported interfaces. - OpenAlex, Crossref, Semantic
Scholar and Unpaywall. - MCP. - Agent-Reach. - PaperOrchestra. -
Sadhguru-Inference. - GitHub and external artifact storage.

All integrations are optional and replaceable. Their inclusion is a
target, not a claim that access or integration is already implemented.

### 11.2 Extension categories

-   Scholarly connectors.
-   Specialist agents and tools.
-   Methodologies and evaluation tools.
-   Writing and publishing templates.
-   Reference-management integrations.
-   Model providers.
-   Institutional services.

### 11.3 Trust framework

Trust levels: 1. Unverified. 2. Community-reviewed. 3.
Security-reviewed. 4. Institution-approved.

Support declared permissions, sandboxing where available,
dependency/vulnerability checks, signing/integrity, approval, runtime
monitoring, revocation and rollback. Unverified extensions must not
receive unrestricted access.

### 11.4 Distribution and lifecycle

Hybrid distribution: - Official public marketplace. - Private developer
repositories. - Institution registries. - Independent distribution.

Support versioning, stable/preview/beta channels, signing, approval,
update notifications, rollback, deprecation and deployment portability.

### 11.5 Developer experience

Provide SDKs, REST/MCP APIs, agent and workflow templates, connector
scaffolding, Python/TypeScript support where feasible, local testing,
debugging traces, documentation, examples, compatibility tests,
packaging and deployment guidance.

------------------------------------------------------------------------

## 12. Operations, Performance and Reliability

### 12.1 Scalability

Configurable cloud, local, institutional or hybrid infrastructure;
horizontal and vertical scaling; workload distribution; concurrency and
queues; rate limits and quotas; database/cache/storage scaling;
scheduling; monitoring; capacity planning; high availability and fault
tolerance.

### 12.2 Availability and recovery

Configure availability targets, redundancy, failover, RTO/RPO, graceful
degradation, supported offline access, incident monitoring and recovery
tests. Preserve workflow state and clearly report incomplete work.

### 12.3 Observability

Role-based views: - Researcher: project progress, evidence, agent status
and approvals. - Developer: execution traces, API errors and
performance. - Administrator: infrastructure, security, service health
and audit. - Institution administrator: permitted usage, governance and
deployment health.

Avoid sensitive research content in logs.

### 12.4 Maintenance and compatibility

Deployment-configured stable/LTS/preview channels,
automatic/scheduled/manual updates, maintenance windows, dependency
compatibility, migration controls, extension compatibility, backups and
rollback.

### 12.5 Resource management

Researchers configure CPU/GPU/memory/storage, token and API budgets,
timeouts, concurrency, local/cloud preferences, agent budgets,
priorities, scheduling, monitoring, alerts and quotas. Institutional
constraints take precedence where applicable.

------------------------------------------------------------------------

## 13. Collaboration, Visibility and Governance

### 13.1 Roles

Provide configurable roles such as Viewer, Contributor, Reviewer and
Editor, with project-owner control and revocation. Support supervisors,
co-authors, students, reviewers and institutional groups.

### 13.2 Visibility

Fully configurable project and resource access: - Private. - Public. -
Institution-only. - Invitation-only. - Custom groups. - Per-resource
permissions. - Exceptions and time-limited access. - Revocation and
access audit.

### 13.3 Communication

Integrate project discussion, document comments, reviewer/co-author
feedback, decisions, tasks, mentions, supervision, review and approval
conversations, notifications and searchable history. Private
communications do not automatically become shared memory.

### 13.4 Migration

Support universal workspace migration across supported deployments and
platforms. Include preview, field mapping, compatibility checks,
duplicate detection, validation, approval, incremental migration,
rollback and preservation of provenance and permissions.

------------------------------------------------------------------------

## 14. Research Output and Interoperability

### 14.1 Output formats

Configurable outputs: - Documents: DOCX, PDF, LaTeX, Markdown and
HTML. - Data: CSV, XLSX and JSON. - Code and notebooks, configuration
and reproducibility packages. - Presentations: PPTX. - Diagrams, posters
and academic structures. - Reusable templates and citation styles.

Generate standards-neutral academic content first, then apply the
requested citation and publication style.

### 14.2 Knowledge interoperability

Researcher-configured standards and connectors, including DOI, ORCID,
Crossref, OpenAlex, BibTeX, RIS, JSON-LD, CSV, APIs and MCP. Support
field mappings, synchronization direction/frequency, conflict rules and
approval for consequential external changes.

### 14.3 Research intelligence versioning

Comprehensive versioning for profiles, academic identity, memory,
questions, objectives, hypotheses, evidence, methods, workflows, agent
configurations, datasets, experiments, results, manuscripts, citations,
deliverables, permissions and governance.

Support comparison, provenance, rollback and attribution. Versioning
must coexist with retention and deletion requirements; deleted
confidential content must not persist indefinitely in recoverable
histories or backups beyond applicable policy.

------------------------------------------------------------------------

## 15. Researcher Controls and Configurability

The following are configurable at researcher, project, institution or
deployment level as appropriate: - Project types and methodology. -
Workflow stages and templates. - Ethics and integrity requirements. -
Scholarly source coverage and quality criteria. - Preprint inclusion. -
Evaluation metrics, weights, thresholds and rubrics. - Agent roles,
tools, autonomy and approvals. - Model/provider selection and budgets. -
Compute and resource limits. - Dataset and experiment settings. - Output
formats and publication targets. - Accessibility and language
preferences. - Security, privacy, retention and consent. - Notifications
and proactive monitoring. - Community and networking visibility. -
Dashboards and analytics. - Knowledge graph schemas and ontology. -
Knowledge interoperability and synchronization. - Archiving and project
completion. - Deployment and maintenance settings.

Where institutional, legal or third-party rights impose mandatory
restrictions, researcher configuration cannot override them.

------------------------------------------------------------------------

## 16. Open Source and Licensing

The core project is fully open source under **Apache License 2.0**. Core
research intelligence, orchestration and documented interfaces should
not require a mandatory subscription.

External hosting, model inference, storage, data services and other
infrastructure may incur third-party costs. Document those dependencies
transparently.

Extensions may be independently licensed, but their licenses and
compatibility must be declared. Verify license compatibility and
attribution requirements before bundling or redistributing third-party
components.

------------------------------------------------------------------------

## 17. Success Metrics and Evaluation

Metrics are researcher-configured per project, with baselines, targets
and evaluation cadence.

Candidate measures: - Research opportunity relevance. - Evidence quality
and source coverage. - Citation accuracy and traceability. -
Research-gap usefulness. - Methodology quality. - Reproducibility and
experiment completeness. - Agent reliability and task completion. -
Researcher time/productivity outcomes. - Collaboration progress. -
Research impact and dissemination evidence. - Resource consumption and
cost.

Compare AI assessments with researcher assessments where useful. Metrics
and scores are decision signals, not proof of novelty, quality,
correctness or impact.

------------------------------------------------------------------------

## 18. Initial Technical Architecture

### 18.1 Logical modules

1.  ChatGPT App and interactive views.
2.  MCP server and tool registry.
3.  API/application layer.
4.  Identity and authorization.
5.  Research orchestrator and workflow engine.
6.  Specialist agent runtime.
7.  Scholarly source and integration adapters.
8.  Evidence and citation services.
9.  Research memory and personalization.
10. Knowledge graph and semantic retrieval.
11. Project, dataset, experiment and manuscript services.
12. Collaboration and notification services.
13. External artifact adapter.
14. Audit, observability and administration.

### 18.2 Suggested repository structure

``` text
siddhadhatri/
  apps/
    chatgpt/
    web/                     # later interface
  services/
    api/
    mcp/
    workers/
  packages/
    domain/
    contracts/
    auth/
    integrations/
    agents/
    workflows/
    memory/
    knowledge_graph/
    evidence/
    artifacts/
  infrastructure/
    docker/
    deployment/
    migrations/
    monitoring/
  docs/
    architecture/
    security/
    integrations/
  tests/
    unit/
    integration/
    contract/
    security/
    evaluation/
  LICENSE
  README.md
```

This is a proposed organization and may be adjusted after repository and
framework validation.

### 18.3 Architecture constraints

-   Do not split into microservices prematurely.
-   Keep domain boundaries and contracts explicit.
-   Keep core research logic independent of ChatGPT-specific UI code.
-   Treat external integrations as adapters.
-   Enforce permissions in backend services.
-   Keep UI state separate from persistent research state.
-   Preserve workflow state and provenance.
-   Make model/provider choice replaceable.
-   Avoid storing primary artifacts unnecessarily.
-   Do not expose secrets to client-side views or model prompts.

------------------------------------------------------------------------

## 19. Unresolved Assumptions and Decisions for Implementation

The following items are intentionally not represented as finalized
implementation choices.

  -----------------------------------------------------------------------
  ID                      Unresolved item         Required validation
  ----------------------- ----------------------- -----------------------
  U-01                    Hosting provider and    Compare cost,
                          regions                 residency, availability
                                                  and self-hosting
                                                  requirements

  U-02                    ChatGPT Apps SDK        Verify current
                          capability details      authentication, UI,