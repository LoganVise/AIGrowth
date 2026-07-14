import { createFileRoute, useSearch } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { useEffect, useState } from "react";
import { execSync } from "child_process";

// Server fn to get scan status + results
const getScanData = createServerFn({ method: "GET" })
  .validator((d: string) => d)
  .handler(async (ctx) => {
    const businessId = ctx.data;
    const scanResult = JSON.parse(
      execSync(`team-db "SELECT * FROM scans WHERE business_id=${businessId} ORDER BY id DESC LIMIT 1"`).toString()
    );
    const bizResult = JSON.parse(
      execSync(`team-db "SELECT business_name, website_url FROM businesses WHERE id=${businessId}"`).toString()
    );
    const resultsResult = JSON.parse(
      execSync(`team-db "SELECT * FROM scan_results WHERE business_id=${businessId} ORDER BY id DESC LIMIT 1"`).toString()
    );
    return {
      scan: scanResult[0] || null,
      business: bizResult[0] || null,
      scanResult: resultsResult[0] || null,
    };
  });

export const Route = createFileRoute("/scan")({
  component: ScanPage,
});

const AGENTS = [
  { key: "seo_status", name: "SEO Agent", desc: "Analyzing keywords & rankings" },
  { key: "reputation_status", name: "Reputation Agent", desc: "Checking reviews & ratings" },
  { key: "content_status", name: "Content Agent", desc: "Reviewing content strategy" },
  { key: "website_status", name: "Website Agent", desc: "Auditing site performance" },
  { key: "competitor_status", name: "Competitor Agent", desc: "Scanning competitor landscape" },
  { key: "ads_status", name: "Ads Agent", desc: "Analyzing ad campaigns" },
  { key: "analytics_status", name: "Analytics Agent", desc: "Compiling data insights" },
];

