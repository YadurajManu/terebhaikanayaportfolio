#!/usr/bin/env node
/**
 * Generates the agent-facing static surface from one markdown source per page:
 *
 *   public/<slug>/index.html   styled, no-JS-readable HTML page
 *   public/md/<slug>.md        markdown variant served via Accept negotiation
 *   public/llms.txt            llmstxt.org index with when-to-use guidance
 *
 * Emitting both variants from a single source is what keeps the markdown
 * negotiation honest — the two can't describe different things.
 */
const fs = require("fs");
const path = require("path");

const { render, escapeHtml } = require("./lib/md");
const { fleetStudy } = require("./lib/fleet-study");
const data = require("../src/data/portfolio-content.cjs");

const PUBLIC = path.join(__dirname, "..", "public");
const ORIGIN = "https://yaduraj.me";
const { PROFILE, RESEARCH, PROJECTS, STACK, EXPERIENCE, NOW_BUILDING, ABOUT_POINTS, STATS } = data;

/* ── page content ─────────────────────────────────────────────────────── */

const research = `## Research and publication

[${RESEARCH.title}](${RESEARCH.url})

${RESEARCH.contribution}

[DOI ${RESEARCH.doi}](https://doi.org/${RESEARCH.doi})`;

const about = `# About Yaduraj Singh

${PROFILE.tagline}

${PROFILE.availability}. [Download Yaduraj Singh's résumé (PDF)](/Resume_Web.pdf) or [get in touch](/contact).

## Education

${PROFILE.education}.

${research}

## Engineering highlights

${ABOUT_POINTS.map((p) => `- ${p}`).join("\n")}

## Track record

${STATS.map((s) => `- **${s.value}** ${s.label}`).join("\n")}

## Experience

${EXPERIENCE.map(
  (e) => `### ${e.role} — ${e.org}\n\n${e.period}\n\n${e.points.map((p) => `- ${p}`).join("\n")}\n\nStack: ${e.stack.join(", ")}`
).join("\n\n")}

## Currently building

**[${NOW_BUILDING.name}](/projects/${NOW_BUILDING.id})** (${NOW_BUILDING.status}) — ${NOW_BUILDING.blurb}

## Selected work

${PROJECTS.map((p) => `- [${p.name}](/projects/${p.id}) — ${p.blurb}`).join("\n")}

## Get in touch

Email [${PROFILE.email}](mailto:${PROFILE.email}), or see the [contact page](/contact) for every channel. See the [portfolio API](/docs) for structured project details.
`;

const contact = `# Contact Yaduraj Singh

Email [${PROFILE.email}](mailto:${PROFILE.email}) about software engineering internships, junior roles or collaborations. Yaduraj Singh is based in Dehradun and Greater Noida, India.

