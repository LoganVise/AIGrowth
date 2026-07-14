export interface SeoCategory {
  name: string;
  score: number;
  maxScore: number;
  findings: string[];
  tasks: string[];
}

async function fetchHtml(url: string): Promise<{ html: string; status: number; duration: number }> {
  const start = Date.now();
  try {
    const resp = await fetch(url, {
      headers: { "User-Agent": "MissionCrew-Scanner/1.0" },
      redirect: "follow",
      signal: AbortSignal.timeout(15000),
    });
    const html = await resp.text();
    return { html, status: resp.status, duration: Date.now() - start };
  } catch {
    return { html: "", status: 0, duration: Date.now() - start };
  }
}

function extractMetaContent(html: string, name: string): string | null {
  const re1 = new RegExp(`<meta[^>]+name=["']${name}["'][^>]+content=["']([^"']*)["']`, "i");
  const m1 = html.match(re1);
  if (m1) return m1[1];
  const re2 = new RegExp(`<meta[^>]+property=["']${name}["'][^>]+content=["']([^"']*)["']`, "i");
  const m2 = html.match(re2);
  if (m2) return m2[1];
  const re3 = new RegExp(`<meta[^>]+content=["']([^"']*)["'][^>]+name=["']${name}["']`, "i");
  const m3 = html.match(re3);
  return m3 ? m3[1] : null;
}

function extractJsonLd(html: string): string[] {
  const results: string[] = [];
  const re = /<script[^>]+type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let match;
  while ((match = re.exec(html)) !== null) results.push(match[1].trim());
  return results;
}

function extractLinks(html: string, baseUrl: string): { href: string; isInternal: boolean }[] {
  const links: { href: string; isInternal: boolean }[] = [];
  const re = /<a[^>]+href=["']([^"']+)["']/gi;
  let match;
  const base = new URL(baseUrl);
  while ((match = re.exec(html)) !== null) {
    let href = match[1];
    if (href.startsWith("#") || href.startsWith("javascript:") || href.startsWith("mailto:") || href.startsWith("tel:")) continue;
    try {
      const resolved = new URL(href, baseUrl);
      links.push({ href: resolved.href, isInternal: resolved.hostname === base.hostname });
    } catch {}
  }
  return links;
}

function extractImages(html: string): { src: string; alt: string }[] {
  const images: { src: string; alt: string }[] = [];
  const re = /<img[^>]*>/gi;
  let match;
  while ((match = re.exec(html)) !== null) {
    const srcMatch = match[0].match(/src\s*=\s*["']([^"']+)["']/i);
    const altMatch = match[0].match(/alt\s*=\s*["']([^"']*)["']/i);
    if (srcMatch) images.push({ src: srcMatch[1], alt: altMatch ? altMatch[1] : "" });
  }
  return images;
}

function extractH1Content(html: string): string[] {
  const contents: string[] = [];
  const re = /<h1[^>]*>([^<]*)<\/h1>/gi;
  let match;
  while ((match = re.exec(html)) !== null) contents.push(match[1].trim());
  return contents;
}

