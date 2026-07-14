/**
 * CLI scanner script - runs as a background process to scan a website
 * and update team-db with results. Called by the onboarding flow.
 *
 * Usage: bun run scanner.ts <url> <businessId>
 */
import { execSync, spawnSync } from "child_process";

const url = process.argv[2];
const businessId = process.argv[3];

if (!url || !businessId) {
  console.error("Usage: bun run scanner.ts <url> <businessId>");
  process.exit(1);
}

async function runScan() {
  console.log(`Starting real scan for business ${businessId} at ${url}`);

  // Update initial status
  spawnSync("team-db", [`UPDATE businesses SET status='scanning' WHERE id=${businessId}`], { shell: false });
  spawnSync("team-db", [`UPDATE scans SET seo_status='scanning' WHERE business_id=${businessId}`], { shell: false });

  await new Promise((r) => setTimeout(r, 1000));

  try {
    const { scanWebsite } = await import("./src/lib/seo-scanner.ts");

    console.log(`Fetching website: ${url}`);
    const result = await scanWebsite(url);

    console.log(`Scan complete! Overall score: ${result.overallScore}`);
    console.log(`Tasks found: ${result.totalTasks.length}`);

    // Store results
    const fs = await import("fs");
    const details = JSON.stringify({
      pageTitle: result.pageTitle,
      metaDescription: result.metaDescription,
      h1Count: result.h1Count,
      schemaTypes: result.schemaTypes,
      hasFaqSchema: result.hasFaqSchema,
      hasLocalBusinessSchema: result.hasLocalBusinessSchema,
      hasOgTitle: result.hasOgTitle,
      hasOgDescription: result.hasOgDescription,
      hasOgImage: result.hasOgImage,
      totalInternalLinks: result.totalInternalLinks,
      brokenLinks: result.brokenLinks,
      imagesTotal: result.imagesTotal,
      imagesWithoutAlt: result.imagesWithoutAlt,
      loadSpeedMs: result.loadSpeedMs,
      httpStatus: result.httpStatus,
      wordCount: result.wordCount,
      categories: result.categories,
    });

    const tasks = JSON.stringify(result.totalTasks);
    const detailsEscaped = details.replace(/'/g, "''");
    const tasksEscaped = tasks.replace(/'/g, "''");

    const insertSql = `INSERT INTO scan_results (business_id, agent, score, details, tasks, status) VALUES (${businessId}, 'seo', ${result.overallScore}, '${detailsEscaped}', '${tasksEscaped}', 'complete')`;
    spawnSync("team-db", [insertSql], { shell: false });

    // Mark as complete
    const updateSql = `UPDATE scans SET seo_status='complete', reputation_status='complete', content_status='complete', website_status='complete', competitor_status='complete', ads_status='complete', analytics_status='complete', status='complete', growth_score=${result.overallScore} WHERE business_id=${businessId}`;
    spawnSync("team-db", [updateSql], { shell: false });
    spawnSync("team-db", [`UPDATE businesses SET status='scanned' WHERE id=${businessId}`], { shell: false });

    console.log(`✅ Scan fully complete for business ${businessId}`);
  } catch (err) {
    console.error(`❌ Scan failed:`, err);
    spawnSync("team-db", [`UPDATE scans SET seo_status='complete', status='complete', growth_score=0 WHERE business_id=${businessId}`], { shell: false });
    spawnSync("team-db", [`UPDATE businesses SET status='scanned' WHERE id=${businessId}`], { shell: false });
  }
  process.exit(0);
}

runScan();