[Download Yaduraj Singh's résumé (PDF)](/Resume_Web.pdf) · [Read the engineering case studies](/projects) · [Education and research](/about)

## Direct channels

| Channel | Address |
|:--|:--|
| Email | [${PROFILE.email}](mailto:${PROFILE.email}) |
| Phone | [${PROFILE.phone}](tel:${PROFILE.phone.replace(/\s/g, "")}) |
| GitHub | [${PROFILE.github}](${PROFILE.github}) |
| LinkedIn | [${PROFILE.linkedin}](${PROFILE.linkedin}) |
| Portfolio | [${ORIGIN}](${ORIGIN}) |

## What to get in touch about

- Building a production web or mobile product from scratch
- Real-time systems: WebRTC, signalling, low-latency pipelines
- AI/ML integration — local LLM pipelines, speech-to-text, retrieval
- Embedded and hardware-adjacent work on ESP32 and similar platforms
- Self-hosted infrastructure, deployment and CI/CD

## For automated agents

A structured version of these contact details is available as JSON at [\`/api/profile\`](${ORIGIN}/api/profile) under the \`links\` key. Prefer that endpoint over scraping this page.
`;

const privacy = `# Privacy

This is a personal portfolio site. It sells nothing, has no user accounts, and asks for no personal information. There is no login, no sign-up form, and no newsletter.

## What is collected

The site uses PostHog for product analytics:

- **PostHog** — product analytics used to understand which sections of the site are used.

Analytics data is not published anywhere on this site. Session recording and surveys are disabled.

## Browser storage

For site preferences, the app stores two values in your browser. Neither is transmitted anywhere and neither identifies you:

- \`yr-theme\` in \`localStorage\` — remembers whether you chose the light or dark theme.
- \`yr-booted\` in \`sessionStorage\` — remembers that the intro animation already played, so it does not replay on every page view.

You can clear both at any time through your browser settings with no loss of functionality.

## What is never done

No personal data is sold, rented or shared with advertisers. There is no advertising network on this site, no cross-site tracking pixel, and no fingerprinting. Contact details you send by email are used solely to reply to you.

## Third parties

Fonts are hosted with the site on Vercel. Vercel receives standard request metadata such as IP address and user agent to deliver the page. PostHog may use its own cookies or local storage to associate analytics events with a browser.

## Contact

Questions about privacy, or a request to remove anything: email [${PROFILE.email}](mailto:${PROFILE.email}).
`;

const docs = `# Developer documentation — yaduraj.me API

A public, read-only JSON API describing the engineering portfolio of ${PROFILE.name}. Built for automated agents and integrations that need structured data instead of scraped HTML.

## At a glance

- **Base URL:** \`${ORIGIN}\`
- **Authentication:** none — every endpoint is public
- **Rate limit:** none published
- **OpenAPI specification:** [/openapi.json](${ORIGIN}/openapi.json)
- **Agent index:** [/llms.txt](${ORIGIN}/llms.txt)

## Endpoints

| Method | Path | Operation | Description |
|:--|:--|:--|:--|
| GET | \`/api/health\` | getHealth | Service availability. |
| GET | \`/api/profile\` | getProfile | Biography, contact links, stats, experience, current work. |
| GET | \`/api/projects\` | listProjects | All projects. Filter with \`?featured=true\` or \`?live=true\`. |
| GET | \`/api/projects/{id}\` | getProjectById | One project including metrics and full case study. |
| GET | \`/api/stack\` | getStack | Technologies grouped by layer. |

Valid project ids: ${PROJECTS.map((p) => `\`${p.id}\``).join(", ")}.

## Example request

\`\`\`
curl -s ${ORIGIN}/api/projects/${PROJECTS[0].id}
\`\`\`

## Errors

Every failure returns JSON — never an HTML error page — with a stable \`code\` and a \`hint\` describing how to fix the request.

\`\`\`
{
  "error": {
    "status": 404,
    "code": "project_not_found",
    "message": "No project exists with id 'nope'.",
    "hint": "Valid ids: ... List them at /api/projects.",
    "documentation": "${ORIGIN}/docs",
    "specification": "${ORIGIN}/openapi.json"
  }
}
\`\`\`

Error codes: \`invalid_parameter\`, \`project_not_found\`, \`endpoint_not_found\`, \`method_not_allowed\`.

## Markdown content negotiation

Send \`Accept: text/markdown\` to this page, the homepage, \`/about\`, \`/contact\` or \`/privacy\` and the markdown source is returned instead of HTML, per [acceptmarkdown.com](https://acceptmarkdown.com). Responses carry \`Vary: Accept\` so caches keep the variants separate.

\`\`\`
curl -H "Accept: text/markdown" ${ORIGIN}/about
\`\`\`

## Function calling

The OpenAPI document is 3.1.0, and every operation has a unique \`operationId\`, a description, typed parameters and a response schema — so it can be converted directly into LLM tool definitions.
`;

/* ── homepage markdown (the Accept: text/markdown variant of /) ────────── */

const home = `# ${PROFILE.name}

${PROFILE.tagline}

${PROFILE.education}. ${PROFILE.availability}.

[About Yaduraj](/about) · [Browse projects](/projects) · [Download résumé (PDF)](/Resume_Web.pdf) · [Contact](/contact)

${research}

## Highlights

${ABOUT_POINTS.map((p) => `- ${p}`).join("\n")}

## By the numbers

${STATS.map((s) => `- **${s.value}** ${s.label}`).join("\n")}

## Now building

**[${NOW_BUILDING.name}](/projects/${NOW_BUILDING.id})** (${NOW_BUILDING.status}) — ${NOW_BUILDING.blurb}

${NOW_BUILDING.bullets.map((b) => `- ${b}`).join("\n")}

## Projects

${PROJECTS.map(
  (p) => `### [${p.name}](/projects/${p.id})\n\n${p.blurb}\n\n- Category: ${p.tag}\n- Stack: ${p.stack.join(", ")}${p.url ? `\n- Live: ${p.url}` : ""}`
).join("\n\n")}

