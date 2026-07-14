import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { execSync } from "child_process";
import { scanWebsite } from "~/lib/seo-scanner";

// Server function to submit business data
const submitBusiness = createServerFn({ method: "POST" })
  .validator((d: unknown) => d as Record<string, string>)
  .handler(async (ctx) => {
    const data = ctx.data;
    const esc = (s: string) => (s || "").replace(/'/g, "''");

    const sql = `INSERT INTO businesses (business_name, contact_name, email, phone, website_url, google_business_url, facebook_url, instagram_url, tiktok_url, youtube_url, city, services, competitors, status) VALUES ('${esc(data.business_name)}', '${esc(data.contact_name)}', '${esc(data.email)}', '${esc(data.phone)}', '${esc(data.website_url)}', '${esc(data.google_business_url)}', '${esc(data.facebook_url)}', '${esc(data.instagram_url)}', '${esc(data.tiktok_url)}', '${esc(data.youtube_url)}', '${esc(data.city)}', '${esc(data.services)}', '${esc(data.competitors)}', 'scanning')`;

    execSync(`team-db "${sql}"`);

    const idResult = JSON.parse(
      execSync(`team-db "SELECT id FROM businesses WHERE email='${esc(data.email)}' ORDER BY id DESC LIMIT 1"`).toString()
    );

    const businessId = idResult[0]?.id;
    if (!businessId) throw new Error("Could not create business");

    // Create scan record with all agents initially pending
    execSync(`team-db "INSERT INTO scans (business_id, status, growth_score, seo_status, reputation_status, content_status, website_status, competitor_status, ads_status, analytics_status) VALUES (${businessId}, 'scanning', 0, 'pending', 'pending', 'pending', 'pending', 'pending', 'pending', 'pending')"`);

    // Launch real background scan using the scanner engine
    const websiteUrl = data.website_url || "";
    const escUrl = esc(websiteUrl);
    const escId = esc(String(businessId));

    const script = `
      # Step 1: SEO scan - fetch and analyze
      team-db "UPDATE scans SET seo_status='scanning' WHERE business_id=${escId}"
      cd /home/team/shared/site
      bun run scanner.ts ${escUrl} ${escId}
    `;

    execSync(`nohup bash -c '${script.replace(/'/g, "'\\''")}' > /tmp/scan-${businessId}.log 2>&1 &`);

    return { ok: true, businessId };
  });

export const Route = createFileRoute("/onboard")({
  component: Onboard,
});

type FormData = {
  businessName: string;
  contactName: string;
  email: string;
  phone: string;
  websiteUrl: string;
  googleBusinessUrl: string;
  facebookUrl: string;
  instagramUrl: string;
  tiktokUrl: string;
  youtubeUrl: string;
  city: string;
  services: string;
  competitors: { name: string; website: string }[];
};

const STEPS = ["Business Info", "Online Presence", "Location & Services", "Competitors", "Launch"];

function Onboard() {
  const [step, setStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [form, setForm] = useState<FormData>({
    businessName: "",
    contactName: "",
    email: "",
    phone: "",
    websiteUrl: "",
    googleBusinessUrl: "",
    facebookUrl: "",
    instagramUrl: "",
    tiktokUrl: "",
    youtubeUrl: "",
    city: "",
    services: "",
    competitors: [{ name: "", website: "" }],
  });

  const update = (field: keyof FormData, value: string | { name: string; website: string }[]) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const updateCompetitor = (index: number, field: "name" | "website", value: string) => {
    const list = [...form.competitors];
    list[index] = { ...list[index], [field]: value };
    update("competitors", list);
  };

  const addCompetitor = () => {
    if (form.competitors.length < 5) {
      update("competitors", [...form.competitors, { name: "", website: "" }]);
    }
  };

  const removeCompetitor = (index: number) => {
    const list = form.competitors.filter((_, i) => i !== index);
    update("competitors", list);
  };

  const canProceed = (): boolean => {
    switch (step) {
      case 0: return form.businessName.trim().length > 0 && form.email.trim().length > 0;
      case 1: return true;
      case 2: return form.city.trim().length > 0 && form.services.trim().length > 0;
      case 3: return true;
      default: return true;
    }
  };

  const nextStep = () => {
    if (step < STEPS.length - 1) setStep((s) => s + 1);
  };

  const prevStep = () => {
    if (step > 0) setStep((s) => s - 1);
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      const result = await submitBusiness({
        data: {
          business_name: form.businessName,
          contact_name: form.contactName,
          email: form.email,
          phone: form.phone,
          website_url: form.websiteUrl,
          google_business_url: form.googleBusinessUrl,
          facebook_url: form.facebookUrl,
          instagram_url: form.instagramUrl,
          tiktok_url: form.tiktokUrl,
          youtube_url: form.youtubeUrl,
          city: form.city,
          services: form.services,
          competitors: JSON.stringify(form.competitors.filter((c) => c.name.trim())),
        },
      });
      if (result.businessId) {
        window.location.href = `/scan?id=${result.businessId}`;
      }
    } catch (err) {
      console.error("Submission error:", err);
      alert("Something went wrong. Please try again.");
      setSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-dvh overflow-x-hidden">
      <div className="fixed inset-0 grid-bg pointer-events-none z-0" />
      <div className="fixed inset-0 scan-line pointer-events-none z-0" />

      {/* Nav */}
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
          <span className="text-xs text-mc-text-dim">Step {step + 1} of {STEPS.length}</span>
        </div>
      </nav>

      {/* Progress bar */}
      <div className="relative z-10 mx-auto max-w-3xl px-6 pt-6">
        <div className="flex items-center gap-0">
          {STEPS.map((label, i) => (
            <div key={label} className="flex-1 flex items-center">
              <div className={`flex items-center gap-2 ${i <= step ? "text-mc-accent" : "text-mc-text-dim/40"}`}>
                <span className={`flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${
                  i < step ? "bg-mc-accent text-mc-darker" :
                  i === step ? "bg-mc-accent/20 border border-mc-accent text-mc-accent" :
                  "bg-mc-card border border-mc-border/30 text-mc-text-dim/40"
                }`}>
                  {i < step ? (
                    <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  ) : i + 1}
                </span>
                <span className="text-[10px] hidden sm:inline font-medium">{label}</span>
              </div>
              {i < STEPS.length - 1 && (
                <div className={`flex-1 h-px mx-2 ${i < step ? "bg-mc-accent/50" : "bg-mc-border/20"}`} />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Form content */}
      <div className="relative z-10 mx-auto max-w-2xl px-6 py-10">
        <div className="rounded-2xl border border-mc-border/40 bg-mc-card/50 p-6 sm:p-8">
          {/* Step 0: Business Info */}
          {step === 0 && (
            <div className="space-y-5">
              <div>
                <h2 className="text-2xl font-bold text-mc-text-bright">Welcome to MissionCrew</h2>
                <p className="text-sm text-mc-text-dim mt-1">Let's start with the basics. What's your business called?</p>
              </div>
              <FormField label="Business name *" value={form.businessName} onChange={(v) => update("businessName", v)} placeholder="e.g. ACME Roofing & Construction" />
              <FormField label="Your name" value={form.contactName} onChange={(v) => update("contactName", v)} placeholder="e.g. John Smith" />
              <div className="grid sm:grid-cols-2 gap-4">
                <FormField label="Email *" type="email" value={form.email} onChange={(v) => update("email", v)} placeholder="john@acmeroofing.com" />
                <FormField label="Phone" type="tel" value={form.phone} onChange={(v) => update("phone", v)} placeholder="(555) 123-4567" />
              </div>
            </div>
          )}

          {/* Step 1: Online Presence */}
          {step === 1 && (
            <div className="space-y-5">
              <div>
                <h2 className="text-2xl font-bold text-mc-text-bright">Connect your online presence</h2>
                <p className="text-sm text-mc-text-dim mt-1">Enter the URLs we'll scan. Don't worry — you can skip any you don't have.</p>
              </div>
              <FormField label="Website URL" value={form.websiteUrl} onChange={(v) => update("websiteUrl", v)} placeholder="https://www.acmeroofing.com" />
              <FormField label="Google Business Profile" value={form.googleBusinessUrl} onChange={(v) => update("googleBusinessUrl", v)} placeholder="https://g.page/r/..." />
              <FormField label="Facebook Page" value={form.facebookUrl} onChange={(v) => update("facebookUrl", v)} placeholder="https://facebook.com/..." />
              <div className="grid sm:grid-cols-2 gap-4">
                <FormField label="Instagram" value={form.instagramUrl} onChange={(v) => update("instagramUrl", v)} placeholder="https://instagram.com/..." />
                <FormField label="TikTok" value={form.tiktokUrl} onChange={(v) => update("tiktokUrl", v)} placeholder="https://tiktok.com/..." />
              </div>
              <FormField label="YouTube Channel" value={form.youtubeUrl} onChange={(v) => update("youtubeUrl", v)} placeholder="https://youtube.com/..." />
            </div>
          )}

          {/* Step 2: Location & Services */}
          {step === 2 && (
            <div className="space-y-5">
              <div>
                <h2 className="text-2xl font-bold text-mc-text-bright">Where do you serve?</h2>
                <p className="text-sm text-mc-text-dim mt-1">Tell us about your service area and what you offer.</p>
              </div>
              <FormField label="City / Service area *" value={form.city} onChange={(v) => update("city", v)} placeholder="e.g. Portland, OR" />
              <div>
                <label className="block text-sm font-medium text-mc-text mb-1.5">Services offered *</label>
                <textarea
                  className="w-full rounded-xl border border-mc-border/40 bg-mc-card px-4 py-3 text-sm text-mc-text placeholder:text-mc-text-dim/40 focus:outline-none focus:border-mc-accent/50 focus:ring-1 focus:ring-mc-accent/20 transition-all min-h-[120px]"
                  value={form.services}
                  onChange={(e) => update("services", e.target.value)}
                  placeholder={"List the services you offer, one per line:\n• Roof repair & installation\n• Gutter cleaning\n• Storm damage restoration\n• Skylight installation"}
                />
              </div>
            </div>
          )}

          {/* Step 3: Competitors */}
          {step === 3 && (
            <div className="space-y-5">
              <div>
                <h2 className="text-2xl font-bold text-mc-text-bright">Who are your competitors?</h2>
                <p className="text-sm text-mc-text-dim mt-1">Add up to 5 competitors so we can track their moves.</p>
              </div>
              {form.competitors.map((comp, i) => (
                <div key={i} className="rounded-xl border border-mc-border/30 bg-mc-dark/40 p-4">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-semibold text-mc-text-dim uppercase tracking-wider">Competitor {i + 1}</span>
                    {form.competitors.length > 1 && (
                      <button onClick={() => removeCompetitor(i)} className="text-xs text-mc-red hover:text-mc-red/80 transition-colors">Remove</button>
                    )}
                  </div>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <input
                      className="w-full rounded-lg border border-mc-border/40 bg-mc-card px-3 py-2 text-sm text-mc-text placeholder:text-mc-text-dim/40 focus:outline-none focus:border-mc-accent/50 focus:ring-1 focus:ring-mc-accent/20 transition-all"
                      value={comp.name}
                      onChange={(e) => updateCompetitor(i, "name", e.target.value)}
                      placeholder="Business name"
                    />
                    <input
                      className="w-full rounded-lg border border-mc-border/40 bg-mc-card px-3 py-2 text-sm text-mc-text placeholder:text-mc-text-dim/40 focus:outline-none focus:border-mc-accent/50 focus:ring-1 focus:ring-mc-accent/20 transition-all"
                      value={comp.website}
                      onChange={(e) => updateCompetitor(i, "website", e.target.value)}
                      placeholder="Website URL"
                    />
                  </div>
                </div>
              ))}
              {form.competitors.length < 5 && (
                <button onClick={addCompetitor} className="flex items-center gap-2 text-sm text-mc-accent hover:text-mc-accent/80 transition-colors">
                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" /></svg>
                  Add competitor
                </button>
              )}
            </div>
          )}

          {/* Step 4: Launch */}
          {step === 4 && (
            <div className="text-center space-y-6">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-mc-accent/10 border border-mc-accent/30">
                <svg className="h-8 w-8 text-mc-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-mc-text-bright">Ready to launch your mission?</h2>
                <p className="text-sm text-mc-text-dim mt-2 max-w-md mx-auto">
                  We'll scan your online presence, analyze your competitors, and build your personalized Growth Score. Takes about 2 minutes.
                </p>
              </div>

              {/* Summary */}
              <div className="rounded-xl border border-mc-border/30 bg-mc-dark/40 p-4 text-left space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-mc-text-dim">Business</span><span className="text-mc-text">{form.businessName}</span></div>
                <div className="flex justify-between"><span className="text-mc-text-dim">Email</span><span className="text-mc-text">{form.email}</span></div>
                <div className="flex justify-between"><span className="text-mc-text-dim">City</span><span className="text-mc-text">{form.city}</span></div>
                <div className="flex justify-between"><span className="text-mc-text-dim">Competitors</span><span className="text-mc-text">{form.competitors.filter(c => c.name.trim()).length} added</span></div>
              </div>
            </div>
          )}

          {/* Navigation buttons */}
          <div className="mt-8 flex items-center justify-between">
            <button
              onClick={prevStep}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                step === 0 ? "invisible" : "border border-mc-border/40 text-mc-text-dim hover:text-mc-text hover:bg-mc-card"
              }`}
            >
              <span className="flex items-center gap-1.5">
                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" /></svg>
                Back
              </span>
            </button>

            {step < STEPS.length - 1 ? (
              <button
                onClick={nextStep}
                disabled={!canProceed()}
                className={`px-6 py-2.5 rounded-xl text-sm font-bold transition-all ${
                  canProceed()
                    ? "bg-mc-accent text-mc-darker hover:bg-mc-accent/90"
                    : "bg-mc-border/20 text-mc-text-dim/40 cursor-not-allowed"
                }`}
              >
                <span className="flex items-center gap-1.5">
                  Continue
                  <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" /></svg>
                </span>
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={submitting}
                className={`px-8 py-2.5 rounded-xl text-sm font-bold transition-all flex items-center gap-2 ${
                  submitting
                    ? "bg-mc-accent/50 text-mc-darker cursor-wait"
                    : "bg-mc-accent text-mc-darker hover:bg-mc-accent/90 glow"
                }`}
              >
                {submitting ? (
                  <>
                    <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                    Launching...
                  </>
                ) : (
                  <>
                    Launch Mission
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function FormField({ label, value, onChange, placeholder, type = "text" }: {
  label: string; value: string; onChange: (v: string) => void; placeholder?: string; type?: string;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-mc-text mb-1.5">{label}</label>
      <input
        type={type}
        className="w-full rounded-xl border border-mc-border/40 bg-mc-card px-4 py-3 text-sm text-mc-text placeholder:text-mc-text-dim/40 focus:outline-none focus:border-mc-accent/50 focus:ring-1 focus:ring-mc-accent/20 transition-all"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
    </div>
  );
}