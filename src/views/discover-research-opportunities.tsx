import "../index.css";
import { useToolInfo } from "../helpers.js";

export default function DiscoverResearchOpportunities() {
  const { output, isPending } = useToolInfo<"discover_research_opportunities">();

  if (isPending) return <main className="panel"><p>Preparing your research briefing…</p></main>;

  const data = output as { status?: string; focus?: string | null; opportunities?: Array<{ id: string; title: string; domain: string; summary: string; relevanceScore?: number }> } | undefined;

  return (
    <main className="panel">
      <p className="eyebrow">SIDDHADHATRI / DISCOVER</p>
      <h1>Research opportunities</h1>
      <p className="muted">Research directions should be grounded in your verified academic profile and traceable evidence.</p>
      {data?.status === "not_configured" ? (
        <div className="notice" role="status">
          <strong>Research profile and scholarly sources are not connected yet.</strong>
          <p>Connect an approved researcher profile and literature sources before generating ranked opportunities. This app will not invent recommendations.</p>
        </div>
      ) : (
        <ul>{(data?.opportunities ?? []).map((item) => (
          <li key={item.id}><strong>{item.title}</strong><span>{item.domain} · {item.relevanceScore ?? 0}/100</span><p>{item.summary}</p></li>
        ))}</ul>
      )}
      {data?.focus && <p className="muted">Focus: {data.focus}</p>}
    </main>
  );
}