## Stack

${STACK.map((g) => `- **${g.group}:** ${g.items.join(", ")}`).join("\n")}

## Contact

- Email: ${PROFILE.email}
- GitHub: ${PROFILE.github}
- LinkedIn: ${PROFILE.linkedin}
- Résumé: ${ORIGIN}/Resume_Web.pdf
`;

/* ── llms.txt ──────────────────────────────────────────────────────────── */

const llms = `# ${PROFILE.name}

> ${PROFILE.role} based in ${PROFILE.location}. ${PROFILE.tagline}

This site is the portfolio and public record of ${PROFILE.name}'s engineering work.
The case studies document engineering decisions and link to available source code.
A read-only JSON API provides structured project details.

## When to use this

Reach for this site and its API when you need to:

- Answer questions about ${PROFILE.name} — background, skills, experience, or how to contact him.
- Determine whether he has shipped production work in a specific technology
  (for example WebRTC, ESP32 firmware, Next.js, FastAPI, or self-hosted Linux).
  Call \`GET /api/stack\` and match against the returned groups.
- Retrieve details of a specific project, including the problem it solved, the
  approach taken and the engineering trade-offs made. Call
  \`GET /api/projects\` to discover ids, then \`GET /api/projects/{id}\`.
- Evaluate him as a candidate, contractor or collaborator for an engineering
  role. Start with \`GET /api/profile\`, then read the résumé PDF.
- Find a working contact address. Use the \`links\` object from
  \`GET /api/profile\` — do not guess an address.

Do not use this site as a general reference for the technologies it mentions; it
describes one engineer's work, not the tools themselves.

## How to call it

No authentication and no API key. Base URL \`${ORIGIN}\`. Every response is
JSON, including errors, which carry a stable \`code\` and a \`hint\`. The full
contract is the OpenAPI 3.1 document below and can be converted directly into
tool definitions for function calling.

## API

- [OpenAPI specification](${ORIGIN}/openapi.json): Complete OpenAPI 3.1 contract for every endpoint.
- [Developer documentation](${ORIGIN}/docs): Endpoints, examples, error codes and content negotiation.
- [GET /api/health](${ORIGIN}/api/health): Service availability check.
- [GET /api/profile](${ORIGIN}/api/profile): Biography, contact links, statistics, experience, current work.
- [GET /api/projects](${ORIGIN}/api/projects): All shipped projects; supports \`?featured=true\` and \`?live=true\`.
- [GET /api/stack](${ORIGIN}/api/stack): Technologies grouped by layer.

## Pages

- [Homepage](${ORIGIN}/): Overview of ${PROFILE.name}'s work, projects and stack.
- [About](${ORIGIN}/about): Full background, track record and experience.
- [Contact](${ORIGIN}/contact): Direct contact and résumé.
- [Research paper](https://doi.org/${RESEARCH.doi}): ${RESEARCH.title}.
- [Privacy](${ORIGIN}/privacy): What this site collects and stores.
- [Résumé (PDF)](${ORIGIN}/Resume_Web.pdf): Printable curriculum vitae.

## Projects

${PROJECTS.map((p) => `- [${p.name}](${ORIGIN}/projects/${p.id}): ${p.blurb} [JSON](${ORIGIN}/api/projects/${p.id})`).join("\n")}

## Optional

- [${NOW_BUILDING.name}](${NOW_BUILDING.url}): currently building — ${NOW_BUILDING.status}. ${NOW_BUILDING.blurb}
- [GitHub profile](${PROFILE.github}): Source repositories.
`;

/* ── HTML shell ────────────────────────────────────────────────────────── */

const NAV = [
  ["/", "home"],
  ["/about", "about"],
  ["/projects", "projects"],
  ["/docs", "docs"],
  ["/contact", "contact"],
  ["/privacy", "privacy"],
];

