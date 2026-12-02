import { Skybridge } from "skybridge/server";
import { z } from "zod";
import { searchOpenAlex } from "./integrations/openalex.js";

const notConfigured = (capability: string) => ({
  structuredContent: {
    status: "not_configured" as const,
    capability,
    items: [],
  },
  content: [{
    type: "text" as const,
    text: `${capability} is defined in the SIDDHADHATRI architecture but its data provider has not been configured. No research results have been fabricated.`,
  }],
});

export const app = new Skybridge({
  name: "siddhadhatri",
  version: "0.1.0",
  handler: (server) =>
    server
      .registerTool(
        {
          name: "discover_research_opportunities",
          description: "Discover and rank research opportunities using the authenticated researcher's verified profile and approved scholarly sources. Returns an explicit setup state until those services are configured.",
          inputSchema: {
            focus: z.string().optional().describe("Optional focus area; omit to use the researcher's approved profile."),
          },
          annotations: { readOnlyHint: true, openWorldHint: true, destructiveHint: false },
          view: { component: "discover-research-opportunities", description: "Research opportunity discovery" },
        },
        async ({ focus }) => ({
          ...notConfigured("Research opportunity discovery"),
          structuredContent: {
            status: "not_configured" as const,
            capability: "opportunity_discovery",
            focus: focus ?? null,
            opportunities: [],
          },
        }),
      )
      .registerTool(
        {
          name: "investigate_research_topic",
          description: "Investigate a research topic using approved open-access scholarly sources. Clearly reports when scholarly connectors are not configured.",
          inputSchema: {
            topic: z.string().min(3).max(500).describe("Research topic or question to investigate."),
          },
          annotations: { readOnlyHint: true, openWorldHint: true, destructiveHint: false },
          view: { component: "investigate-research-topic", description: "Research topic investigation" },
        },
        async ({ topic }) => {
          try {
            const sources = await searchOpenAlex(topic, { maxResults: 10 });
            return {
              structuredContent: {
                status: "evidence_retrieved" as const,
                topic,
                provider: "OpenAlex",
                sources,
                synthesis: null,
                note: "These are discovery records, not a completed literature review. Open-access full-text links are supplied only when OpenAlex marks a work open access.",
              },
              content: [{
                type: "text" as const,
                text: `Retrieved ${sources.length} scholarly metadata records for "${topic}" from OpenAlex. Full-text access is labelled separately; no literature synthesis has been generated.`,
              }],
            };
          } catch {
            return {
              structuredContent: {
                status: "provider_unavailable" as const,
                topic,
                sources: [],
                synthesis: null,
              },
              content: [{
                type: "text" as const,
                text: "OpenAlex could not be reached. Try again later; no research results were fabricated.",
              }],
              isError: true,
            };
          }
        },
      )
      .registerTool(
        {
          name: "continue_research_project",
          description: "Retrieve authorized project context and recommend next steps. Project storage and identity authorization must be configured before project data can be returned.",
          inputSchema: {
            projectId: z.string().uuid().optional().describe("Optional project identifier."),
          },
          annotations: { readOnlyHint: true, openWorldHint: false, destructiveHint: false },
          view: { component: "continue-research-project", description: "Research project continuity" },
        },
        async ({ projectId }) => ({
          ...notConfigured("Research project memory"),
          structuredContent: {
            status: "not_configured" as const,
            projectId: projectId ?? null,
            projects: [],
            nextActions: [],
          },
        }),
      ),
});

export type AppType = typeof app;
