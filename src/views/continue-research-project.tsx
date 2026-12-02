import "../index.css";
import { useToolInfo } from "../helpers.js";

export default function ContinueResearchProject() {
  const { output, isPending } = useToolInfo<"continue_research_project">();
  if (isPending) return <main className="panel"><p>Loading authorized project context…</p></main>;
  const data = output as { status?: string; projectId?: string | null; projects?: Array<{ id: string; name: string }> } | undefined;
  return (
    <main className="panel">
      <p className="eyebrow">SIDDHADHATRI / CONTINUE</p>
      <h1>Continue your research</h1>
      <p className="muted">Resume from approved project memory, decisions, evidence and outstanding work.</p>
      {data?.status === "not_configured" && <div className="notice" role="status"><strong>Project storage and identity authorization are not configured.</strong><p>No project records are exposed until authentication, ownership and project-level permissions are active.</p></div>}
      {data?.projectId && <p className="muted">Requested project: {data.projectId}</p>}
      {(data?.projects ?? []).map((project) => <p key={project.id}>{project.name}</p>)}
    </main>
  );
}