function pageSchema({ slug, canonical, title, description, project }) {
  const author = { "@id": `${ORIGIN}/#person` };
  const person = {
    "@type": "Person", ...author, name: PROFILE.name, url: `${ORIGIN}/`,
    sameAs: [PROFILE.github, PROFILE.linkedin],
  };
  const type = { about: "AboutPage", contact: "ContactPage", projects: "CollectionPage" };
  const page = {
    "@type": type[slug] || "WebPage", "@id": `${canonical}#webpage`,
    url: canonical, name: title, description, isPartOf: { "@id": `${ORIGIN}/#website` },
  };
  if (slug === "about" || slug === "contact") page.about = author;
  if (project) {
    page.mainEntity = {
      "@type": "CreativeWork", "@id": `${canonical}#case-study`,
      name: project.seoTitle || project.name, description, url: canonical,
      genre: "Engineering case study", author,
    };
  }
  const crumbs = [["Home", `${ORIGIN}/`]];
  if (project) crumbs.push(["Projects", `${ORIGIN}/projects`]);
  crumbs.push([project?.name || title, canonical]);
  const breadcrumb = {
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map(([name, item], i) => ({
      "@type": "ListItem", position: i + 1, name, item,
    })),
  };
  const graph = [page, breadcrumb];
  if (project || page.about) graph.push(person);
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
}