function ScanPage() {
  const search = useSearch({ from: Route.id }) as { id?: string };
  const businessId = search.id;
  const [scanStatus, setScanStatus] = useState<string>("scanning");
  const [agentStatuses, setAgentStatuses] = useState<Record<string, string>>({});
  const [scanResult, setScanResult] = useState<Record<string, unknown> | null>(null);
  const [categories, setCategories] = useState<Array<{ name: string; score: number; maxScore: number; findings: string[]; tasks: string[] }>>([]);
  const [tasks, setTasks] = useState<string[]>([]);

  // Poll scan status
  useEffect(() => {
    if (!businessId) return;
    const interval = setInterval(async () => {
      try {
        const data = await getScanData({ data: businessId });
        if (data.scan) {
          setAgentStatuses({
            seo_status: data.scan.seo_status || "pending",
            reputation_status: data.scan.reputation_status || "pending",
            content_status: data.scan.content_status || "pending",
            website_status: data.scan.website_status || "pending",
            competitor_status: data.scan.competitor_status || "pending",
            ads_status: data.scan.ads_status || "pending",
            analytics_status: data.scan.analytics_status || "pending",
          });
          setScanStatus(data.scan.status || "pending");
        }
        if (data.scanResult) {
          setScanResult(data.scanResult);
          try {
            const parsed = JSON.parse(String(data.scanResult.details || "{}"));
            if (parsed.categories) setCategories(parsed.categories);
          } catch {}
          try {
            const parsedTasks = JSON.parse(String(data.scanResult.tasks || "[]"));
            if (Array.isArray(parsedTasks)) setTasks(parsedTasks);
          } catch {}
        }
      } catch {}
    }, 2000);
    return () => clearInterval(interval);
  }, [businessId]);

  const completedCount = Object.values(agentStatuses).filter((s) => s === "complete").length;
  const totalAgents = AGENTS.length;
  const isComplete = scanStatus === "complete";
  const progress = isComplete ? 100 : Math.round((completedCount / totalAgents) * 100);

  if (!businessId) {
    return (
      <div className="min-h-dvh flex items-center justify-center bg-mc-dark">
        <div className="text-center">
          <p className="text-mc-text-dim text-lg">No scan in progress.</p>
          <a href="/" className="mt-4 inline-block text-mc-accent hover:underline">Go back home</a>
        </div>
      </div>
    );
  }

  const getStatusColor = (s: string) => {
    switch (s) {
      case "complete": return "bg-mc-green";
      case "scanning": return "bg-mc-accent animate-pulse-glow";
      case "pending": return "bg-mc-border";
      default: return "bg-mc-border";
    }
  };

  const growthScore = scanResult ? (scanResult.score as number) || 0 : 0;

  return (
    <div className="relative min-h-dvh overflow-x-hidden">
      <div className="fixed inset-0 grid-bg pointer-events-none z-0" />
      <div className="fixed inset-0 scan-line pointer-events-none z-0" />

      <nav className="relative z-10 border-b border-mc-border/50 backdrop-blur-xl bg-mc-dark/80">
        <div className="mx-auto flex max-w-3xl items-center justify-between px-6 py-4">
          <a href="/" className="flex items-center gap-2.5 group">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-mc-accent/10 border border-mc-accent/30">
              <svg className="h-4 w-4 text-mc-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <span className="text-base font-bold tracking-tight text-mc-text-bright">
              Mission<span className="text-mc-accent">Crew</span>
            </span>
          </a>
          <span className="text-xs text-mc-text-dim">Business Scan</span>
        </div>
      </nav>

      <div className="relative z-10 mx-auto max-w-2xl px-6 py-12">
        {/* Status header */}
        <div className="text-center mb-10">
          <div className="mx-auto mb-4 relative flex h-24 w-24 items-center justify-center">
            <svg className="absolute inset-0 h-24 w-24 -rotate-90" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" className="text-mc-border/30" strokeWidth="8" />
              <circle
                cx="50" cy="50" r="42" fill="none" stroke="currentColor"
                className={`${isComplete ? "text-mc-green" : "text-mc-accent"}`}
                strokeWidth="8"
                strokeDasharray={`${2 * Math.PI * 42}`}
                strokeDashoffset={`${2 * Math.PI * 42 * (1 - progress / 100)}`}
                strokeLinecap="round"
                style={{ transition: "stroke-dashoffset 0.5s ease" }}
              />
            </svg>
            <span className={`text-3xl font-bold ${isComplete ? "text-mc-green" : "text-mc-accent"}`}>
              {isComplete ? (
                <svg className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              ) : `${progress}%`}
            </span>
          </div>

          <h1 className="text-2xl font-bold text-mc-text-bright">
            {isComplete ? `SEO Score: ${growthScore}/100` : "Scanning Your Business"}
          </h1>
          <p className="text-sm text-mc-text-dim mt-1">
            {isComplete
              ? tasks.length > 0
                ? `Found ${tasks.length} improvements to boost your online presence.`
                : "Your AI crew has finished the initial analysis."
              : `Our AI agents are analyzing your digital presence. ${completedCount} of ${totalAgents} agents complete.`}
          </p>
        </div>

        {/* Agent Status List */}
        <div className="space-y-3">
          {AGENTS.map((agent) => {
            const statusVal = agentStatuses[agent.key] || "pending";
            return (
              <div
                key={agent.key}
                className={`flex items-center justify-between rounded-xl border p-4 transition-all ${
                  statusVal === "complete"
                    ? "border-mc-green/20 bg-mc-green/5"
                    : statusVal === "scanning"
                    ? "border-mc-accent/20 bg-mc-accent/5"
                    : "border-mc-border/30 bg-mc-card/30"
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className={`h-3 w-3 rounded-full ${getStatusColor(statusVal)}`} />
                  <div>
                    <div className="text-sm font-semibold text-mc-text-bright">{agent.name}</div>
                    <div className="text-xs text-mc-text-dim">{agent.desc}</div>
                  </div>
                </div>
                <div>
                  {statusVal === "complete" ? (
                    <span className="flex items-center gap-1 text-xs text-mc-green font-medium">
                      <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                      Complete
                    </span>
                  ) : statusVal === "scanning" ? (
                    <span className="flex items-center gap-1.5 text-xs text-mc-accent font-medium">
                      <svg className="h-3.5 w-3.5 animate-spin" viewBox="0 0 24 24" fill="none">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Scanning...
                    </span>
                  ) : (
                    <span className="text-xs text-mc-text-dim/60">Pending</span>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Category Scores (shown when complete) */}
        {isComplete && categories.length > 0 && (
          <div className="mt-8">
            <h3 className="text-sm font-bold text-mc-text-bright uppercase tracking-wider mb-4">Detailed Analysis</h3>
            <div className="space-y-2.5">
              {categories.map((cat) => (
                <div key={cat.name} className="rounded-lg border border-mc-border/30 bg-mc-card/30 p-3.5">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm font-semibold text-mc-text">{cat.name}</span>
                    <span className={`text-xs font-bold ${
                      cat.score >= 80 ? "text-mc-green" : cat.score >= 50 ? "text-mc-amber" : "text-mc-red"
                    }`}>
                      {cat.score}/{cat.maxScore}
                    </span>
                  </div>
                  <div className="h-1.5 rounded-full bg-mc-border/50 overflow-hidden mb-2">
                    <div className={`h-full rounded-full ${
                      cat.score >= 80 ? "bg-mc-green" : cat.score >= 50 ? "bg-mc-amber" : "bg-mc-red"
                    }`} style={{ width: `${(cat.score / cat.maxScore) * 100}%` }} />
                  </div>
                  {cat.findings.filter(Boolean).slice(0, 2).map((f, i) => (
                    <p key={i} className="text-[11px] text-mc-text-dim">{f}</p>
                  ))}
                  {cat.tasks.length > 0 && (
                    <div className="mt-1.5 space-y-0.5">
                      {cat.tasks.slice(0, 2).map((t, i) => (
                        <p key={i} className="text-[11px] text-mc-accent flex items-center gap-1">
                          <svg className="h-2.5 w-2.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                          </svg>
                          {t}
                        </p>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Action */}
        <div className="mt-8 text-center">
          {isComplete ? (
            <a href="/dashboard" className="inline-flex items-center gap-2 rounded-xl bg-mc-accent px-8 py-3 text-sm font-bold text-mc-darker hover:bg-mc-accent/90 transition-all glow">
              View Your Dashboard
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
          ) : (
            <p className="text-xs text-mc-text-dim">Agents are working. This page updates automatically.</p>
          )}
        </div>
      </div>
    </div>
  );
}