export async function scanWebsite(url: string): Promise<{
  categories: SeoCategory[];
  overallScore: number;
  totalTasks: string[];
  pageTitle: string;
  metaDescription: string;
  h1Count: number;
  h1Contents: string[];
  schemaTypes: string[];
  hasFaqSchema: boolean;
  hasLocalBusinessSchema: boolean;
  hasOgTitle: boolean;
  hasOgDescription: boolean;
  hasOgImage: boolean;
  totalInternalLinks: number;
  brokenLinks: string[];
  imagesTotal: number;
  imagesWithoutAlt: number;
  loadSpeedMs: number;
  httpStatus: number;
  wordCount: number;
}> {
  const { html, status, duration } = await fetchHtml(url);
  const categories: SeoCategory[] = [];
  const totalTasks: string[] = [];

  if (status !== 200 || !html) {
    return {
      categories: [{ name: "Website Status", score: 0, maxScore: 100, findings: [`HTTP ${status || "unreachable"}: Could not load website`], tasks: ["Verify the website URL is correct and the site is online"] }],
      overallScore: 0, totalTasks: ["Verify the website URL is correct and the site is online"],
      pageTitle: "", metaDescription: "", h1Count: 0, h1Contents: [],
      schemaTypes: [], hasFaqSchema: false, hasLocalBusinessSchema: false,
      hasOgTitle: false, hasOgDescription: false, hasOgImage: false,
      totalInternalLinks: 0, brokenLinks: [], imagesTotal: 0, imagesWithoutAlt: 0,
      loadSpeedMs: duration, httpStatus: status, wordCount: 0,
    };
  }

  // 1. Page Title
  const titleMatch = html.match(/<title[^>]*>([^<]*)<\/title>/i);
  const pageTitle = titleMatch ? titleMatch[1].trim() : "";
  const titleScore = pageTitle.length >= 30 && pageTitle.length <= 60 ? 100 : pageTitle.length > 0 ? 50 : 0;
  const titleTasks: string[] = [];
  if (!pageTitle) titleTasks.push("Add a <title> tag to your homepage");
  else if (pageTitle.length < 30) titleTasks.push(`Page title is too short (${pageTitle.length} chars). Aim for 30-60 characters.`);
  else if (pageTitle.length > 60) titleTasks.push(`Page title is too long (${pageTitle.length} chars). Aim for under 60 characters.`);
  categories.push({ name: "Page Title", score: titleScore, maxScore: 100, findings: pageTitle ? [`Title: "${pageTitle}" (${pageTitle.length} chars)`] : ["No <title> found"], tasks: titleTasks });
  totalTasks.push(...titleTasks);

  // 2. Meta Description
  const metaDescription = extractMetaContent(html, "description") || "";
  const metaScore = metaDescription.length >= 120 && metaDescription.length <= 158 ? 100 : metaDescription.length > 0 ? 50 : 0;
  const metaTasks: string[] = [];
  if (!metaDescription) metaTasks.push("Add a meta description tag with 120-158 characters");
  else if (metaDescription.length < 120) metaTasks.push(`Meta description is too short (${metaDescription.length} chars). Aim for 120-158 characters.`);
  else if (metaDescription.length > 158) metaTasks.push(`Meta description is too long (${metaDescription.length} chars). Aim for under 158 characters.`);
  categories.push({ name: "Meta Description", score: metaScore, maxScore: 100, findings: metaDescription ? [`Meta: "${metaDescription.substring(0, 70)}..." (${metaDescription.length} chars)`] : ["No meta description found"], tasks: metaTasks });
  totalTasks.push(...metaTasks);

  // 3. H1 Tags
  const h1Contents = extractH1Content(html);
  const h1Count = h1Contents.length;
  const h1Score = h1Count === 1 ? 100 : h1Count === 0 ? 0 : 50;
  const h1Tasks: string[] = [];
  if (h1Count === 0) h1Tasks.push("Add an H1 heading tag to your homepage");
  else if (h1Count > 1) h1Tasks.push(`Page has ${h1Count} H1 tags. Use exactly one per page.`);
  categories.push({ name: "Heading Structure", score: h1Score, maxScore: 100, findings: h1Count > 0 ? [`${h1Count} H1 tag(s)`] : ["No H1 tags"], tasks: h1Tasks });
  totalTasks.push(...h1Tasks);

  // 4. Schema Markup
  const jsonLdBlocks = extractJsonLd(html);
  const schemaTypes: string[] = [];
  jsonLdBlocks.forEach((block) => {
    const typeMatch = block.match(/"@type"\s*:\s*"([^"]+)"/);
    if (typeMatch && !schemaTypes.includes(typeMatch[1])) schemaTypes.push(typeMatch[1]);
  });
  const hasFaqSchema = jsonLdBlocks.some((b) => b.includes("FAQ") || b.includes("Question"));
  const hasLocalBusinessSchema = schemaTypes.some((t) => t.includes("LocalBusiness"));
  const schemaScore = jsonLdBlocks.length > 0 ? (hasLocalBusinessSchema ? 100 : 70) : 0;
  const schemaTasks: string[] = [];
  if (jsonLdBlocks.length === 0) schemaTasks.push("Add structured data (JSON-LD schema markup) for your business");
  if (!hasLocalBusinessSchema) schemaTasks.push("Add LocalBusiness schema markup for better local SEO");
  if (!hasFaqSchema) schemaTasks.push("Add FAQ schema markup to capture featured snippets in search results");
  categories.push({ name: "Schema Markup", score: schemaScore, maxScore: 100, findings: jsonLdBlocks.length > 0 ? [`${jsonLdBlocks.length} JSON-LD block(s) with ${schemaTypes.length} type(s)`] : ["No structured data found"], tasks: schemaTasks });
  totalTasks.push(...schemaTasks);

  // 5. Open Graph Tags
  const ogTitle = extractMetaContent(html, "og:title");
  const ogDescription = extractMetaContent(html, "og:description");
  const ogImage = extractMetaContent(html, "og:image");
  const hasOgTitle = !!ogTitle;
  const hasOgDescription = !!ogDescription;
  const hasOgImage = !!ogImage;
  const ogScore = ((hasOgTitle ? 1 : 0) + (hasOgDescription ? 1 : 0) + (hasOgImage ? 1 : 0)) / 3 * 100;
  const ogTasks: string[] = [];
  if (!hasOgTitle) ogTasks.push("Add Open Graph title (og:title) for better social sharing");
  if (!hasOgDescription) ogTasks.push("Add Open Graph description (og:description)");
  if (!hasOgImage) ogTasks.push("Add Open Graph image (og:image) for rich link previews");
  categories.push({ name: "Social Tags", score: Math.round(ogScore), maxScore: 100, findings: [`og:title: ${hasOgTitle ? "✓" : "✗"}, og:desc: ${hasOgDescription ? "✓" : "✗"}, og:image: ${hasOgImage ? "✓" : "✗"}`], tasks: ogTasks });
  totalTasks.push(...ogTasks);

  // 6. Internal Links & Broken Links
  const links = extractLinks(html, url);
  const internalLinks = links.filter((l) => l.isInternal);
  const totalInternalLinks = internalLinks.length;
  // Check a sample of internal links for broken status
  const brokenLinks: string[] = [];
  const sampleLinks = internalLinks.slice(0, 10);
  const results = await Promise.allSettled(
    sampleLinks.map(async (link) => {
      try {
        const r = await fetch(link.href, { method: "HEAD", signal: AbortSignal.timeout(3000) });
        if (r.status >= 400) brokenLinks.push(link.href);
      } catch {
        brokenLinks.push(link.href);
      }
    })
  );
  const linkScore = brokenLinks.length === 0 ? (totalInternalLinks >= 5 ? 100 : 70) : 30;
  const linkTasks: string[] = [];
  if (brokenLinks.length > 0) linkTasks.push(`Fix ${brokenLinks.length} broken internal link(s)`);
  if (totalInternalLinks < 3) linkTasks.push("Add more internal links to help navigation and SEO");
  categories.push({ name: "Internal Links", score: linkScore, maxScore: 100, findings: [`${totalInternalLinks} internal link(s), ${brokenLinks.length} broken`], tasks: linkTasks });
  totalTasks.push(...linkTasks);

  // 7. Image Alt Text
  const images = extractImages(html);
  const imagesTotal = images.length;
  const imagesWithoutAlt = images.filter((img) => !img.alt).length;
  const imgScore = imagesTotal > 0 ? Math.round(((imagesTotal - imagesWithoutAlt) / imagesTotal) * 100) : 100;
  const imgTasks: string[] = [];
  if (imagesWithoutAlt > 0) imgTasks.push(`Add alt text to ${imagesWithoutAlt} image(s) missing it`);
  categories.push({ name: "Image Optimization", score: imgScore, maxScore: 100, findings: [`${imagesTotal} image(s), ${imagesWithoutAlt} without alt text`], tasks: imgTasks });
  totalTasks.push(...imgTasks);

  // 8. Page Load Speed
  const loadSpeedMs = duration;
  const speedScore = loadSpeedMs < 1000 ? 100 : loadSpeedMs < 2000 ? 80 : loadSpeedMs < 3000 ? 60 : loadSpeedMs < 5000 ? 30 : 0;
  const speedTasks: string[] = [];
  if (loadSpeedMs > 2000) speedTasks.push(`Page loads in ${loadSpeedMs}ms. Optimize for under 2 seconds (compress images, enable caching, minify CSS/JS).`);
  categories.push({ name: "Page Speed", score: speedScore, maxScore: 100, findings: [`Loaded in ${loadSpeedMs}ms (HTTP ${status})`], tasks: speedTasks });
  totalTasks.push(...speedTasks);

  // 9. Content Quality (word count estimate)
  const bodyMatch = html.match(/<body[^>]*>([\s\S]*)<\/body>/i);
  const bodyText = bodyMatch ? bodyMatch[1].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ") : "";
  const wordCount = bodyText.split(" ").filter((w) => w.length > 0).length;
  const contentScore = wordCount >= 300 ? 100 : wordCount >= 100 ? 60 : 30;
  const contentTasks: string[] = [];
  if (wordCount < 300) contentTasks.push(`Homepage has only ~${wordCount} words. Aim for at least 300 words of quality content.`);
  categories.push({ name: "Content Quality", score: contentScore, maxScore: 100, findings: [`~${wordCount} words of body content`], tasks: contentTasks });
  totalTasks.push(...contentTasks);

  // Overall Score - weighted average
  const weights = [1, 1, 1, 1.5, 0.8, 0.8, 0.5, 1, 1]; // schema & links weighted more
  let weightedSum = 0;
  let weightTotal = 0;
  categories.forEach((cat, i) => {
    const w = weights[i] || 1;
    weightedSum += (cat.score / cat.maxScore) * w * 100;
    weightTotal += w;
  });
  const overallScore = weightTotal > 0 ? Math.round(weightedSum / weightTotal) : 0;

  return {
    categories, overallScore, totalTasks,
    pageTitle, metaDescription, h1Count, h1Contents,
    schemaTypes, hasFaqSchema, hasLocalBusinessSchema,
    hasOgTitle, hasOgDescription, hasOgImage,
    totalInternalLinks, brokenLinks,
    imagesTotal, imagesWithoutAlt,
    loadSpeedMs, httpStatus: status, wordCount,
  };
}
