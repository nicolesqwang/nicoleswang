export type Visual = { src: string; alt: string };

export type Project = {
  slug: string;
  title: string;
  /** Short descriptor under the title on the case study. */
  kind: string;
  role: string;
  year: string;
  /** One line for the work index row. Lead with the outcome. */
  outcome: string;
  /** One-sentence summary at the top of the case study. */
  summary: string;
  problem: string;
  /** "What I built": always exactly 4 bullets. */
  built: [string, string, string, string];
  stats?: { value: string; label: string }[];
  results: string[];
  tools: string[];
  links?: { label: string; href: string }[];
  award?: string;
  /** First image is the cover: used for the index preview and case study hero. */
  visuals: Visual[];
  features?: { title: string; text: string }[];
  deepDive?: { title: string; paragraphs: string[] };
  stackNote?: string;
  team?: string[];
};

// Ordered by impressiveness. The index numbers rows from this order.
export const PROJECTS: Project[] = [
  {
    slug: "bloomtasks",
    title: "Bloomtasks",
    kind: "Planner with an AI scheduler",
    role: "Solo full-stack engineer",
    year: "2026",
    outcome: "Cut weekly planning time 40% with AI re-routing",
    summary:
      "A planner with a scheduler that models energy and burnout and re-routes the day before it hits. My daily driver, and it cut my weekly planning time 40%.",
    problem:
      "My planning lived in a messy Excel tracker, scattered Google Sheets and sticky notes. Standard calendars also assume you run at 100% capacity all day, which isn't how a student week works.",
    built: [
      "Built auth and data from scratch: Supabase Auth with email confirmation and session persistence, row-level security across 5 normalized tables, and real-time optimistic UI sync.",
      "Designed the task and calendar system: a multi-view calendar, a sortable card-based task list with custom pastel categories, and a dashboard with live stat cards and one-click Quick Add.",
      "Engineered Excel and Google Calendar import with fuzzy column matching and keyword-based classification, so an existing planner migrates in seconds.",
      "Shipped a stochastic scheduling engine that models cognitive energy as a dynamical system with multiplicative noise and a Random Forest layer, predicting burnout and re-routing the day before it hits.",
    ],
    stats: [
      { value: "40%", label: "less weekly planning time" },
      { value: "3.2x", label: "focus session completion vs. manual scheduling" },
      { value: "28%", label: "increase in on-time task completion" },
      { value: "+18 min", label: "longer average daily focus session" },
    ],
    results: [
      "Live at bloomtasks.vercel.app as my daily driver, replacing a Google Sheets tracker.",
      "Imports 100+ task rows in under 2 seconds, and auto-classifies 94% of academic events from iCal.",
      "Shipped solo end to end: auth, database, ML engine, import pipeline and UI.",
    ],
    tools: ["React 19", "Vite", "Tailwind CSS", "Supabase", "JavaScript", "XLSX.js", "iCal parsing", "Random Forest regression", "Stochastic modeling", "Vercel"],
    links: [{ label: "Live app", href: "https://bloomtasks.vercel.app" }],
    visuals: [
      { src: "/work/bloomtasks/landing.jpg", alt: "Bloomtasks landing page: bloom into your day, with calendar, tasks, pomodoro and daily habits." },
      { src: "/work/bloomtasks/tasks-list.jpg", alt: "My Tasks list grouped by due date, with category tags and days left." },
      { src: "/work/bloomtasks/daily-tasks.jpg", alt: "Daily Tasks checklist with a progress bar for each habit." },
    ],
    deepDive: {
      title: "How the scheduler works",
      paragraphs: [
        "Standard calendars assume you operate at 100% capacity all day. Bloomtasks doesn't.",
        "The engine treats time and energy as variables in a stochastic dynamical system, not fixed blocks. It applies non-independent multiplicative noise modeling (from EECS 127) to simulate how cognitive load accumulates across scheduled tasks, predicting the point where sustained deep work tips into burnout.",
        "When it detects an approaching threshold, it re-routes the schedule: splitting dense blocks, inserting recovery buffers, and moving high-complexity work into predicted peak-energy windows, usually the morning.",
        "A Random Forest regression layer learns from signals like sleep variance, skipped workouts and back-to-back meeting density to predict how disruptions cascade into weekly productivity loss. It puts a cost on sleeping 30 minutes less in terms of task completion time.",
      ],
    },
  },
  {
    slug: "kali",
    title: "Kali",
    kind: "Agent infrastructure for nonprofits",
    role: "Founding engineer",
    year: "2026",
    outcome: "Live with a $2.4M nonprofit, 11 tools in one cited chat",
    summary:
      "One chat that sits across a nonprofit's 11+ tools, answers in plain English, and cites every claim back to its source record. Live with a $2.4M nonprofit.",
    problem:
      "Nonprofits run lean: two staff, eleven tools, donor data scattered across systems that were never built to talk. Answering one question means stitching exports together by hand, and an AI answer without sources isn't something a development director can act on.",
    built: [
      "Built 11 first-class connectors (Salesforce NPSP, Bloomerang, M365, SharePoint, QuickBooks, Instrumentl, Zoom, Power Automate, Power BI, KnowBe4, Solana), each exposing typed query functions to the agent.",
      "Designed cross-tool entity resolution that unifies the same donor across Bloomerang, Salesforce, M365 and Zoom into one canonical Kali ID, so the agent can chain lookups without a manual join.",
      "Shipped inline citation chains: every claim resolves to a clickable chip that opens the source record.",
      "Built onchain rails on Solana (x402 agent-donation endpoints in USDC and per-tenant Cause Coins) plus an immutable Postgres audit log of every tool call and settlement.",
    ],
    stats: [
      { value: "863", label: "people resolved across systems" },
      { value: "2,437", label: "donations indexed" },
      { value: "$5.2M", label: "lifetime giving tracked" },
      { value: "2.6s", label: "average query latency" },
    ],
    results: [
      "Live in production with a nonprofit partner running a $2.4M budget across 6 active programs.",
      "70+ agent tools across 11 connectors, with 38 active grants in the pipeline and 60 Zoom meetings plus 30 transcripts indexed.",
      "Won Best Use of Solana at HackDavis 2026.",
    ],
    tools: ["Next.js 16", "TypeScript", "Claude Sonnet 4.6", "Supabase", "Solana", "Tailwind 4", "OpenAI Embeddings"],
    links: [{ label: "kalilabs.ai", href: "https://kalilabs.ai/" }],
    award: "Best Use of Solana, HackDavis 2026",
    visuals: [
      { src: "/work/kali/landing.jpg", alt: "Kali landing page: one chat, every tool you run on." },
      { src: "/work/kali/problem.jpg", alt: "Kali's pitch: nonprofits run lean, and Kali answers across all their tools with citations and an approval step." },
      { src: "/work/kali/onchain-cards.jpg", alt: "Onchain features: cause coins and verifiable onchain receipts." },
    ],
    features: [
      {
        title: "Eleven first-class connectors",
        text: "Each tool exposes typed query functions to the agent plus a real OAuth integration. Cross-tool entity resolution unifies the same donor across Bloomerang, Salesforce, M365 and Zoom into one canonical Kali ID, so the agent can chain getDonor, getRelatedAccount and searchEmail without us writing a join.",
      },
      {
        title: "Citation chains",
        text: "Every claim Kali makes is marked [N] inline. The frontend resolves each [N] to a clickable chip that opens the source record. No black boxes.",
      },
      {
        title: "Onchain rails",
        text: "x402 agent donations: every tenant gets a public HTTP 402 endpoint, any AI agent can pay USDC over the wire to a nonprofit, and receipts are issued automatically. Cause Coins: a per-tenant SPL Token-2022 mint with onchain metadata, 1B supply to the treasury.",
      },
      {
        title: "Persistent chat and audit log",
        text: "Every conversation, tool call and onchain settlement is recorded immutably with row-level security in Postgres. Open any thread from a month ago and the sources and receipts replay exactly as they happened.",
      },
    ],
    stackNote:
      "Next.js 16 (Turbopack), strict TypeScript and Tailwind 4 on the frontend. Claude Sonnet 4.6 with parallel tool use and prompt caching (about 90% input-token savings) across 70+ tools. Supabase (Postgres, Auth, RLS) for persistence. OpenAI text-embedding-3-small over about 7K record chunks per tenant, hybrid retrieval with top-k=20 reranking. Solana web3.js and SPL Token-2022 with x402 facilitators (PayAI, Coinbase CDP) and Privy delegated signing for tenant treasuries. SOC 2 Type 1 in progress, IRS 990 and AML/sanctions screening on every settlement.",
    team: ["Nicole Wang", "Frank Lin", "Stephen Hung", "Matthew Kim"],
  },
  {
    slug: "relay",
    title: "RELAY",
    kind: "AI learning product",
    role: "Engineering",
    year: "2026",
    outcome: "An AI tutor that checks each step: 34 of 34 workflows finished, 0 skipped",
    summary:
      "An in-context AI tutor for Gemini that guides students through real software one step at a time, and only moves on once a check confirms the step actually happened.",
    problem:
      "A student can ask AI for the right instructions and still get stuck the moment their screen looks different, in tools like bCourses, Google Sheets, Figma, RStudio, Excel and Overleaf. Conversational AI hands over an answer and agentic AI finishes the task for you. Neither checks whether the person can actually do it, so the missing piece isn't another answer. It's connecting an instruction to what actually happens next.",
    built: [
      "Architected RELAY's step-contract engine: Gemini reads the student's goal and a screenshot and proposes the next action, but typed checks on real environment events decide whether a step is done before advancing.",
      "Built the recovery path, so a failed check keeps the step open and gives specific, corrective feedback instead of letting an unfinished step slip through.",
      "Engineered a geometry-anchored guidance ring that points at the next action on the real screen (21 of 21 tests within 1.5 px), a deterministic tutor with a Gemini explanation adapter, and consent-based session memory.",
      "Put the Gemini call behind a provider boundary with request budgets, bounded retries and response validation, and logged every result as a traceable evidence record.",
    ],
    features: [
      {
        title: "Gemini proposes, checks decide",
        text: "The model only ever suggests what to do next. Whether a step counts as done is decided by app-side checks, so the AI can explain things but can't pretend you finished.",
      },
      {
        title: "Why model access isn't the product",
        text: "A prompt can generate instructions, but it can't establish an observable completion condition, enforce progression rules or give a reproducible account of why a task advanced. Those are application responsibilities, so RELAY makes them testable independently of the model.",
      },
      {
        title: "Five-step loop",
        text: "Understand the goal and screen, guide the next action, verify it happened, recover if it didn't, and remind students with productivity nudges that keep work moving week to week.",
      },
    ],
    stackNote:
      "Google Gen AI SDK (Gemini) with screenshot input and structured responses, a simulated PowerShell practice workspace, and typed step contracts. Replay and offline modes make runs repeatable, screen images aren't stored, and external inference can be switched off. 565/565 backend tests, 164/164 frontend unit tests, 31/31 Chrome checks, 5/5 Edge demos and 44 Gemini contract tests pass.",
    stats: [
      { value: "34/34", label: "workflows completed, 0 unfinished steps advanced" },
      { value: "99/100", label: "correct step judgments, vs 47/100 for static tutorials" },
      { value: "-29%", label: "transition latency, 120 to 85 ms" },
      { value: "7/8", label: "held-out mistakes given specific corrective feedback" },
    ],
    results: [
      "Across 34 constructed workflow traces, full RELAY completed every one and never advanced an unfinished step. Static instructions completed 14, a chat assistant 17, and RELAY without checks 18. These are mechanism checks, not measures of learning.",
      "On 8 held-out mistake traces, 7 got specific corrective feedback.",
      "In browser demos it caught 3 mistakes across 4 verified steps, verified 6 of 6 steps across two page layouts, and stopped 2 risky form entries before anything was sent.",
    ],
    tools: ["Gemini", "Google Gen AI SDK", "Typed step contracts", "Browser testing"],
    team: ["Kevin Huang", "Frank Lin", "Iris Li", "Keerthana Noru"],
    visuals: [
      { src: "/work/relay/relay-cover.jpg", alt: "RELAY title card: Learn it. Do it. Keep going., with the RELAY mascot." },
      { src: "/work/relay/guided-terminal.jpg", alt: "Practice PowerShell workspace with the next command highlighted: type Get-Location, then Enter." },
      { src: "/work/relay/recovery.jpg", alt: "Recovery card: PowerShell looked in the wrong folder, with the error and the one safe step to fix it." },
      { src: "/work/relay/verified-step.jpg", alt: "Terminal basics milestone marked verified on the learner's path." },
      { src: "/work/relay/goal-path.jpg", alt: "Home dashboard: today's next steps and goal paths with verified milestones." },
      { src: "/work/relay/comparison.jpg", alt: "Workflows completed out of 34: static instructions 14, chat assistant 17, RELAY without checks 18, full RELAY 34." },
    ],
  },
  {
    slug: "nasa",
    title: "NASA Astrophysics AI Agents",
    kind: "Internal AI agents",
    role: "AI Engineering Intern",
    year: "2026",
    outcome: "3 cited LLM agents over 1,100+ archive files and 2,000+ proposals",
    summary:
      "Three internal LLM agents for NASA's Astrophysics Division that answer questions about program archives and proposals, cite the source file behind every answer, and never send sensitive data outside NASA.",
    problem:
      "Every program in the division keeps hundreds of unstructured files: reports, emails, spreadsheets and budgets. New team members had no fast way to learn a program's history, and questions about budgets or trends meant hours of manual review. Years of selected and declined proposals sat in separate spreadsheets with no shared view. And because the data is sensitive, none of it could go to an external or commercial AI tool.",
    built: [
      "Evaluated Copilot, Gemini, Graph API and MCP before choosing Ask Sage, a FedRAMP High, NASA-approved API, and built 3 LLM agents on it with Gemini 2.5 Flash for archive Q&A, program profiling and proposal analysis.",
      "Engineered a Python RAG pipeline that indexes 1,100+ archive files (about 20K chunks) into SQLite once, reindexes only changed files by SHA-1 hash, and uses IDF ranking to hold default context to about 3K tokens per query.",
      "Made the Knowledge Assistant cite the source file after every claim, refuse to answer when the documents don't say, flag contradictions, and turn quantitative questions into charts.",
      "Classified 2,000+ proposals into 9 Astro2020 science areas with schema-validated LLM output, computed selection rates and HHI funding concentration, and shipped a zero-dependency dashboard that runs fully offline.",
    ],
    features: [
      {
        title: "Local retrieval",
        text: "Files are split into small chunks and stored in a local database. When someone asks a question, only the few relevant snippets go to the model, never the whole archive. That keeps the data minimal, secure and cheap.",
      },
      {
        title: "Project Profile Generator",
        text: "Builds a multi-page profile for each program covering purpose, budget history, milestones and connections to other programs. It updates when the underlying files change and cites every source.",
      },
      {
        title: "Proposals dashboard",
        text: "Compares selected against declined proposals by science area, year, budget and geography, surfaces areas with high demand but few selections, and maps where proposals come from on a map of the United States.",
      },
    ],
    stackNote:
      "Python, SQLite, Ask Sage API (Gemini 2.5 Flash), matplotlib, static HTML dashboard. Built to survive the internship: each user brings their own key.",
    stats: [
      { value: "3", label: "LLM agents built" },
      { value: "1,100+", label: "archive files indexed" },
      { value: "~3K", label: "tokens of context per query" },
      { value: "2,000+", label: "proposals classified" },
    ],
    results: [
      "Getting up to speed on a program can start from one cited summary instead of days of reading.",
      "Budget, trend and cross-program questions that took manual analysis can now be answered in minutes.",
      "Everything runs inside NASA, so no sensitive data leaves the division.",
    ],
    tools: ["Python", "Ask Sage", "Gemini 2.5 Flash", "SQLite", "RAG", "matplotlib"],
    visuals: [
      { src: "/work/nasa/portfolio-dashboard.jpg", alt: "Proposal portfolio dashboard: 2,000+ proposals, 400+ selected, 20% selection rate and $200M+ requested across 101 organizations in 38 states, with a written summary and charts by science area." },
      { src: "/work/nasa/how-it-works.jpg", alt: "How the agents answer questions: retrieve relevant chunks from the local database, send them to Ask Sage, return a structured report." },
      { src: "/work/nasa/trends-report.jpg", alt: "Proposals Analysis report: selected vs declined by science area, with a bar chart." },
      { src: "/work/nasa/program-profile.jpg", alt: "Auto-generated program profile with an executive summary and cited budget figures by year." },
    ],
  },
  {
    slug: "haas",
    title: "Econ4UA Research Web",
    kind: "Research web and experiment infrastructure",
    role: "Research Assistant",
    year: "2026",
    outcome: "Rebuilt Econ4UA.org for 10,000+ users, plus live online RCTs",
    summary:
      "Web and experiment infrastructure for Professor Fedyk's research at Berkeley Haas: a rebuilt Econ4UA.org for 10,000+ users and online RCTs run end to end.",
    problem:
      "Econ4UA.org, a public economics education site, needed a modern experience for its 10,000+ users. The research behind it also needed a reliable, repeatable way to run experiments online and collect clean data.",
    built: [
      "Redesigned and developed 10+ pages of Econ4UA.org in WordPress, Elementor, JavaScript and CSS.",
      "Embedded research papers, donation portals and campaign content so the policy research is easier to reach.",
      "Designed and deployed online RCTs end to end with custom web interfaces.",
      "Built and launched Qualtrics survey instruments with real-time participant tracking.",
    ],
    stats: [
      { value: "10+", label: "pages rebuilt and live" },
      { value: "10,000+", label: "site users reached" },
    ],
    results: [
      "An RCT and survey pipeline running for active studies.",
      "Cleaner, more reliable research data collection.",
    ],
    tools: ["WordPress", "Elementor", "JavaScript", "CSS", "Qualtrics", "RCT design"],
    links: [{ label: "econ4ua.org", href: "https://econ4ua.org/" }],
    visuals: [
      { src: "/work/econ4ua/home.jpg", alt: "Econ4UA.org home page: Economists for Ukraine." },
      { src: "/work/econ4ua/initiatives.jpg", alt: "Initiatives grid: policy briefs, working papers, podcast, op-eds and humanitarian programs." },
      { src: "/work/econ4ua/donate.jpg", alt: "Donation section: three campaigns to directly help Ukrainians." },
    ],
  },
  {
    slug: "flightnu",
    title: "FlightNu",
    kind: "Flight price forecasting",
    role: "Solo full-stack engineer",
    year: "2026",
    outcome: "Explainable buy-or-wait fare calls, refreshed every 4 hours",
    summary:
      "A fare forecasting system, run on simulated prices, that says buy, wait or keep watching for each route and shows the math behind every call.",
    problem:
      "Fares move constantly, and most tools only show today's price. Deciding whether to buy now or wait takes price history and statistics a traveler doesn't have time to run, and a recommendation you can't inspect is hard to trust.",
    built: [
      "Built a Python analytics engine from scratch (SMA, EWMA, z-score anomaly detection, linear regression forecasts, 95% confidence intervals) with explicit thresholds, so every BUY NOW signal ships with a plain-English explanation.",
      "Designed a synthetic price simulator that models route distance, day-of-week and hour-of-day seasonality, days-to-departure urgency and volatility spikes. Swapping in a live pricing API is a one-file change.",
      "Shipped a FastAPI and SQLAlchemy backend on PostgreSQL with an APScheduler worker that ingests prices and recomputes analytics every 4 hours server-side, deployed on Render.",
      "Built a Next.js dashboard with price history charts, SMA/EWMA and volatility overlays, histograms, seasonality views, and per-route Discord and email alerts.",
    ],
    stats: [
      { value: "4 hrs", label: "between automated price observations" },
      { value: "3", label: "forecasting models per route" },
      { value: "120+", label: "observations seeded per new tracker" },
      { value: "< 2s", label: "API response for the full dashboard" },
    ],
    results: [
      "Live, with tracking that keeps running on the server with no browser open.",
      "Prices currently come from the simulator, not a live fare feed, so forecasts demonstrate the method rather than real-world accuracy.",
      "Shipped solo end to end: analytics engine, simulator, REST API, background worker and UI.",
    ],
    tools: ["Next.js 16", "TypeScript", "Tailwind CSS", "Recharts", "FastAPI", "SQLAlchemy", "PostgreSQL", "APScheduler", "NumPy", "Pydantic", "Render"],
    links: [{ label: "Live app", href: "https://flightnu-web.onrender.com" }],
    visuals: [
      { src: "/work/flightnu/brand.jpg", alt: "FlightNu logo on a dark background: flight price forecasting." },
      { src: "/work/flightnu/price-history.jpg", alt: "Price history chart for LAX to HNL with EWMA and moving-average lines." },
      { src: "/work/flightnu/tracker.jpg", alt: "LAX to HNL tracker card: current price $262, historical average $318, $56 savings, 95% confidence." },
      { src: "/work/flightnu/histogram.jpg", alt: "Histogram of historical prices for the route." },
      { src: "/work/flightnu/analytics.jpg", alt: "Analytics table: lowest, highest and average price, standard deviation, volatility and z-score." },
      { src: "/work/flightnu/prediction.jpg", alt: "48-hour prediction: probability of increase, predicted prices and a 95% confidence interval." },
    ],
  },
  {
    slug: "avicii",
    title: "Avicii",
    kind: "AI DJ engine",
    role: "UI/UX designer and engineer",
    year: "2025",
    outcome: "Playlist in, beat-matched DJ set out",
    summary:
      "An AI DJ engine that reads the BPM, key and energy of every song in a playlist and mixes them into one continuous, beat-aligned set. Built at Cal Hacks 2025.",
    problem:
      "Mixing a good DJ set takes hardware and years of practice with beatmatching, key and energy flow. I wanted to translate that intuition into decisions a program could make, so anyone could hand over a playlist and get back a set that feels intentional.",
    built: [
      "Built the analysis pipeline with librosa: BPM detection, key extraction, energy-curve modeling and structural segmentation.",
      "Added stem separation with Demucs to isolate vocals, drums and instruments, which prevents vocal clashes during crossfades.",
      "Designed the mixing engine, using a CLAP transformer to score song compatibility and pick transition points from energy alignment, rhythm and semantic audio features.",
      "Built the Flask web app with beat-aligned crossfades, connecting the audio pipeline to a simple upload, mix and download flow.",
    ],
    results: [
      "A live web app that generates full mixes from uploaded songs.",
      "One pipeline from raw audio to features to mixing decisions to an exported set.",
      "Built at Cal Hacks 2025.",
    ],
    tools: ["Python", "Flask", "librosa", "Demucs", "CLAP", "Audio signal processing", "FFT analysis", "Beat tracking", "HTML/CSS"],
    links: [{ label: "Live app", href: "https://avicii-2tfh.onrender.com" }],
    visuals: [
      { src: "/work/avicii/hero.jpg", alt: "Avicii home screen reading Welcome DJs, with two turntables." },
      { src: "/work/avicii/library.jpg", alt: "Song library with two decks and a list of available songs." },
      { src: "/work/avicii/processing.jpg", alt: "Processing steps: loading audio, analyzing tempo and key, building transitions." },
      { src: "/work/avicii/player.jpg", alt: "Party Mix player showing the current track." },
    ],
    features: [
      {
        title: "Audio intelligence",
        text: "Each track gets BPM detection, key estimation, energy-curve mapping and spectral features, turning raw audio into a navigable timeline of musical intensity.",
      },
      {
        title: "Mixing decisions",
        text: "A scoring model rates compatibility between tracks on rhythm, energy progression, key harmony and vocal-overlap risk, then picks transition points that keep the set coherent.",
      },
      {
        title: "Semantic understanding",
        text: "A CLAP model adds high-level reasoning about genre and mood, so mixes stay stylistically consistent even across BPM or key changes.",
      },
    ],
  },
  {
    slug: "sip",
    title: "Wildfire VR Research",
    kind: "Immersive media and environmental research",
    role: "Research intern, UCSC Science Internship Program",
    year: "2024",
    outcome: "Wildfire awareness up from 2.15 to 4.31 out of 5 (n = 42)",
    summary:
      "A walkable VR world about California wildfire risk that raised awareness from 2.15 to 4.31 on a 5-point scale in a 42-person study (p < 0.0001).",
    problem:
      "Wildfire risk in California is usually communicated as numbers on a page: acres burned, fire counts, drought indices. The numbers don't land. I wanted to know whether walking through the problem would change what people understood and felt, and to measure it rather than assume it.",
    built: [
      "Built a walkable, narrative VR world in Styly as a three-act journey (thriving landscape, drought and wildfire devastation, AI-protected recovery), sourcing and color-correcting 3D assets from Sketchfab and engineering atmospheric transitions to drive the arc.",
      "Designed a proposed drone-based AI wildfire-detection system: UAVs stream multispectral, thermal and environmental telemetry to a base station that runs fire-risk inference and dispatches suppression to flagged coordinates. Then visualized it inside the world.",
      "Embedded research-backed data panels along a transition tunnel (CAL FIRE acreage statistics, causes, ecological and economic impacts) so the world teaches as it immerses.",
      "Designed the study and ran the stats: a 10-item, 5-point Likert survey before and after the experience for 42 participants, analyzed with a one-tailed paired-sample t-test.",
    ],
    stats: [
      { value: "42", label: "study participants" },
      { value: "4.31", label: "mean awareness after, up from 2.15 (out of 5)" },
      { value: "p < 0.0001", label: "overall significance, paired t-test" },
      { value: "10", label: "survey items across 5 dimensions" },
    ],
    results: [
      "Every measured dimension (wildfire types, prevention, causes, preparedness and information quality) improved on its own, each at p < 0.00001.",
      "The average rating rose 2.2 points, about 43% of the full scale.",
      "The VR world is live on Styly, carrying viewers through a full risk-to-recovery arc.",
    ],
    tools: ["Styly", "Sketchfab", "3D asset composition", "Narrative design", "UAV system architecture", "Canva", "Study design", "Paired t-test", "Likert analysis"],
    links: [{ label: "Walk the VR world", href: "https://gallery.styly.cc/scene/678fc53d-6729-4351-b9a5-1ca5f5449f0d" }],
    visuals: [
      { src: "/work/wildfires/hero.jpg", alt: "VR scene: a path leads out of burning hills toward a recovering landscape." },
      { src: "/work/wildfires/devastation.jpg", alt: "Devastation scene with burning houses and bare trees." },
      { src: "/work/wildfires/drone-data.jpg", alt: "Data panels on wildfire causes and California acreage burned, placed along the transition tunnel." },
    ],
    features: [
      {
        title: "The narrative world",
        text: "A continuous spatial story. Viewers start in clean air with green, dewy grass and wildlife, pass through a transition tunnel where the environment degrades and data panels explain why, emerge into peak-season devastation (burning trees, smoke-red sky, destroyed homes), and finally reach the recovery zone where the AI system has intervened. Understanding builds through movement, not reading.",
      },
      {
        title: "Proposed AI drone detection",
        text: "A fleet of AI-enabled UAVs with multispectral, optical and thermal cameras captures imagery and telemetry (temperature, humidity, wind speed, smoke density) and stays connected to a base station. There, two analyses run in parallel: fire-risk prediction over live conditions and anomaly review of camera feeds. On a positive detection, the drone holds position and suppression support is routed to its exact location.",
      },
      {
        title: "The validation study",
        text: "A pre-survey captured baseline understanding across five dimensions: wildfire types, prevention methods, causes, personal preparedness, and quality of existing information. A parallel post-survey re-measured the same dimensions. A one-tailed paired-sample t-test, chosen for the small-sample t-distribution, quantified the shift.",
      },
    ],
  },
];

export function projectNumber(slug: string): string {
  const i = PROJECTS.findIndex((p) => p.slug === slug);
  return String(i + 1).padStart(2, "0");
}
