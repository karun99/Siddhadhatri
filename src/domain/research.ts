export type MemoryScope = "personal" | "project" | "shared" | "institutional";

export interface ResearcherContext {
  researcherId: string;
  expertise: string[];
  interests: string[];
}

export interface Opportunity {
  id: string;
  title: string;
  domain: string;
  summary: string;
  evidenceCount: number;
  feasibility: number;
  novelty: number;
  keywords: string[];
  relevanceScore?: number;
}

export interface MemoryAccessDescriptor {
  ownerId: string;
  scope: MemoryScope;
  projectMembers?: string[];
  sharedWith?: string[];
  institutionMembers?: string[];
}

function normalize(value: string): string {
  return value.trim().toLocaleLowerCase();
}

function overlapScore(opportunity: Opportunity, researcher: ResearcherContext): number {
  const profileTerms = new Set(
    [...researcher.expertise, ...researcher.interests].map(normalize).filter(Boolean),
  );
  const opportunityTerms = new Set(
    [opportunity.title, opportunity.domain, ...opportunity.keywords].map(normalize).filter(Boolean),
  );
  if (profileTerms.size === 0 || opportunityTerms.size === 0) return 0;

  let matches = 0;
  for (const term of profileTerms) {
    if ([...opportunityTerms].some((candidate) => candidate.includes(term) || term.includes(candidate))) {
      matches += 1;
    }
  }
  return matches / profileTerms.size;
}

function bounded(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}

/** Produces a transparent heuristic ranking; it is not a novelty or quality proof. */
export function rankOpportunities(
  opportunities: readonly Opportunity[],
  researcher: ResearcherContext,
): Opportunity[] {
  return opportunities
    .map((opportunity) => {
      const relevance = overlapScore(opportunity, researcher);
      const evidence = bounded(opportunity.evidenceCount, 0, 20) / 20;
      const feasibility = bounded(opportunity.feasibility, 0, 5) / 5;
      const novelty = bounded(opportunity.novelty, 0, 5) / 5;
      const relevanceScore = Math.round(
        (relevance * 0.7 + evidence * 0.15 + feasibility * 0.075 + novelty * 0.075) * 100,
      );
      return { ...opportunity, relevanceScore };
    })
    .sort((a, b) => (b.relevanceScore ?? 0) - (a.relevanceScore ?? 0));
}

/** Deny by default: personal memory is owner-only; other scopes require explicit membership. */
export function canAccessMemory(
  memory: MemoryAccessDescriptor,
  researcherId: string,
): boolean {
  if (!researcherId || !memory.ownerId) return false;
  if (memory.scope === "personal") return memory.ownerId === researcherId;
  if (memory.scope === "project") {
    return memory.ownerId === researcherId || (memory.projectMembers ?? []).includes(researcherId);
  }
  if (memory.scope === "shared") {
    return memory.ownerId === researcherId || (memory.sharedWith ?? []).includes(researcherId);
  }
  return memory.ownerId === researcherId || (memory.institutionMembers ?? []).includes(researcherId);
}
