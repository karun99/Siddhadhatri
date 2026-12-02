import { Skybridge } from "skybridge/server";
import { z } from "zod";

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
        async ({ topic }) => ({
          ...notConfigured("Scholarly evidence discovery"),
          structuredContent: {
            status: "not_configured" as const,
            topic,
            sources: [],
            synthesis: null,
          },
        }),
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
