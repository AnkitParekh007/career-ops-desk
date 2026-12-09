# career-ops: product, users, install flow, GUI landscape (as of 9 Dec 2026)

Note: WebFetch returns model-summarized page text, so figures below are as summarized; repo/website numbers are self-reported. Repo URL redirects between santifer/career-ops and career-ops-hq/career-ops.

## What career-ops is and every feature/workflow

### Takeaway
Open-source (MIT), local-first AI job-search agent that runs as a skill/plugin inside an AI coding CLI (Claude Code, Codex, OpenCode, etc.). It evaluates postings against a CV, generates tailored PDFs/docs, scans portals, and tracks applications in Markdown files. It never auto-submits. Built by Santiago Fernandez de Valderrama Aparicio during his own 2026 search.

### Cited Findings
- Positioning: "AI for candidates to choose companies" rather than companies filtering candidates; no account, no telemetry, no upload to a career-ops server; CV/profile/pipeline/reports are local Markdown/YAML; only data leaving is what the chosen AI CLI sends to its provider. Free forever, MIT; cost is the AI engine (e.g. Claude Pro $20/mo cited). — [career-ops.org](https://career-ops.org/)
- Site subpages: /docs, /manifesto, /methodology (scoring rubric), /compare (8 tools: Jobscan, Teal, Huntr, Simplify, Final Round AI, LazyApply, Loopcv, JobHire.AI), /blog, /ai-job-search, /changelog, /press, /privacy, /sustain (Open Collective funding), /llms.txt — [career-ops.org](https://career-ops.org/)
- Homepage feature list: five-dimension rubric + holistic 1-5 global score (recommends against applying below 4.0); ATS-optimized tailored PDF resumes; drafts answers for Greenhouse/Ashby/Lever open-ended questions (user edits and submits); zero-token scanning of "150+" sources; Go terminal dashboard. — [career-ops.org](https://career-ops.org/)
- README feature list: A-H evaluation with legitimacy check and work-authorization flag; ATS CV PDFs, cover letters, application emails, LinkedIn outreach drafts; portal scan of 180+ preconfigured companies/queries across Ashby, Greenhouse, Lever, Wellfound; interview prep, practice sessions, debriefs, red-flag analysis, contract-reading companion; application tracker, follow-up reminders, reply classification, rejection-pattern analysis, funnel stats; optional plugins (Gmail, Notion) off by default. — [GitHub README](https://github.com/career-ops-hq/career-ops)
- Note count discrepancies across sources for sources scanned (100+ press kit; 150+ homepage; 180+ README; 73+ company APIs in roadmap) — [press](https://career-ops.org/press), [homepage](https://career-ops.org/), [README](https://github.com/career-ops-hq/career-ops), [Discussion 156](https://github.com/career-ops-hq/career-ops/discussions/156). Older third-party write-ups cite "12 modes, A-F scoring, 10 dimensions" — an earlier version — [search result summary / DEV](https://dev.to/apilover/how-to-automate-your-job-search-with-open-source-ai-career-ops-guide-1jkn).
- Report structure (per docs): Score; Score Evidence (5 dimensions with confidence tiers); Block A role summary; B CV match/gaps; C positioning strategy; D compensation research; E application personalization; F interview prep; G posting legitimacy; Verdict (Apply/Consider/Research first/Skip); Block H draft application answers only at score >= 4.5. — [docs](https://career-ops.org/docs)
- Auto-pipeline: paste job URL/description -> liveness check, evaluation, report, tailored CV PDF, tracker row, ~1-2 min. — [docs](https://career-ops.org/docs), [README](https://github.com/career-ops-hq/career-ops)
- Outputs: `reports/` (evaluation reports), `output/` (PDFs, cover letters; gitignored), `data/applications.md` (tracker), `data/pipeline.md` (scan inbox), profile files in `modes/` and `voice-dna.md`, `cv.md`, `config/`, `portals.yml`; optional external data dir via env vars. — [README](https://github.com/career-ops-hq/career-ops), [docs](https://career-ops.org/docs), [web README](https://raw.githubusercontent.com/santifer/career-ops/main/web/README.md)

### Inferences
- A GUI is essentially a viewer/editor over a file contract (cv.md, data/*.md, reports/, output/, config/*.yml, portals.yml) plus an orchestrator that shells out to an AI CLI; the official web alpha already takes exactly this approach.

### Gaps
- Not verified: full /methodology and /manifesto content; exact current mode list (README shows many Spanish-named modes: oferta, ofertas, deep, pdf, cover, email, latex, contacto, interview-prep, interview/practice, intake, add).

## Install / onboarding flow today

### Takeaway
Non-technical user must: install Node 22.13+, Git, an AI coding CLI (installed and logged in, usually a paid subscription), open a terminal, run npx init, cd, install Playwright Chromium, launch the CLI inside the folder, do chat-based onboarding. Heavy terminal dependence.

### Cited Findings
- Prerequisites: AI CLI installed and logged in (Claude Code, Codex, OpenCode, Qwen Code, GitHub Copilot CLI, Antigravity CLI, Pi; changelog also adds Kimi Code CLI); Node.js 22.13+ (23.4+ on 23.x); Git; "basic comfort opening a terminal". Docs link to freeCodeCamp "Command Line for Beginners". — [docs](https://career-ops.org/docs), [changelog v1.41.0](https://career-ops.org/changelog)
- Steps: (1) in a new/empty folder `npx @santifer/career-ops init` (clones latest release into ./career-ops, installs deps, scaffolds); (2) `cd career-ops`; (3) `npx playwright install chromium` (needed for PDF generation; skip on NixOS, use flake); (4) launch CLI in folder (`claude`, `codex`); (5) `node doctor.mjs` / `npm run doctor` to check billing source (if an API key env var is set the CLI may bill per token even on Pro/Max); (6) conversational onboarding ~2-3 min (CV, profile, target roles) writes profile files. Alternatives: `npm i -g @santifer/career-ops` then `career-ops init`; manual git clone + `npm install`; Claude Code plugin install. — [docs](https://career-ops.org/docs), [README](https://github.com/career-ops-hq/career-ops)
- Go is only needed to build the optional standalone TUI dashboard (on Windows it rebuilds career-dashboard.exe when go.mod changes). — [README](https://github.com/career-ops-hq/career-ops), [changelog v1.38.0](https://career-ops.org/changelog)
- Invocation differs per CLI: Claude Code `/career-ops auto-pipeline <URL>`; Antigravity `/career-ops <URL>`; Pi `/skill:career-ops auto-pipeline <URL>`; others plain language. — [docs](https://career-ops.org/docs)
- Troubleshooting guidance: onboarding not running -> launch CLI from workspace and ask for first-run onboarding; no report -> cv.md empty; no PDF -> reinstall Chromium / check Node. — [docs](https://career-ops.org/docs)
- Commands/modes: `/career-ops scan`, `pipeline`, `apply` (stops before submit), `tracker`, `followup`, `ofertas` (compare reports), `pdf`, `cover`, `email`, `latex`, `contacto`, `interview-prep`, `--describe`; dashboard via `npm run serve:dashboard`. — [README](https://github.com/career-ops-hq/career-ops), [homepage](https://career-ops.org/)

### Inferences
- Pain points a desktop GUI could remove: terminal use; Node/Git/Playwright/Go installs; choosing/authenticating an AI CLI and understanding subscription vs API billing; slash-command syntax that varies by CLI; YAML hand-editing (portals.yml, profile); reading raw Markdown reports/tracker; PDF dependency failures; no visual pipeline; scheduling scans; Windows/PowerShell quirks.

### Gaps
- No official signed installer/desktop binary found. Exact Windows install doc not fetched.

## Target users, popularity, community, complaints

### Takeaway
Very popular (~87k stars) but self-described as a CLI "for technical users"; non-technical onboarding friction is acknowledged by the maintainer. No Hacker News/Reddit threads were found.

### Cited Findings
- Stars 87k+ (milestones: 10k 6 Apr 2026, 50k Jun, 60k 14 Jul, 75k 16 Oct); forks 15k+; contributors 700+ (site says 900+); Discord 5,300+; 25 hires in HIRED.md; 33 core releases May-Oct 2026; creator's search 740 evaluated/68 applications/12 interviews/1 offer; inception 17 Mar 2026, repo created 4 Apr 2026. Page states stars are not users and hires are not a success rate. — [press kit](https://career-ops.org/press)
- GitHub page: ~87.5k stars, ~16.0k forks, 5,469 commits, 389 open issues, 295 open PRs; SerpApi sponsor. — [GitHub](https://github.com/career-ops-hq/career-ops)
- Press (listed on creator's own press kit): Business Insider 28 Apr 2026 and BI Deutschland; WIRED Greece 17 Apr 2026; Create OS Lounge video 15 Apr 2026. Also Digit.in feature on someone using Claude Code to apply to 700+ jobs. — [press kit](https://career-ops.org/press), [Digit](https://www.digit.in/features/general/he-used-claude-code-to-apply-to-over-700-jobs-and-got-hired-heres-how.html)
- Other write-ups: DEV Community guides, Product Hunt listing, Vercel OSS program thread. — [DEV](https://dev.to/wonderlab/open-source-project-of-the-day-95-career-ops-the-ai-powered-job-search-command-center-for-2b7h), [Product Hunt](https://www.producthunt.com/p/santifer-io/career-ops-on-claude), [Vercel](https://community.vercel.com/t/career-ops-open-source-ai-job-search-agent-vercel-oss-program/49991)
- Roadmap discussion (#156) complaints/requests: Claude Code dependency/subscription not obvious; "/career-ops" confusing; maintainer: "better onboarding and error handling are a must"; Windows/PowerShell friction; LinkedIn URL parsing fragile; vendor independence (account bans reported); requests for web inbox, clickable tracker links; self-described non-developers testing. Original post called it "a powerful CLI tool for technical users." Roadmap: Now = zero-token scanner, security; Next = Ollama/LM Studio local models, Claude Desktop integration ("one-click install for semi-technical users"), setup wizard replacing YAML; Later = native desktop app on Tauri (not Electron) with "No terminal required", bundled local AI. (Page is dated around Aug 2026 update; nine CLI hosts.) — [Discussion 156](https://github.com/career-ops-hq/career-ops/discussions/156)
- Issues: #7580 "[web alpha] cant use models properly cli issue(newbie)" (22 Nov 2026); #8288 web CLI tab with login status and in-browser terminal (2 Dec 2026); #7799 re-architect for plugins and end-user setups (25 Nov 2026); #6511 install web dashboard as login service (closed 12 Nov). — [issues search](https://github.com/career-ops-hq/career-ops/issues?q=is%3Aissue+%22non-technical%22+OR+%22terminal%22+OR+%22Electron%22+OR+%22Tauri%22)

### Inferences
- Maintainer's own roadmap endorses a Tauri no-terminal desktop app, so a derivative GUI aligns with direction but may overlap or be superseded by official work; coordinate via Discussion #156/#1142 and RFCs.

### Gaps
- No HN or Reddit threads found (search returned none; press kit lists none). No X/LinkedIn analysis done. Tauri item is a roadmap statement, no evidence of progress found.

## Licensing and trademark

### Takeaway
Code MIT (free to fork/derive); employer data in `employers/` is CC BY 4.0; the name "career-ops" and brand are under a separate trademark policy, so a derivative GUI needs a distinct name.

### Cited Findings
- Code MIT; `employers/` data CC BY 4.0; name governed by trademark policy. — [README](https://github.com/career-ops-hq/career-ops)
- Trademark policy: forks permitted without permission; may say "based on"/"fork of career-ops" with attribution; descriptive/educational/community use OK. Written permission needed for product/service/company names containing "career-ops" or variants (prefix/suffix/capitalization), endorsement/affiliation claims, commercial domains/handles/app-store listings, logos/wordmarks/visual identity commercially, compatibility certifications. Forks should choose a distinct name. Permission: hi@santifer.io, response target 2 weeks, revocable. Trademark application pending at Spain's OEPM classes 9 and 42. — [TRADEMARK.md](https://github.com/career-ops-hq/career-ops/blob/main/TRADEMARK.md) (summary not by a lawyer)

### Inferences
- Name e.g. "career-ops Desktop" would need permission; "X, a desktop client for career-ops" as descriptive lineage is allowed. Using app store listings or the logo commercially needs permission.

### Gaps
- Did not verify MIT LICENSE text or per-dependency licenses (Playwright, Bubble Tea, etc.).

## Existing or planned GUI / dashboard / web UI efforts

### Takeaway
Official: Go terminal dashboard plus a fast-moving opt-in local web UI alpha (Node, localhost:3000). Community: Fighter90/career-ops-ui. Official Tauri desktop app is roadmap only.

### Cited Findings
- Official TUI (Go, Bubble Tea): filters, sorting, inline status change; `npm run serve:dashboard`. — [README](https://github.com/career-ops-hq/career-ops)
- Official web alpha (`web/`): local-first, no DB/cloud/login, loopback-bound; run `cd web; npm ci; npm run build; npm start` at http://localhost:3000; Node 22.13+; `CAREER_OPS_ROOT` env; optional login service (launchd/systemd/Task Scheduler via `node web/scripts/web-service.mjs install`). Features: Pipeline table, Explore (reverse-ATS scan + AI discovery), scheduled scans via worker, Apply prefill (never submits), New application workspace (kit: cover letter, answers, tailored CV, outreach), Today, Analytics (funnel/Sankey), CV editor with PDF/TeX import and backup, Config, Role Change Radar, saved assistant conversations. Limitations: alpha; no auth; AI features need AI CLI or API keys; Chromium needed. Feedback: Discussion #1142. — [web README](https://raw.githubusercontent.com/santifer/career-ops/main/web/README.md)
- README also mentions a waitlist for a hosted web version. — [README](https://github.com/career-ops-hq/career-ops)
- Changelog: v1.41.0 (1 Dec 2026, latest), v1.40.0 (10 Nov), v1.39.0 (5 Nov), v1.38.0 (23 Oct; `npm run ui` launcher, server daemon, CV studio, Apply checklist), v1.37.0 (16 Oct), v1.36.0 (10 Oct). Web UI items nearly every release; Windows fixes; no desktop app entry in visible portion (first 100k chars of 157k read). — [changelog](https://career-ops.org/changelog)
- Active web issues as of 8-9 Dec 2026 (label area:web): #8867 evaluating a posting keeps failing; #8781 API bodies unlimited size; #8780 /api/output 500; #8779 /api/runs/save; #8777 Explore duplicates; RFCs #7425, #7791. Dashboard bugs #8829-8831. — [issues](https://github.com/career-ops-hq/career-ops/issues?q=is%3Aissue+gui+OR+desktop+OR+dashboard+OR+web+OR+windows)
- Community: Fighter90/career-ops-ui, unofficial, MIT, Express + vanilla JS SPA on 127.0.0.1:4317, needs Node 18+ and the parent career-ops project; live evaluation via Anthropic/Gemini API keys or copy-paste prompt; CRM, stats, map view, CV markdown editor, Health page, 18-language help; 102 stars, 26 forks. Says it is not affiliated. — [career-ops-ui](https://github.com/Fighter90/career-ops-ui)
- Unrelated: "Career Command Center" desktop app is a separate product. Many other forks exist (jwangkun, BobbyWang0120, LTMCEO, bobjiang, ymys). — [Product Hunt](https://www.producthunt.com/products/career-command-center/makers), [search results]

### Inferences
- Official web alpha is still terminal-launched (npm ci/build/start) and depends on an installed AI CLI, so the "no terminal, one-click install, bundled engine" gap remains open. Rapid upstream churn (releases every ~1-3 weeks) means a derivative must track file-contract changes.

### Gaps
- Status of the Tauri desktop app (no repo/issue found). Content of Discussion #1142 not read. Remaining 57k chars of the changelog not read. No quantitative user-complaint data beyond the cited threads.
