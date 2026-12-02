import { describe, expect, it } from "vitest";
import { canAccessMemory, rankOpportunities, type Opportunity, type ResearcherContext } from "./research.js";

const researcher: ResearcherContext = {
  researcherId: "researcher-1",
  expertise: ["machine learning", "education", "explainable ai"],
  interests: ["generative ai", "student engagement"],
};

const opportunities: Opportunity[] = [
  { id: "a", title: "Explainable AI for Student Engagement", domain: "Education", summary: "Explain engagement predictions.", evidenceCount: 8, feasibility: 4, novelty: 4, keywords: ["explainable ai", "student engagement"] },
  { id: "b", title: "Marine Biology Survey", domain: "Biology", summary: "A field survey.", evidenceCount: 3, feasibility: 3, novelty: 3, keywords: ["marine biology"] },
];

describe("rankOpportunities", () => {
  it("ranks opportunities by overlap with researcher expertise and interests", () => {
    const ranked = rankOpportunities(opportunities, researcher);
    expect(ranked[0]?.id).toBe("a");
    expect(ranked[0]?.relevanceScore).toBeGreaterThan(ranked[1]?.relevanceScore ?? 0);
  });

  it("returns a new list and does not mutate the supplied opportunities", () => {
    const original = [...opportunities];
    rankOpportunities(opportunities, researcher);
    expect(opportunities).toEqual(original);
  });

  it("returns an empty list when no opportunities are supplied", () => {
    expect(rankOpportunities([], researcher)).toEqual([]);
  });
});

describe("canAccessMemory", () => {
  it("allows the owner to access personal memory", () => {
    expect(canAccessMemory({ ownerId: "researcher-1", scope: "personal" }, "researcher-1")).toBe(true);
  });

  it("does not expose another researcher's personal memory", () => {
    expect(canAccessMemory({ ownerId: "researcher-2", scope: "personal" }, "researcher-1")).toBe(false);
  });

  it("requires explicit project membership for project memory", () => {
    expect(canAccessMemory({ ownerId: "researcher-2", scope: "project", projectMembers: ["researcher-1"] }, "researcher-1")).toBe(true);
    expect(canAccessMemory({ ownerId: "researcher-2", scope: "project", projectMembers: [] }, "researcher-1")).toBe(false);
  });
});
