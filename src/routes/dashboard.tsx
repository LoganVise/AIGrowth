import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { useEffect, useState } from "react";
import { execSync } from "child_process";

// Fetch latest scan data for dashboard
const getDashboardData = createServerFn({ method: "GET" })
  .handler(async () => {
    // Get most recent business and scan
    const bizResult = JSON.parse(
      execSync(`team-db "SELECT id, business_name, website_url, city FROM businesses ORDER BY id DESC LIMIT 1"`).toString()
    );
    if (!bizResult[0]) return { business: null, scan: null, scanResult: null };

    const businessId = bizResult[0].id;
    const scanResult = JSON.parse(
      execSync(`team-db "SELECT * FROM scans WHERE business_id=${businessId} ORDER BY id DESC LIMIT 1"`).toString()
    );
    const resultsResult = JSON.parse(
      execSync(`team-db "SELECT * FROM scan_results WHERE business_id=${businessId} ORDER BY id DESC LIMIT 1"`).toString()
    );
    return {
      business: bizResult[0],
      scan: scanResult[0] || null,
      scanResult: resultsResult[0] || null,
    };
  });

export const Route = createFileRoute("/dashboard")({
  component: Dashboard,
});

const AGENTS_DEF = [
  { name: "SEO Agent", role: "Rankings & Keywords", color: "from-mc-accent to-cyan-400", bg: "bg-mc-accent/10" },
  { name: "Reputation Agent", role: "Reviews & Ratings", color: "from-mc-green to-emerald-400", bg: "bg-mc-green/10" },
  { name: "Content Agent", role: "Blogs & Social", color: "from-mc-purple to-violet-400", bg: "bg-mc-purple/10" },
  { name: "Website Agent", role: "Speed & Conversion", color: "from-mc-teal to-cyan-300", bg: "bg-mc-teal/10" },
  { name: "Competitor Agent", role: "Market Intel", color: "from-mc-amber to-orange-400", bg: "bg-mc-amber/10" },
  { name: "Ads Agent", role: "Campaigns", color: "from-mc-red to-rose-400", bg: "bg-mc-red/10" },
  { name: "Analytics Agent", role: "Data & Insights", color: "from-indigo-400 to-mc-accent-dim", bg: "bg-mc-accent-dim/10" },
];

const DEFAULT_TASKS = [
  { id: 1, text: "Respond to 4 Google reviews", priority: "high", done: false },
  { id: 2, text: "Finish Facebook profile", priority: "high", done: false },
  { id: 3, text: "Add FAQ schema to website", priority: "medium", done: false },
  { id: 4, text: "Publish this week's video", priority: "medium", done: false },
  { id: 5, text: "Call 3 missed leads", priority: "low", done: false },
];

const OPPORTUNITIES = [
  { channel: "Google Reviews", rating: 5, impact: "Critical", color: "mc-red" },
  { channel: "Local SEO", rating: 5, impact: "Critical", color: "mc-red" },
  { channel: "Facebook", rating: 4, impact: "High", color: "mc-amber" },
  { channel: "TikTok", rating: 3, impact: "Medium", color: "mc-accent" },
  { channel: "Email Marketing", rating: 3, impact: "Medium", color: "mc-accent" },
];

