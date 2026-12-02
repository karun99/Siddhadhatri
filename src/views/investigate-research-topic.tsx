import "../index.css";
import { useToolInfo } from "../helpers.js";

export default function InvestigateResearchTopic() {
  const { output, isPending } = useToolInfo<"investigate_research_topic">();
  if (isPending) return <main className="panel"><p>Preparing topic investigation…</p></main>;
  const data = output as { status?: string; topic?: string; sources?: Array<{ title: string; url: string }> } | undefined;
  return (
    <main className="panel">
      <p className="eyebrow">SIDDHADHATRI / INVESTIGATE</p>
      <h1>Investigate a research topic</h1>
      <p className="muted">Review open-access evidence, source quality, disagreements and research gaps.</p>
      <h2>{data?.topic ?? "Your research question"}</h2>
      {data?.status === "not_configured" && <div className="notice" role="status"><strong>Scholarly connectors are not configured.</strong><p>Connect approved scholarly sources to begin evidence discovery. No citations or findings are fabricated.</p></div>}
      {(data?.sources ?? []).map((source) => <p key={source.url}><a href={source.url}>{source.title}</a></p>)}
    </main>
  );
}
