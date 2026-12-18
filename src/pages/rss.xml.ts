import type { APIRoute } from 'astro';
import { loadDataset, readRootMarkdown, SITE_URL } from '../lib/dataset';

function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

interface ChangelogEntry {
  version: string;
  date: string;
  title: string;
  body: string;
}

function parseChangelog(markdown: string): ChangelogEntry[] {
  const sections = markdown.split(/^## /m).slice(1);
  return sections.map((block) => {
    const [firstLine, ...rest] = block.split('\n');
    const match = firstLine.match(/^\[([^\]]+)\]\s*[—-]\s*(\d{4}-\d{2}-\d{2})\s*[—-]\s*(.+)$/);
    return {
      version: match ? match[1].trim() : 'v1.0',
      date: match ? match[2].trim() : '2026-12-17',
      title: match ? match[3].trim() : firstLine.trim(),
      body: rest.join('\n').trim()
    };
  });
}

export const GET: APIRoute = () => {
  const dataset = loadDataset();
  const changelogMd = readRootMarkdown('CHANGELOG.md');
  const entries = parseChangelog(changelogMd);

  const itemsXml = entries
    .map((entry) => {
      const pubDate = new Date(`${entry.date}T12:00:00Z`).toUTCString();
      const itemLink = `${SITE_URL}/audit-log/#${entry.version.toLowerCase()}`;
      return `    <item>
      <title>${escapeXml(`${entry.version}: ${entry.title}`)}</title>
      <link>${escapeXml(itemLink)}</link>
      <guid isPermaLink="true">${escapeXml(itemLink)}</guid>
      <pubDate>${pubDate}</pubDate>
      <description>${escapeXml(entry.body)}</description>
    </item>`;
    })
    .join('\n');

  const lastBuildDate = new Date(`${dataset.as_of}T12:00:00Z`).toUTCString();
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Superhuman AI Frontier — Living Scoreboard &amp; Audit Log</title>
    <link>${SITE_URL}/</link>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />
    <description>Adversarial living scoreboard tracking the boundary of superhuman AI (${dataset.summary.fallen} Fallen, ${dataset.summary.unsolved} Unsolved as of ${dataset.as_of}).</description>
    <language>en-us</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
${itemsXml}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8'
    }
  });
};