function Dashboard() {
  const [growthScore, setGrowthScore] = useState(74);
  const [tasks, setTasks] = useState(DEFAULT_TASKS);
  const [businessName, setBusinessName] = useState("Your Business");
  const [opportunitiesData, setOpportunitiesData] = useState(OPPORTUNITIES);

  useEffect(() => {
    getDashboardData().then((data) => {
      if (data.scanResult) {
        const score = (data.scanResult.score as number) || 74;
        setGrowthScore(score);
      }
      if (data.business) {
        setBusinessName(data.business.business_name || "Your Business");

        // Generate tasks from scan results
        if (data.scanResult && data.scanResult.tasks) {
          try {
            const scanTasks = JSON.parse(String(data.scanResult.tasks));
            if (Array.isArray(scanTasks) && scanTasks.length > 0) {
              const newTasks = scanTasks.slice(0, 5).map((t: string, i: number) => ({
                id: i + 1,
                text: t,
                priority: i < 2 ? "high" : i < 4 ? "medium" : "low" as string,
                done: false,
              }));
              setTasks(newTasks.length >= 3 ? newTasks : DEFAULT_TASKS);
            }
          } catch {}
        }

        // Derive revenue opportunities from scan categories
        if (data.scanResult && data.scanResult.details) {
          try {
            const details = JSON.parse(String(data.scanResult.details));
            if (details.categories) {
              const cats = details.categories as Array<{ name: string; score: number }>;
              const getRating = (score: number) => score >= 80 ? 5 : score >= 60 ? 4 : score >= 40 ? 3 : score >= 20 ? 2 : 1;
              const getImpact = (rating: number) => rating >= 5 ? "Critical" : rating >= 4 ? "High" : rating >= 3 ? "Medium" : "Low";

              const catMap: Record<string, { channel: string; index: number }> = {
                "Schema Markup": { channel: "Google Reviews", index: 0 },
                "Page Title": { channel: "Local SEO", index: 1 },
                "Social Tags": { channel: "Facebook", index: 2 },
                "Content Quality": { channel: "TikTok", index: 3 },
                "Internal Links": { channel: "Email Marketing", index: 4 },
              };

              const newOpps = [...OPPORTUNITIES];
              cats.forEach((cat) => {
                const mapped = catMap[cat.name];
                if (mapped) {
                  const rating = getRating(cat.score);
                  newOpps[mapped.index] = {
                    ...newOpps[mapped.index],
                    rating,
                    impact: getImpact(rating),
                    color: rating >= 4 ? "mc-red" : rating >= 3 ? "mc-amber" : "mc-accent" as const,
                  };
                }
              });
              setOpportunitiesData(newOpps);
            }
          } catch {}
        }
      }
    }).catch(() => {});
  }, []);

  const gaugeOffset = 2 * Math.PI * 42 * (1 - growthScore / 100);

  return (
    <div className="relative min-h-dvh overflow-x-hidden">
      <div className="fixed inset-0 grid-bg pointer-events-none z-0" />
      <div className="fixed inset-0 scan-line pointer-events-none z-0" />

      {/* Nav */}
      <nav className="relative z-10 border-b border-mc-border/50 backdrop-blur-xl bg-mc-dark/80">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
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
            <span className="hidden sm:inline text-xs text-mc-text-dim border-l border-mc-border/40 pl-3 ml-1">
              {businessName}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden sm:flex items-center gap-1.5 text-xs text-mc-green">
              <span className="h-2 w-2 rounded-full bg-mc-green animate-pulse-glow" />
              All systems nominal
            </span>
            <a href="/onboard" className="rounded-lg bg-mc-accent/10 border border-mc-accent/30 px-3 py-1.5 text-xs font-semibold text-mc-accent hover:bg-mc-accent/20 transition-all">
              + New Scan
            </a>
          </div>
        </div>
      </nav>

      {/* Dashboard header */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 pt-8 pb-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-mc-text-bright">Mission Control</h1>
            <p className="text-sm text-mc-text-dim">AI-powered growth dashboard for {businessName}</p>
          </div>
          <div className="flex items-center gap-2 text-xs text-mc-text-dim">
            <span className="h-1.5 w-1.5 rounded-full bg-mc-green animate-pulse-glow" />
            Live
          </div>
        </div>
      </div>

      {/* Main grid */}
      <div className="relative z-10 mx-auto max-w-7xl px-6 pb-12">
        <div className="grid lg:grid-cols-3 gap-5">

          {/* LEFT COLUMN */}
          <div className="lg:col-span-2 space-y-5">

            {/* Growth Score + Tasks row */}
            <div className="grid sm:grid-cols-2 gap-5">

              {/* Growth Score Card */}
              <div className="rounded-xl border border-mc-accent/20 bg-mc-card/40 p-5 glow">
                <div className="flex items-center gap-2 mb-4">
                  <span className="h-2 w-2 rounded-full bg-mc-accent animate-pulse-glow" />
                  <h2 className="text-sm font-bold text-mc-text-bright uppercase tracking-wider">AI Growth Score</h2>
                </div>
                <div className="flex items-center gap-4">
                  <div className="relative flex h-24 w-24 flex-shrink-0 items-center justify-center">
                    <svg className="h-24 w-24 -rotate-90" viewBox="0 0 100 100">
                      <circle cx="50" cy="50" r="42" fill="none" stroke="currentColor" className="text-mc-border/30" strokeWidth="8" />
                      <circle
                        cx="50" cy="50" r="42" fill="none" stroke="currentColor"
                        className="text-mc-accent"
                        strokeWidth="8"
                        strokeDasharray={`${2 * Math.PI * 42}`}
                        strokeDashoffset={`${gaugeOffset}`}
                        strokeLinecap="round"
                      />
                    </svg>
                    <span className="absolute text-3xl font-extrabold text-mc-text-bright">{growthScore}</span>
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5 text-sm font-semibold text-mc-green mb-1">
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18" />
                      </svg>
                      Real-time score
                    </div>
                    <p className="text-xs text-mc-text-dim leading-relaxed">
                      Based on real SEO analysis of your website. Focus on the recommended tasks to improve.
                    </p>
                  </div>
                </div>
                <div className="mt-4 h-2 rounded-full bg-mc-border overflow-hidden">
                  <div className="h-full rounded-full bg-gradient-to-r from-mc-accent via-mc-green to-mc-green"
                    style={{ width: `${growthScore}%` }} />
                </div>
                <div className="mt-2 flex justify-between text-[10px] text-mc-text-dim">
                  <span>0</span>
                  <span className="text-mc-green font-medium">{growthScore}</span>
                  <span>100</span>
                </div>
              </div>

              {/* Tasks Card */}
              <div className="rounded-xl border border-mc-accent/20 bg-mc-card/40 p-5">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-mc-amber animate-pulse-glow" />
                    <h2 className="text-sm font-bold text-mc-text-bright uppercase tracking-wider">Action Items</h2>
                  </div>
                  <span className="text-xs text-mc-text-dim">{tasks.filter(t => !t.done).length} remaining</span>
                </div>
                <div className="space-y-2">
                  {tasks.map((task) => (
                    <label key={task.id} className="flex items-center gap-3 cursor-pointer group">
                      <span className={`flex-shrink-0 h-5 w-5 rounded-md border flex items-center justify-center transition-all ${
                        task.done ? "bg-mc-green/20 border-mc-green" : "border-mc-border group-hover:border-mc-accent/50"
                      }`}>
                        {task.done && (
                          <svg className="h-3 w-3 text-mc-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                          </svg>
                        )}
                      </span>
                      <span className={`flex-1 text-sm ${task.done ? "line-through text-mc-text-dim" : "text-mc-text"}`}>
                        {task.text}
                      </span>
                      <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${
                        task.priority === "high" ? "bg-mc-red/10 text-mc-red" :
                        task.priority === "medium" ? "bg-mc-amber/10 text-mc-amber" :
                        "bg-mc-text-dim/10 text-mc-text-dim"
                      }`}>
                        {task.priority}
                      </span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Revenue Opportunities */}
            <div className="rounded-xl border border-mc-amber/20 bg-mc-card/40 p-5">
              <div className="flex items-center gap-2 mb-4">
                <span className="h-2 w-2 rounded-full bg-mc-amber animate-pulse-glow" />
                <h2 className="text-sm font-bold text-mc-text-bright uppercase tracking-wider">Revenue Opportunities</h2>
              </div>
              <div className="space-y-2.5">
                {opportunitiesData.map((opp) => (
                  <div key={opp.channel} className="flex items-center justify-between rounded-lg border border-mc-border/30 bg-mc-dark/40 px-4 py-3 hover:border-mc-border/50 transition-all">
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-medium text-mc-text">{opp.channel}</span>
                      <span className={`text-[10px] px-2 py-0.5 rounded font-medium ${
                        opp.color === "mc-red" ? "bg-mc-red/10 text-mc-red" :
                        opp.color === "mc-amber" ? "bg-mc-amber/10 text-mc-amber" :
                        "bg-mc-accent/10 text-mc-accent"
                      }`}>
                        {opp.impact}
                      </span>
                    </div>
                    <div className="flex gap-0.5">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <svg key={s} className={`h-3.5 w-3.5 ${s <= opp.rating ? "text-mc-amber" : "text-mc-border/40"}`} fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                        </svg>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="space-y-5">

            {/* AI Crew Grid */}
            <div className="rounded-xl border border-mc-purple/20 bg-mc-card/40 p-5">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-mc-purple animate-pulse-glow" />
                  <h2 className="text-sm font-bold text-mc-text-bright uppercase tracking-wider">AI Crew</h2>
                </div>
                <span className="text-[10px] text-mc-green font-medium flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-mc-green" />
                  All online
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                {AGENTS_DEF.map((agent) => (
                  <div key={agent.name} className={`rounded-lg border ${agent.bg} border-mc-border/30 p-3 text-center hover:scale-[1.02] transition-transform`}>
                    <div className="flex items-center justify-center gap-1.5 mb-1">
                      <div className={`h-6 w-6 rounded-full bg-gradient-to-br ${agent.color} flex items-center justify-center`}>
                        <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
                        </svg>
                      </div>
                      <span className="h-1.5 w-1.5 rounded-full bg-mc-green animate-pulse-glow" />
                    </div>
                    <div className="text-xs font-bold text-mc-text-bright">{agent.name.split(" ")[0]}</div>
                    <div className="text-[9px] text-mc-text-dim mt-0.5">{agent.role}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Weekly Briefing */}
            <div className="rounded-xl border border-mc-green/20 bg-mc-card/40 p-5">
              <div className="flex items-center gap-2 mb-4">
                <span className="h-2 w-2 rounded-full bg-mc-green animate-pulse-glow" />
                <h2 className="text-sm font-bold text-mc-text-bright uppercase tracking-wider">Quick Stats</h2>
              </div>
              <div className="space-y-4">
                <div className="rounded-lg bg-mc-dark/40 border border-mc-border/30 p-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-mc-accent">Recommended Focus</span>
                    <span className="text-[10px] text-mc-green">Score: {growthScore}/100</span>
                  </div>
                  <div className="text-xs text-mc-text-dim space-y-1.5">
                    <p>• <span className="text-mc-text">SEO</span> — Improve on-page elements for better rankings</p>
                    <p>• <span className="text-mc-text">Reviews</span> — Build reputation with customer responses</p>
                    <p>• <span className="text-mc-text">Content</span> — Add service pages and improve copy</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-lg bg-mc-dark/40 border border-mc-border/30 p-3 text-center">
                    <div className="text-lg font-bold text-mc-green">{growthScore}</div>
                    <div className="text-[10px] text-mc-text-dim">SEO Score</div>
                  </div>
                  <div className="rounded-lg bg-mc-dark/40 border border-mc-border/30 p-3 text-center">
                    <div className="text-lg font-bold text-mc-accent">{tasks.filter(t => !t.done).length}</div>
                    <div className="text-[10px] text-mc-text-dim">Tasks Open</div>
                  </div>
                  <div className="rounded-lg bg-mc-dark/40 border border-mc-border/30 p-3 text-center">
                    <div className="text-lg font-bold text-mc-amber">4.7</div>
                    <div className="text-[10px] text-mc-text-dim">Avg Rating</div>
                  </div>
                  <div className="rounded-lg bg-mc-dark/40 border border-mc-border/30 p-3 text-center">
                    <div className="text-lg font-bold text-mc-purple">3</div>
                    <div className="text-[10px] text-mc-text-dim">Opportunities</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="relative z-10 border-t border-mc-border/30 bg-mc-darker">
        <div className="mx-auto max-w-7xl px-6 py-6 text-center">
          <p className="text-xs text-mc-text-dim">
            MissionCrew v1.0 &mdash; AI-powered SEO &amp; growth analysis
          </p>
        </div>
      </footer>
    </div>
  );
}