import { describe, expect, it, vi } from "vitest";
import { searchOpenAlex } from "./openalex.js";

describe("searchOpenAlex", () => {
  it("maps scholarly works to provenance-rich evidence records", async () => {
    const fetcher = vi.fn().mockResolvedValue(new Response(JSON.stringify({
      results: [{
        id: "https://openalex.org/W123",
        title: "Explainable AI in education",
        publication_year: 2025,
        doi: "https://doi.org/10.1234/example",
        type: "article",
        authorships: [{ author: { display_name: "A. Researcher" } }],
        primary_location: { source: { display_name: "Journal of AI Education" } },
        open_access: { is_oa: true },
        best_oa_location: { landing_page_url: "https://example.org/paper", pdf_url: "https://example.org/paper.pdf" },
      }],
    }), { status: 200 }));

    const results = await searchOpenAlex("explainable AI education", { fetcher });

    expect(results).toHaveLength(1);
    expect(results[0]).toMatchObject({
      id: "https://openalex.org/W123",
      title: "Explainable AI in education",
      year: 2025,
      doi: "https://doi.org/10.1234/example",
      isOpenAccess: true,
      openAccessUrl: "https://example.org/paper.pdf",
      source: "Journal of AI Education",
    });
  });

  it("rejects an empty query before making a request", async () => {
    const fetcher = vi.fn();
    await expect(searchOpenAlex("   ", { fetcher })).rejects.toThrow("query is required");
    expect(fetcher).not.toHaveBeenCalled();
  });

  it("returns an empty result when the provider response has no works", async () => {
    const fetcher = vi.fn().mockResolvedValue(new Response(JSON.stringify({ results: [] }), { status: 200 }));
    await expect(searchOpenAlex("rare research topic", { fetcher })).resolves.toEqual([]);
  });

  it("fails clearly when OpenAlex returns an unsuccessful response", async () => {
    const fetcher = vi.fn().mockResolvedValue(new Response("unavailable", { status: 503 }));
    await expect(searchOpenAlex("research topic", { fetcher })).rejects.toThrow("OpenAlex request failed: 503");
  });
});
