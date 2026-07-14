import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: Home,
});

function Home() {
  return (
    <div className="relative min-h-dvh overflow-x-hidden">
      {/* Background grid effect */}
      <div className="fixed inset-0 grid-bg pointer-events-none z-0" />
      <div className="fixed inset-0 scan-line pointer-events-none z-0" />

      {/* ===== NAV ===== */}
      <nav className="relative z-10 border-b border-mc-border/50 backdrop-blur-xl bg-mc-dark/80">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="/" className="flex items-center gap-2.5 group">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-mc-accent/10 border border-mc-accent/30 group-hover:bg-mc-accent/20 transition-colors">
              <svg className="h-5 w-5 text-mc-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <span className="text-lg font-bold tracking-tight text-mc-text-bright">
              Mission<span className="text-mc-accent">Crew</span>
            </span>
          </a>
          <div className="flex items-center gap-4">
            <a href="#features" className="hidden sm:block text-sm text-mc-text-dim hover:text-mc-text-bright transition-colors">Features</a>
            <a href="#how-it-works" className="hidden sm:block text-sm text-mc-text-dim hover:text-mc-text-bright transition-colors">How It Works</a>
            <a href="#pricing" className="hidden sm:block text-sm text-mc-text-dim hover:text-mc-text-bright transition-colors">Pricing</a>
            <a
              href="#cta"
              className="rounded-lg bg-mc-accent px-4 py-2 text-sm font-semibold text-mc-darker hover:bg-mc-accent/90 transition-all glow"
            >
              Start Free Scan
            </a>
          </div>
        </div>
      </nav>

      {/* ===== HERO ===== */}
      <section className="relative z-10 mx-auto max-w-7xl px-6 pt-24 pb-20 text-center sm:pt-32 sm:pb-28">
        {/* Status badge */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-mc-green/20 bg-mc-green/5 px-4 py-1.5 text-sm">
          <span className="h-2 w-2 rounded-full bg-mc-green animate-pulse-glow" />
          <span className="text-mc-green font-medium">AI-powered — 24/7 monitoring</span>
        </div>

        <h1 className="mx-auto max-w-4xl text-4xl font-extrabold tracking-tight sm:text-6xl lg:text-7xl text-mc-text-bright leading-[1.1]">
          Your AI Mission Control for{" "}
          <span className="gradient-text">Local Business Growth</span>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-lg sm:text-xl text-mc-text-dim leading-relaxed">
          Stop juggling spreadsheets, random tools, and half-baked marketing. 
          MissionCrew gives you a virtual marketing department — AI agents that 
          audit, strategize, and execute. You get a daily briefing, not a blank inbox.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#cta"
            className="group relative inline-flex items-center gap-2 rounded-xl bg-mc-accent px-8 py-3.5 text-base font-bold text-mc-darker transition-all hover:bg-mc-accent/90 glow"
          >
            Launch Your Mission
            <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
          <a
            href="#features"
            className="inline-flex items-center gap-2 rounded-xl border border-mc-border px-8 py-3.5 text-base font-semibold text-mc-text hover:bg-mc-card transition-all"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            See How It Works
          </a>
        </div>

        {/* Hero Dashboard Preview */}
        <div className="mt-16 mx-auto max-w-5xl rounded-2xl border border-mc-border/60 bg-mc-card/60 backdrop-blur-sm p-1 glow">
          <div className="rounded-xl border border-mc-border/30 bg-mc-dark/40 p-4 sm:p-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="flex gap-1.5">
                <span className="h-2.5 w-2.5 rounded-full bg-mc-red" />
                <span className="h-2.5 w-2.5 rounded-full bg-mc-amber" />
                <span className="h-2.5 w-2.5 rounded-full bg-mc-green" />
              </div>
              <span className="ml-2 text-xs text-mc-text-dim font-mono">mission-control — v1.0</span>
            </div>

            {/* Dashboard Grid Preview */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {/* AI Growth Score */}
              <div className="col-span-2 sm:col-span-1 rounded-lg bg-mc-card border border-mc-border/50 p-3">
                <div className="text-[10px] uppercase tracking-widest text-mc-text-dim mb-1 font-semibold">Growth Score</div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-bold text-mc-text-bright">74</span>
                  <span className="text-sm font-semibold text-mc-green flex items-center">
                    <svg className="h-3 w-3 mr-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18" /></svg>
                    +6
                  </span>
                </div>
                <div className="mt-1.5 h-1.5 rounded-full bg-mc-border overflow-hidden">
                  <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-mc-accent to-mc-green" />
                </div>
              </div>

              {/* Tasks */}
              <div className="rounded-lg bg-mc-card border border-mc-border/50 p-3">
                <div className="text-[10px] uppercase tracking-widest text-mc-text-dim mb-1 font-semibold">Tasks Today</div>
                <div className="text-3xl font-bold text-mc-text-bright">5</div>
                <div className="mt-1 flex gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-mc-green" />
                  <span className="h-1.5 w-1.5 rounded-full bg-mc-amber" />
                  <span className="h-1.5 w-1.5 rounded-full bg-mc-amber" />
                  <span className="h-1.5 w-1.5 rounded-full bg-mc-text-dim" />
                  <span className="h-1.5 w-1.5 rounded-full bg-mc-text-dim" />
                </div>
              </div>

              {/* AI Agents */}
              <div className="rounded-lg bg-mc-card border border-mc-border/50 p-3">
                <div className="text-[10px] uppercase tracking-widest text-mc-text-dim mb-1 font-semibold">AI Agents</div>
                <div className="text-3xl font-bold text-mc-text-bright">7</div>
                <div className="mt-1 text-xs text-mc-green flex items-center gap-1">
                  <svg className="h-2.5 w-2.5" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10" /></svg>
                  All online
                </div>
              </div>

              {/* Revenue Opportunities */}
              <div className="rounded-lg bg-mc-card border border-mc-border/50 p-3">
                <div className="text-[10px] uppercase tracking-widest text-mc-text-dim mb-1 font-semibold">Opportunities</div>
                <div className="text-3xl font-bold text-mc-accent">12</div>
                <div className="mt-1 flex gap-0.5">
                  {[1,2,3,4,5].map(i => (
                    <svg key={i} className="h-3 w-3 text-mc-amber" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
                  ))}
                </div>
              </div>
            </div>

            {/* AI Agents Row */}
            <div className="mt-3 grid grid-cols-4 sm:grid-cols-7 gap-2">
              {[
                { name: "SEO", color: "bg-mc-accent" },
                { name: "Reputation", color: "bg-mc-green" },
                { name: "Content", color: "bg-mc-purple" },
                { name: "Website", color: "bg-mc-teal" },
                { name: "Competitor", color: "bg-mc-amber" },
                { name: "Ads", color: "bg-mc-red" },
                { name: "Analytics", color: "bg-mc-accent-dim" },
              ].map((agent) => (
                <div key={agent.name} className="rounded-lg bg-mc-card/80 border border-mc-border/30 p-2 text-center">
                  <div className={`mx-auto mb-1 h-2 w-2 rounded-full ${agent.color} animate-pulse-glow`} />
                  <div className="text-[10px] text-mc-text-dim font-medium">{agent.name}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== PROBLEM / SOLUTION ===== */}
      <section className="relative z-10 border-t border-mc-border/30 bg-mc-darker/50">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <span className="inline-block rounded-full border border-mc-accent/20 bg-mc-accent/5 px-3 py-1 text-xs font-semibold text-mc-accent uppercase tracking-wider mb-4">The Problem</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-mc-text-bright">
              Local service businesses don't need another tool. They need a crew.
            </h2>
            <p className="mt-4 text-mc-text-dim text-lg">
              You're running crews, managing jobsites, and keeping customers happy. Marketing shouldn't add to the chaos.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: (
                  <svg className="h-6 w-6 text-mc-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" />
                  </svg>
                ),
                title: "Fragmented tools",
                desc: "Google My Business, Facebook, Yelp, website, ads, email — each with its own login, dashboard, and to-do list."
              },
              {
                icon: (
                  <svg className="h-6 w-6 text-mc-amber" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
                title: "No time to learn",
                desc: "Between managing crews and serving customers, who has time to become an SEO or ads expert?"
              },
              {
                icon: (
                  <svg className="h-6 w-6 text-mc-purple" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                  </svg>
                ),
                title: "Chaos, not strategy",
                desc: "Reacting to every notification instead of following a growth plan. No one is connecting the dots."
              },
            ].map((item) => (
              <div key={item.title} className="rounded-xl border border-mc-border/40 bg-mc-card/50 p-6 hover:border-mc-accent/30 transition-all">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-mc-card border border-mc-border/40">
                  {item.icon}
                </div>
                <h3 className="font-bold text-mc-text-bright mb-1.5">{item.title}</h3>
                <p className="text-sm text-mc-text-dim leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Solution pivot */}
          <div className="mt-16 text-center">
            <span className="inline-block rounded-full border border-mc-green/20 bg-mc-green/5 px-3 py-1 text-xs font-semibold text-mc-green uppercase tracking-wider mb-4">The Solution</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-mc-text-bright">
              Meet your AI marketing department
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-mc-text-dim text-lg">
              MissionCrew connects every channel, assigns AI agents to each specialty, 
              and delivers a single daily briefing. No logins to remember. No expertise required.
            </p>
          </div>
        </div>
      </section>

      {/* ===== FEATURES ===== */}
      <section id="features" className="relative z-10 border-t border-mc-border/30">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <span className="inline-block rounded-full border border-mc-accent/20 bg-mc-accent/5 px-3 py-1 text-xs font-semibold text-mc-accent uppercase tracking-wider mb-4">Features</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-mc-text-bright">
              Everything you need to grow
            </h2>
            <p className="mt-4 text-mc-text-dim text-lg">
              A complete marketing operations center, powered by specialized AI agents working around the clock.
            </p>
          </div>

          {/* Feature Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {/* AI Growth Score */}
            <FeatureCard
              icon={
                <svg className="h-6 w-6 text-mc-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
                </svg>
              }
              title="AI Growth Score"
              desc="A single 0–100 score that measures your entire digital presence. See exactly where you stand and what to fix first."
              accent="accent"
            />

            {/* Daily Briefing */}
            <FeatureCard
              icon={
                <svg className="h-6 w-6 text-mc-green" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              }
              title="Daily Briefing"
              desc="No more notifications. Get one clean summary every morning — tasks completed, opportunities found, actions to take."
              accent="green"
            />

            {/* Task Management */}
            <FeatureCard
              icon={
                <svg className="h-6 w-6 text-mc-purple" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              }
              title="Smart Task List"
              desc="AI-generated tasks prioritized by impact. Check off items and watch your Growth Score climb. No busywork."
              accent="purple"
            />

            {/* AI Agents */}
            <FeatureCard
              icon={
                <svg className="h-6 w-6 text-mc-teal" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19.8 15.3M14.25 3.104c.251.023.501.05.75.082M19.8 15.3l-1.57.393A9.065 9.065 0 0112 15a9.065 9.065 0 00-6.23.693L5 14.5m14.8.8l1.402 1.402c1.232 1.232.65 3.318-1.067 3.611A48.309 48.309 0 0112 21c-2.773 0-5.491-.235-8.135-.687-1.718-.293-2.3-2.379-1.067-3.61L5 14.5" />
                </svg>
              }
              title="7 Specialized AI Agents"
              desc="SEO, Reputation, Content, Website, Competitor, Ads, and Analytics — each staffed by an AI expert that never sleeps."
              accent="teal"
            />

            {/* Revenue Opportunities */}
            <FeatureCard
              icon={
                <svg className="h-6 w-6 text-mc-amber" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              }
              title="Revenue Opportunities"
              desc="Star-rated opportunities ranked by potential impact. Google Reviews, Local SEO, Facebook, TikTok, Email — we tell you where to focus."
              accent="amber"
            />

            {/* Competitor Tracking */}
            <FeatureCard
              icon={
                <svg className="h-6 w-6 text-mc-red" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              }
              title="Competitor Intel"
              desc="Know exactly what your competitors are doing. Track their ads, keywords, reviews, and online moves — all in one place."
              accent="red"
            />
          </div>
        </div>
      </section>

      {/* ===== AI AGENT SHOWCASE ===== */}
      <section className="relative z-10 border-t border-mc-border/30 bg-mc-darker/30">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-mc-text-bright">
              Your dedicated AI crew
            </h2>
            <p className="mt-4 text-mc-text-dim text-lg">
              Each agent specializes in one growth channel. Together they form your virtual marketing department.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
            {[
              { name: "SEO Agent", role: "Rankings & keywords", color: "from-mc-accent to-cyan-400", bg: "bg-mc-accent/10", border: "border-mc-accent/30" },
              { name: "Reputation Agent", role: "Reviews & ratings", color: "from-mc-green to-emerald-400", bg: "bg-mc-green/10", border: "border-mc-green/30" },
              { name: "Content Agent", role: "Blogs & social posts", color: "from-mc-purple to-violet-400", bg: "bg-mc-purple/10", border: "border-mc-purple/30" },
              { name: "Website Agent", role: "Speed & conversion", color: "from-mc-teal to-cyan-300", bg: "bg-mc-teal/10", border: "border-mc-teal/30" },
              { name: "Competitor Agent", role: "Market intelligence", color: "from-mc-amber to-orange-400", bg: "bg-mc-amber/10", border: "border-mc-amber/30" },
              { name: "Ads Agent", role: "Campaign optimization", color: "from-mc-red to-rose-400", bg: "bg-mc-red/10", border: "border-mc-red/30" },
              { name: "Analytics Agent", role: "Data & insights", color: "from-indigo-400 to-mc-accent-dim", bg: "bg-mc-accent-dim/10", border: "border-mc-accent-dim/30" },
            ].map((agent) => (
              <div key={agent.name} className={`rounded-xl border ${agent.border} ${agent.bg} p-4 text-center hover:scale-[1.02] transition-transform`}>
                <div className={`mx-auto mb-3 h-8 w-8 rounded-full bg-gradient-to-br ${agent.color} flex items-center justify-center`}>
                  <svg className="h-4 w-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
                  </svg>
                </div>
                <div className="text-sm font-bold text-mc-text-bright">{agent.name.split(" ")[0]}</div>
                <div className="text-[10px] text-mc-text-dim mt-0.5">{agent.role}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section id="how-it-works" className="relative z-10 border-t border-mc-border/30">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <span className="inline-block rounded-full border border-mc-accent/20 bg-mc-accent/5 px-3 py-1 text-xs font-semibold text-mc-accent uppercase tracking-wider mb-4">How It Works</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-mc-text-bright">
              From zero to mission control in minutes
            </h2>
            <p className="mt-4 text-mc-text-dim text-lg">
              No onboarding calls. No setup headaches. Just connect your business and let the crew go to work.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Connector line */}
            <div className="hidden md:block absolute top-16 left-[16.66%] right-[16.66%] h-px bg-gradient-to-r from-mc-accent/40 via-mc-green/40 to-mc-purple/40" />

            {[
              {
                step: "01",
                title: "Connect your business",
                desc: "Enter your website, Google Business Profile, and social links. That's it — you're in.",
                color: "text-mc-accent",
                border: "border-mc-accent/30",
              },
              {
                step: "02",
                title: "AI scans everything",
                desc: "Our agents audit every channel — SEO, reviews, content, competitors, ads, and more.",
                color: "text-mc-green",
                border: "border-mc-green/30",
              },
              {
                step: "03",
                title: "Get your daily briefing",
                desc: "Wake up to a prioritized action plan. Tasks, opportunities, and a rising Growth Score.",
                color: "text-mc-purple",
                border: "border-mc-purple/30",
              },
            ].map((item) => (
              <div key={item.step} className={`relative rounded-xl border ${item.border} bg-mc-card/40 p-6 text-center`}>
                <div className={`mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-mc-card border ${item.border}`}>
                  <span className={`text-lg font-bold ${item.color}`}>{item.step}</span>
                </div>
                <h3 className="font-bold text-mc-text-bright mb-2">{item.title}</h3>
                <p className="text-sm text-mc-text-dim leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== DASHBOARD SNEAK PEEK ===== */}
      <section className="relative z-10 border-t border-mc-border/30 bg-mc-darker/30">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-mc-text-bright">
              What you'll see every morning
            </h2>
            <p className="mt-4 text-mc-text-dim text-lg">
              A clean, actionable dashboard that cuts through the noise.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Left column */}
            <div className="space-y-6">
              <DashboardWidget
                title="Today's Briefing"
                accent="accent"
                content={
                  <div className="space-y-3">
                    {[
                      { text: "Optimize Google Business Profile description", done: true, priority: "high" },
                      { text: "Respond to 3 new reviews", done: true, priority: "high" },
                      { text: "Publish weekly blog post: 'Spring Roofing Tips'", done: false, priority: "medium" },
                      { text: "Update service area pages for SEO", done: true, priority: "medium" },
                      { text: "Review competitor keyword gap analysis", done: false, priority: "low" },
                    ].map((task, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <span className={`flex-shrink-0 h-5 w-5 rounded-md border flex items-center justify-center ${
                          task.done ? "bg-mc-green/20 border-mc-green text-mc-green" : "border-mc-border"
                        }`}>
                          {task.done && (
                            <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                          )}
                        </span>
                        <span className={`text-sm ${task.done ? "line-through text-mc-text-dim" : "text-mc-text"}`}>
                          {task.text}
                        </span>
                        <span className={`ml-auto text-[10px] px-1.5 py-0.5 rounded font-medium ${
                          task.priority === "high" ? "bg-mc-red/10 text-mc-red" :
                          task.priority === "medium" ? "bg-mc-amber/10 text-mc-amber" :
                          "bg-mc-text-dim/10 text-mc-text-dim"
                        }`}>
                          {task.priority}
                        </span>
                      </div>
                    ))}
                  </div>
                }
              />
            </div>

            {/* Right column */}
            <div className="space-y-6">
              <DashboardWidget
                title="Revenue Opportunities"
                accent="amber"
                content={
                  <div className="space-y-2.5">
                    {[
                      { channel: "Google Reviews", stars: 5, impact: "Critical", color: "mc-red" },
                      { channel: "Local SEO", stars: 5, impact: "Critical", color: "mc-red" },
                      { channel: "Facebook", stars: 4, impact: "High", color: "mc-amber" },
                      { channel: "TikTok", stars: 3, impact: "Medium", color: "mc-accent" },
                      { channel: "Email Marketing", stars: 3, impact: "Medium", color: "mc-accent" },
                    ].map((opp, i) => (
                      <div key={i} className="flex items-center justify-between rounded-lg border border-mc-border/30 bg-mc-card/50 px-3 py-2.5">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-mc-text">{opp.channel}</span>
                          <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${
                            opp.color === "mc-red" ? "bg-mc-red/10 text-mc-red" :
                            opp.color === "mc-amber" ? "bg-mc-amber/10 text-mc-amber" :
                            "bg-mc-accent/10 text-mc-accent"
                          }`}>
                            {opp.impact}
                          </span>
                        </div>
                        <div className="flex gap-0.5">
                          {[1,2,3,4,5].map(s => (
                            <svg key={s} className={`h-3.5 w-3.5 ${s <= opp.stars ? "text-mc-amber" : "text-mc-border"}`} fill="currentColor" viewBox="0 0 24 24">
                              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                            </svg>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                }
              />
            </div>
          </div>
        </div>
      </section>

      {/* ===== PRICING ===== */}
      <section id="pricing" className="relative z-10 border-t border-mc-border/30">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="mx-auto max-w-3xl text-center mb-16">
            <span className="inline-block rounded-full border border-mc-accent/20 bg-mc-accent/5 px-3 py-1 text-xs font-semibold text-mc-accent uppercase tracking-wider mb-4">Pricing</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-mc-text-bright">
              Simple, transparent pricing
            </h2>
            <p className="mt-4 text-mc-text-dim text-lg">
              No hidden fees, no surprise charges. Pick the tier that fits your business.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {/* Starter */}
            <PricingCard
              name="Starter"
              price="$49"
              period="/month"
              description="For single-location businesses getting started with AI-powered growth."
              features={[
                "One location",
                "Weekly AI audits",
                "Task generation",
                "Content planning",
                "Auto-review responses",
                "Daily briefing",
              ]}
              cta="Start Free Scan"
              accent="accent"
            />

            {/* Growth — featured */}
            <PricingCard
              name="Growth"
              price="$149"
              period="/month"
              description="For established businesses ready to accelerate their growth."
              features={[
                "One location",
                "Daily AI audits",
                "Competitor tracking",
                "Deeper SEO insights",
                "Rich reporting",
                "Priority support",
                "All automations",
              ]}
              cta="Start Free Scan"
              accent="green"
              featured
            />

            {/* Agency */}
            <PricingCard
              name="Agency"
              price="$399"
              period="/month"
              description="For multi-location brands and agencies managing multiple clients."
              features={[
                "Multi-location",
                "White-label option",
                "Client dashboards",
                "Centralized management",
                "API access",
                "Dedicated account manager",
                "Custom integrations",
              ]}
              cta="Contact Sales"
              accent="purple"
            />
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section id="cta" className="relative z-10 border-t border-mc-border/30 bg-mc-darker/50">
        <div className="mx-auto max-w-4xl px-6 py-20 text-center">
          <div className="rounded-2xl border border-mc-accent/20 bg-gradient-to-br from-mc-card/60 to-mc-dark/60 p-8 sm:p-12 glow">
            <span className="inline-block rounded-full border border-mc-accent/20 bg-mc-accent/10 px-3 py-1 text-xs font-semibold text-mc-accent uppercase tracking-wider mb-4">Get Started</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-mc-text-bright">
              Ready to launch your mission?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-mc-text-dim text-lg">
              Connect your business, get your free Growth Score, and see what your AI crew can do. No credit card required.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="/onboard"
                className="inline-flex items-center gap-2 rounded-xl bg-mc-accent px-8 py-3.5 text-base font-bold text-mc-darker transition-all hover:bg-mc-accent/90 glow"
              >
                Run Your Free Business Scan
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </a>
              <p className="text-sm text-mc-text-dim">Takes 2 minutes • No credit card</p>
            </div>
          </div>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="relative z-10 border-t border-mc-border/30 bg-mc-darker">
        <div className="mx-auto max-w-7xl px-6 py-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <div className="flex h-7 w-7 items-center justify-center rounded-md bg-mc-accent/10 border border-mc-accent/30">
                <svg className="h-4 w-4 text-mc-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <span className="text-sm font-bold text-mc-text-bright">
                Mission<span className="text-mc-accent">Crew</span>
              </span>
            </div>
            <p className="text-xs text-mc-text-dim">
              &copy; {new Date().getFullYear()} MissionCrew. Your AI mission control for local business growth.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

/* ===== Reusable Components ===== */

function FeatureCard({ icon, title, desc, accent }: { icon: React.ReactNode; title: string; desc: string; accent: string }) {
  const colorMap: Record<string, string> = {
    accent: "border-mc-accent/20 hover:border-mc-accent/40",
    green: "border-mc-green/20 hover:border-mc-green/40",
    purple: "border-mc-purple/20 hover:border-mc-purple/40",
    teal: "border-mc-teal/20 hover:border-mc-teal/40",
    amber: "border-mc-amber/20 hover:border-mc-amber/40",
    red: "border-mc-red/20 hover:border-mc-red/40",
  };

  return (
    <div className={`rounded-xl border bg-mc-card/40 p-5 transition-all ${colorMap[accent] || colorMap.accent}`}>
      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-mc-card border border-mc-border/40">
        {icon}
      </div>
      <h3 className="font-bold text-mc-text-bright mb-1.5">{title}</h3>
      <p className="text-sm text-mc-text-dim leading-relaxed">{desc}</p>
    </div>
  );
}

function DashboardWidget({ title, accent, content }: { title: string; accent: string; content: React.ReactNode }) {
  const borderMap: Record<string, string> = {
    accent: "border-mc-accent/20",
    amber: "border-mc-amber/20",
  };

  return (
    <div className={`rounded-xl border ${borderMap[accent] || borderMap.accent} bg-mc-card/40 p-5`}>
      <div className="flex items-center gap-2 mb-4">
        <span className={`h-2 w-2 rounded-full animate-pulse-glow ${
          accent === "accent" ? "bg-mc-accent" : "bg-mc-amber"
        }`} />
        <h3 className="font-bold text-sm text-mc-text-bright">{title}</h3>
      </div>
      {content}
    </div>
  );
}

function PricingCard({ name, price, period, description, features, cta, accent, featured }: {
  name: string; price: string; period: string; description: string;
  features: string[]; cta: string; accent: string; featured?: boolean;
}) {
  const accentColor = featured ? "mc-green" : accent === "accent" ? "mc-accent" : "mc-purple";
  const borderColor = featured ? "border-mc-green/40" : "border-mc-border/40";
  const badgeColor = featured ? "bg-mc-green/10 text-mc-green border-mc-green/30" : "hidden";

  return (
    <div className={`relative rounded-xl border ${borderColor} bg-mc-card/40 p-6 ${featured ? "scale-105 glow-green" : ""} transition-all`}>
      {featured && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full border border-mc-green/30 bg-mc-green/10 px-3 py-0.5 text-xs font-semibold text-mc-green">
          Most Popular
        </div>
      )}
      <div className="mb-4">
        <h3 className="font-bold text-lg text-mc-text-bright">{name}</h3>
        <p className="text-sm text-mc-text-dim mt-1">{description}</p>
      </div>
      <div className="mb-6">
        <span className="text-4xl font-extrabold text-mc-text-bright">{price}</span>
        <span className="text-mc-text-dim ml-1">{period}</span>
      </div>
      <ul className="space-y-2.5 mb-8">
        {features.map((f, i) => (
          <li key={i} className="flex items-center gap-2 text-sm text-mc-text">
            <svg className={`h-4 w-4 flex-shrink-0 text-${accentColor}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
            </svg>
            {f}
          </li>
        ))}
      </ul>
      <a
        href={cta === "Contact Sales" ? "#cta" : "/onboard"}
        className={`block w-full rounded-xl py-3 text-center text-sm font-bold transition-all ${
          featured
            ? "bg-mc-green text-mc-darker hover:bg-mc-green/90 glow-green"
            : "border border-mc-border bg-mc-card text-mc-text-bright hover:bg-mc-card-hover"
        }`}
      >
        {cta}
      </a>
    </div>
  );
}