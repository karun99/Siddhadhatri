import "../index.css";
import { useToolInfo } from "../helpers.js";

export default function InvestigateResearchTopic() {
  const { output, isPending } = useToolInfo<"investigate_research_topic">();
  if (isPending) return <main className="panel"><p>Preparing topic investigation…</p></main>;
  const data = output as { status?: string; topic?: string; sources?: Array<{ id: string; title: string; year: number | null; doi: string | null; url: string; source: string | null; authors: string[]; isOpenAccess: boolean; openAccessUrl: string | null }> } | undefined;
  return (
    <main className="panel">
      <p className="eyebrow">SIDDHADHATRI / INVESTIGATE</p>
      <h1>Investigate a research topic</h1>
      <p className="muted">Review open-access evidence, source quality, disagreements and research gaps.</p>
      <h2>{data?.topic ?? "Your research question"}</h2>
      {data?.status === "provider_unavailable" && <div className="notice" role="status"><strong>OpenAlex is temporarily unavailable.</strong><p>Try again later. No citations or findings were fabricated.</p></div>}
      {(data?.sources ?? []).map((source) => <article className="evidence" key={source.id}><strong>{source.title}</strong><p className="muted">{source.year ?? "Year unavailable"} · {source.source ?? "Source unavailable"} · {source.authors.slice(0, 3).join(", ") || "Authors unavailable"}</p><p><a href={source.url} target="_blank" rel="noreferrer">Publication record</a>{source.isOpenAccess && source.openAccessUrl && <> · <a href={source.openAccessUrl} target="_blank" rel="noreferrer">Open-access full text</a></>}</p><span className="muted">{source.isOpenAccess ? "Open access marked by OpenAlex" : "Open-access full text not confirmed"}</span></article>)}
    </main>
  );
}