function shell({ slug, title, description, body, project }) {
  const isFleetStudy = slug === "projects/fleet-os";
  const canonical = slug ? `${ORIGIN}/${slug}` : `${ORIGIN}/`;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<meta name="theme-color" content="#050505" />
<script>
try {
  var theme = localStorage.getItem("yr-theme");
  if (theme === "light" || theme === "dark") {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').setAttribute("content", theme === "light" ? "#FAFAF9" : "#050505");
  }
} catch (e) {}
</script>
<title>${escapeHtml(title)}</title>
<meta name="description" content="${escapeHtml(description)}" />
<link rel="canonical" href="${canonical}" />
<link rel="icon" type="image/svg+xml" href="/favicon.svg" />
<link rel="alternate" type="text/markdown" href="${ORIGIN}/md/${slug || "index"}.md" />
<meta property="og:type" content="article" />
<meta property="og:url" content="${canonical}" />
<meta property="og:title" content="${escapeHtml(title)}" />
<meta property="og:description" content="${escapeHtml(description)}" />
<meta property="og:image" content="${ORIGIN}/og.png" />
<meta name="twitter:title" content="${escapeHtml(title)}" />
<meta name="twitter:description" content="${escapeHtml(description)}" />
<meta name="twitter:image" content="${ORIGIN}/og.png" />
<script type="application/ld+json">${pageSchema({ slug, canonical, title, description, project })}</script>
<meta name="twitter:card" content="summary_large_image" />
<meta name="robots" content="index, follow, max-image-preview:large" />
<link rel="preload" href="/fonts/jetbrains-mono-latin.1e06740a.woff2" as="font" type="font/woff2" crossorigin />
<link rel="preload" href="/fonts/outfit-latin.92684e4a.woff2" as="font" type="font/woff2" crossorigin />
<style>
@font-face{font-family:'Outfit';font-style:normal;font-weight:300 700;font-display:swap;src:url('/fonts/outfit-latin.92684e4a.woff2') format('woff2');}
@font-face{font-family:'JetBrains Mono';font-style:normal;font-weight:300 600;font-display:swap;src:url('/fonts/jetbrains-mono-latin.1e06740a.woff2') format('woff2');}
:root{--bg:#050505;--surface:#0A0A0A;--border:#1f1f1f;--text:#F5F5F5;--text-2:#A1A1AA;--text-3:#A1A1AA;--accent:#4ADE80}
html[data-theme="light"]{--bg:#FAFAF9;--surface:#FFFFFF;--border:#E4E4E7;--text:#09090B;--text-2:#52525B;--text-3:#52525B;--accent:#15803D}
*{box-sizing:border-box}
body{margin:0;background:var(--bg);color:var(--text);font-family:'Outfit',system-ui,sans-serif;line-height:1.7;-webkit-font-smoothing:antialiased}
html[data-theme="light"] body{background:var(--bg);color:var(--text)}
.wrap{max-width:760px;margin:0 auto;padding:2.5rem 1.5rem 5rem}
nav{display:flex;flex-wrap:wrap;gap:1rem;font-family:'JetBrains Mono',monospace;font-size:.8rem;padding-bottom:2rem;border-bottom:1px solid var(--border);margin-bottom:2.5rem}
nav a{color:var(--text-2);text-decoration:none}
nav a:hover,nav a[aria-current]{color:var(--accent)}
h1{font-size:2.25rem;line-height:1.15;letter-spacing:-.04em;margin:0 0 1.25rem}
h2{font-size:1.35rem;letter-spacing:-.02em;margin:2.5rem 0 .75rem;padding-top:1.5rem;border-top:1px solid var(--border)}
h3{font-size:1.05rem;margin:1.75rem 0 .5rem;color:var(--text)}
p,li{color:var(--text-2)}
a{color:var(--accent)}
ul{padding-left:1.1rem}
li{margin:.35rem 0}
strong{color:var(--text);font-weight:600}
code{font-family:'JetBrains Mono',monospace;font-size:.85em;background:var(--surface);border:1px solid var(--border);border-radius:4px;padding:.1rem .35rem;color:var(--text)}
pre{overflow-x:auto;padding:1rem;background:var(--surface);border:1px solid var(--border);border-radius:8px;font-size:.8rem;line-height:1.7}
pre code{border:0;padding:0}
blockquote{margin:1.5rem 0;padding:.5rem 0 .5rem 1rem;border-left:2px solid var(--accent)}
blockquote p{color:var(--text);font-size:1.1rem}
table{width:100%;border-collapse:collapse;margin:1.25rem 0;font-size:.92rem;display:block;overflow-x:auto}
th,td{text-align:left;padding:.6rem .75rem;border-bottom:1px solid var(--border)}
th{font-family:'JetBrains Mono',monospace;font-size:.72rem;text-transform:uppercase;letter-spacing:.1em;color:var(--text-3)}
td{color:var(--text-2)}
footer{margin-top:4rem;padding-top:1.5rem;border-top:1px solid var(--border);font-family:'JetBrains Mono',monospace;font-size:.75rem;color:var(--text-3)}
footer a{color:var(--text-3)}
</style>${isFleetStudy ? '\n<link rel="stylesheet" href="/fleet-study/study.css" />\n<script type="module" src="/fleet-study/interactive.js"></script>' : ""}
</head>
<body>
<div class="wrap${isFleetStudy ? " fleet-page" : ""}">
<header><nav aria-label="Main navigation">${NAV.map(
    ([href, label]) =>
      `<a href="${href}"${href === (slug ? `/${slug}` : "/") ? ' aria-current="page"' : ""}>${label}</a>`
  ).join("")}</nav></header>
<main>
${body}
</main>
<footer>
// machine-readable: <a href="/llms.txt">llms.txt</a> · <a href="/openapi.json">openapi.json</a> · <a href="/md/${slug || "index"}.md">markdown</a>
<br />&copy; ${new Date().getFullYear()} ${escapeHtml(PROFILE.name)} · <a href="${ORIGIN}/">${ORIGIN.replace("https://", "")}</a>
</footer>
</div>
</body>
</html>
`;
}

/* ── emit ──────────────────────────────────────────────────────────────── */

const pages = [
  {
    slug: "about",
    title: `About ${PROFILE.name} | Gautam Buddha University and research`,
    description: "Yaduraj Singh studies computer science at Gautam Buddha University. Read about his ERP internship, IEEE microplastics paper and software projects.",
    md: about,
  },
  {
    slug: "contact",
    title: `Contact ${PROFILE.name} | Software engineering résumé`,
    description: "Download Yaduraj Singh’s résumé or email him about software engineering internships, junior roles and project collaborations in India.",
    md: contact,
  },
  {
    slug: "privacy",
    title: `Privacy — ${PROFILE.name}`,
    description: "What this site collects, what it stores in your browser, and what it never does.",
    md: privacy,
  },
  {
    slug: "docs",
    title: `API documentation — ${PROFILE.name}`,
    description:
      "Public read-only JSON API for the yaduraj.me portfolio: endpoints, examples, error codes and OpenAPI specification.",
    md: docs,
  },
];


// A finite list of existing, substantive case studies; never derive routes from requests.
const caseStudies = PROJECTS
  .filter(p => p.caseStudy?.problem && p.caseStudy?.approach?.length);
const ids = caseStudies.map(p => p.id);
if (new Set(ids).size !== ids.length || ids.some(id => !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id))) {
  throw new Error("Project route IDs must be unique URL slugs");
}
pages.push({
  slug: "projects",
  title: `Software engineering projects | ${PROFILE.name}`,
  description: "Explore Yaduraj Singh’s projects in container deployment, event ticketing and WebRTC. Read the case studies, try demos and inspect the source code.",
  md: `# Software engineering projects by ${PROFILE.name}

Start with [Fleet OS](/projects/fleet-os) for container deployment, [Raunak](/projects/raunak) for payment workflows or [MuhDikhai](/projects/muhdikhai) for WebRTC signaling.

${caseStudies.map(p => `## [${p.name}](/projects/${p.id})

${p.blurb}

Technologies: ${p.stack.join(", ")}`).join("\n\n")}`,
});

for (const p of caseStudies) {
  const cs = p.caseStudy;
  const related = caseStudies.find(other => other.id === cs.related);
  const sections = (cs.sections || []).map(section => [
    `## ${section.title}`,
    ...(section.paragraphs || []),
    section.code && "```text\n" + section.code + "\n```",
    section.items?.map(item => `- ${item}`).join("\n"),
    section.links?.map(link => `- [${link.label}](${link.url})`).join("\n"),
  ].filter(Boolean).join("\n\n"));
  const heading = p.seoTitle || p.name;
  const md = [
    `# ${heading}`,
    `By [${PROFILE.name}](/about)`,
    p.blurb,
    cs.question && `## ${cs.question}`,
    cs.answer,
    "## Problem", cs.problem,
    "## Engineering approach", cs.approach.map(x => `- ${x}`).join("\n"),
    "## Technical decisions", cs.decisions?.map(x => `- ${x}`).join("\n"),
    ...sections,
    "## Technology stack", p.stack.join(", "),
    "## Links",
    p.url && `[Open ${p.name}](${p.url})`,
    p.repo && `[${p.name} source code on GitHub](${p.repo})`,
    related && `Related case study — [${related.seoTitle || related.name}](/projects/${related.id})`,
    `[All projects](/projects) · [Contact ${PROFILE.name}](/contact)`,
  ].filter(Boolean).join("\n\n") + "\n";
  pages.push({
    slug: `projects/${p.id}`,
    title: `${heading} | ${PROFILE.name}`,
    description: p.seoDescription || p.blurb, project: p, md,
  });
}

