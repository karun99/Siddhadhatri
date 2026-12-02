export interface ScholarlyEvidence {
  id: string;
  title: string;
  year: number | null;
  doi: string | null;
  url: string;
  source: string | null;
  authors: string[];
  isOpenAccess: boolean;
  openAccessUrl: string | null;
  provider: "OpenAlex";
}

interface OpenAlexWork {
  id?: string;
  title?: string | null;
  publication_year?: number | null;
  doi?: string | null;
  type?: string | null;
  authorships?: Array<{ author?: { display_name?: string | null } | null }>;
  primary_location?: { source?: { display_name?: string | null } | null } | null;
  open_access?: { is_oa?: boolean | null } | null;
  best_oa_location?: { landing_page_url?: string | null; pdf_url?: string | null } | null;
}

interface OpenAlexResponse {
  results?: OpenAlexWork[];
}

export interface OpenAlexSearchOptions {
  fetcher?: typeof fetch;
  maxResults?: number;
  email?: string;
}

/** Searches OpenAlex metadata. Only exposes an OA URL when OpenAlex marks the work open access. */
export async function searchOpenAlex(
  query: string,
  options: OpenAlexSearchOptions = {},
): Promise<ScholarlyEvidence[]> {
  const normalizedQuery = query.trim();
  if (!normalizedQuery) throw new Error("query is required");

  const maxResults = Math.min(25, Math.max(1, Math.floor(options.maxResults ?? 10)));
  const url = new URL("https://api.openalex.org/works");
  url.searchParams.set("search", normalizedQuery);
  url.searchParams.set("per-page", String(maxResults));
  const email = options.email ?? process.env.OPENALEX_EMAIL;
  if (email) url.searchParams.set("mailto", email);

  const fetcher = options.fetcher ?? fetch;
  const response = await fetcher(url, {
    headers: { accept: "application/json", "user-agent": "SIDDHADHATRI/0.1 (scholarly metadata discovery)" },
    signal: AbortSignal.timeout(15_000),
  });
  if (!response.ok) throw new Error(`OpenAlex request failed: ${response.status}`);

  const payload = (await response.json()) as OpenAlexResponse;
  return (payload.results ?? [])
    .filter((work): work is OpenAlexWork & { id: string; title: string } => Boolean(work.id && work.title?.trim()))
    .map((work) => {
      const isOpenAccess = work.open_access?.is_oa === true;
      const oaLocation = isOpenAccess ? work.best_oa_location : null;
      return {
        id: work.id,
        title: work.title,
        year: typeof work.publication_year === "number" ? work.publication_year : null,
        doi: work.doi ?? null,
        url: work.doi ?? work.id,
        source: work.primary_location?.source?.display_name ?? null,
        authors: (work.authorships ?? [])
          .map((authorship) => authorship.author?.display_name)
          .filter((name): name is string => Boolean(name)),
        isOpenAccess,
        openAccessUrl: oaLocation?.pdf_url ?? oaLocation?.landing_page_url ?? null,
        provider: "OpenAlex" as const,
      };
    });
}
