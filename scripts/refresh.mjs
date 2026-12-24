#!/usr/bin/env node
// Re-runs all 20 live scans against https://eaapulse.com/api/check
const DOMAINS = [
  "stripe.com",
  "cloudflare.com",
  "github.com",
  "vercel.com",
  "shopify.com",
  "linear.app",
  "notion.so",
  "figma.com",
  "supabase.com",
  "resend.com",
  "sentry.io",
  "posthog.com",
  "datadoghq.com",
  "twilio.com",
  "atlassian.com",
  "gitlab.com",
  "netlify.com",
  "digitalocean.com",
  "hubspot.com",
  "intercom.com"
];
const rows = [];
for (const d of DOMAINS) {
  const res = await fetch('https://eaapulse.com/api/check?url=https://' + d);
  if (!res.ok) throw new Error(d + ': HTTP ' + res.status);
  const j = await res.json();
  rows.push({
    domain: d,
    url: j.url,
    checked_at: j.checked_at,
    score: j.score,
    grade: j.grade,
    band: j.band,
    checks_passed: j.checks_passed,
    checks_total: j.checks_total,
    critical: j.counts?.critical ?? 0,
    serious: j.counts?.serious ?? 0,
    moderate: j.counts?.moderate ?? 0,
    minor: j.counts?.minor ?? 0,
  });
}
rows.sort((a, b) => b.score - a.score || a.domain.localeCompare(b.domain));
console.log(JSON.stringify({ snapshot_utc: new Date().toISOString(), count: rows.length, rows }, null, 2));