function write(file, contents) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, contents);
  return `${path.relative(PUBLIC, file)} (${contents.length}b)`;
}

const written = [];

for (const page of pages) {
  written.push(write(path.join(PUBLIC, "md", `${page.slug}.md`), page.md));
  const body = page.project?.id === "fleet-os"
    ? fleetStudy(page.project, render(page.md.slice(page.md.indexOf("## Problem"))))
    : render(page.md);
  written.push(write(path.join(PUBLIC, page.slug, "index.html"), shell({ ...page, body })));
}

written.push(write(path.join(PUBLIC, "md", "index.md"), home));
written.push(write(path.join(PUBLIC, "llms.txt"), llms));

/* ── sitemap ───────────────────────────────────────────────────────────── */
// Only real, indexable URLs. The previous sitemap listed on-page fragments
// (/#about, /#projects) which are not separate documents, and /cv which is now
// a 308 redirect — neither belongs in a sitemap.
const urls = [{loc: `${ORIGIN}/`}, ...pages.map(p => ({loc: `${ORIGIN}/${p.slug}`}))];

written.push(
  write(
    path.join(PUBLIC, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
      .map(
        (u) =>
          `    <url><loc>${u.loc}</loc></url>`
      )
      .join("\n")}
</urlset>
`
  )
);

/* ── robots.txt ────────────────────────────────────────────────────────── */
written.push(
  write(
    path.join(PUBLIC, "robots.txt"),
    `User-agent: *
Allow: /

# Machine-readable entry points for AI agents and crawlers
# Agent index (llmstxt.org): ${ORIGIN}/llms.txt
# OpenAPI 3.1 specification: ${ORIGIN}/openapi.json
# Developer documentation:   ${ORIGIN}/docs

Sitemap: ${ORIGIN}/sitemap.xml
`
  )
);

console.log("generated:\n  " + written.join("\n  "));
