import {
  BadgeDollarSign,
  Clapperboard,
  Code2,
  Cpu,
  Film,
  Layout,
  Palette,
  PenTool,
  PhoneCall,
  Rocket,
  ScanSearch,
  Search,
  ShoppingCart,
  Store,
  Target,
  TrendingUp,
  Wand2,
  Workflow,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface Accent {
  text: string;
  bg: string;
  border: string;
  soft: string;
  ring: string;
}

export interface ServiceDetail {
  slug: string;
  title: string;
  icon: LucideIcon;
  tagline: string;
  summary: string;
  overview?: { heading: string; body: string[] };
  capabilities: { title: string; description: string }[];
  deliverables: string[];
  outcomes: { value: string; label: string }[];
  process: { title: string; description: string }[];
  faqs?: { q: string; a: string }[];
}

export interface ServiceCategory {
  label: string;
  slug: string;
  icon: LucideIcon;
  accent: Accent;
  intro: string;
  services: ServiceDetail[];
}

const BLUE: Accent = {
  text: "text-duoplex-blue",
  bg: "bg-duoplex-blue",
  border: "border-duoplex-blue/30",
  soft: "bg-blue-50",
  ring: "hover:border-duoplex-blue/40",
};

const GREEN: Accent = {
  text: "text-duoplex-green",
  bg: "bg-duoplex-green",
  border: "border-duoplex-green/30",
  soft: "bg-emerald-50",
  ring: "hover:border-duoplex-green/40",
};

const PURPLE: Accent = {
  text: "text-purple-500",
  bg: "bg-purple-500",
  border: "border-purple-500/30",
  soft: "bg-purple-50",
  ring: "hover:border-purple-500/40",
};

const ORANGE: Accent = {
  text: "text-orange-500",
  bg: "bg-orange-500",
  border: "border-orange-500/30",
  soft: "bg-orange-50",
  ring: "hover:border-orange-500/40",
};

export const serviceCategories: ServiceCategory[] = [
  {
    label: "Design",
    slug: "design",
    icon: Palette,
    accent: BLUE,
    intro:
      "Interfaces engineered around conversion psychology — not templates. We design experiences that build trust in seconds and turn visitors into buyers.",
    services: [
      {
        slug: "content-design",
        title: "Content Design",
        icon: PenTool,
        tagline: "Message, copy & content that converts",
        summary:
          "We craft the words and content structure that carry your product's value. Clear, persuasive content designed around user intent and conversion — not filler.",
        overview: {
          heading: "Words are part of the interface",
          body: [
            "Content design is the discipline of shaping the words, structure, and information flow of a product so people understand it instantly and act with confidence. At Duoplex we treat copy as a core part of the experience — not decoration bolted on at the end.",
            "We start from your customer's intent: what they are trying to accomplish, the questions they are asking, and the objections holding them back. Every headline, label, empty state, and call to action is written to move them one clear step forward — cutting hesitation and support tickets while lifting conversion.",
            "The outcome is a consistent voice across your marketing pages, product UI, onboarding, and notifications, backed by a documented content system your whole team can rely on to stay on-message as you scale.",
          ],
        },
        capabilities: [
          {
            title: "UX writing & microcopy",
            description:
              "Interface copy that guides users to the next action with total clarity.",
          },
          {
            title: "Messaging & value props",
            description:
              "Positioning and narrative that make your offer obvious in seconds.",
          },
          {
            title: "Content structure",
            description:
              "Information architecture and page flows built around real user intent.",
          },
        ],
        deliverables: [
          "Messaging framework",
          "UX copy for key flows",
          "Voice & tone style guide",
          "Page-by-page content",
        ],
        outcomes: [
          { value: "+31%", label: "CTA clicks" },
          { value: "1", label: "Voice & tone system" },
          { value: "100%", label: "On-message" },
        ],
        process: [
          {
            title: "Discover",
            description:
              "We learn your audience, their intent, and the words they use.",
          },
          {
            title: "Draft",
            description:
              "Messaging and copy mapped to each step of the journey.",
          },
          {
            title: "Refine",
            description: "Tighten, test, and polish for clarity and action.",
          },
        ],
        faqs: [
          {
            q: "How is content design different from copywriting?",
            a: "Copywriting focuses on persuasive marketing text. Content design covers the entire content layer of your product — UX writing, structure, terminology, and messaging — so the whole experience reads clearly and drives action.",
          },
          {
            q: "Do you work from our existing brand voice?",
            a: "Yes. We can adopt and refine your current voice, or build a new voice-and-tone system from scratch, complete with guidelines and real examples your team can follow.",
          },
          {
            q: "What do you need from us to get started?",
            a: "Access to your product or designs, any existing brand or content guidelines, and a short kickoff to align on audience and goals. We handle the rest.",
          },
          {
            q: "Can you collaborate with our designers and developers?",
            a: "Absolutely. We deliver copy inside Figma and in formats your engineers can drop straight into the build, working alongside your team throughout the project.",
          },
        ],
      },
      {
        slug: "ui-ux-design",
        title: "UI/UX Design",
        icon: Layout,
        tagline: "Conversion-first interfaces in Figma",
        summary:
          "We design your product experience around verified conversion psychology. Every screen is fast to grasp, obvious to use, and mobile-first — so paid traffic converts instead of bouncing.",
        capabilities: [
          {
            title: "Wireframes & user flows",
            description:
              "Structure and flow mapped entirely to your conversion funnel.",
          },
          {
            title: "High-fidelity UI",
            description:
              "Pixel-perfect, on-brand interfaces tuned for instant readability.",
          },
          {
            title: "Usability validation",
            description:
              "Prototype testing and iteration before a line of code is written.",
          },
        ],
        deliverables: [
          "UX audit & teardown",
          "Wireframes & user flows",
          "High-fidelity Figma UI",
          "Interactive prototype",
        ],
        outcomes: [
          { value: "2.4x", label: "Avg. conversion lift" },
          { value: "-42%", label: "Bounce rate" },
          { value: "<1.5s", label: "Target load time" },
        ],
        process: [
          {
            title: "Audit",
            description:
              "We map every step of your funnel and pinpoint where visitors drop.",
          },
          {
            title: "Design",
            description:
              "High-fidelity flows designed around your highest-intent actions.",
          },
          {
            title: "Validate",
            description: "Usability checks and iteration before handoff.",
          },
        ],
        faqs: [
          {
            q: "Do we get the Figma source files?",
            a: "Yes. You receive the full Figma workspace — components, styles, and prototypes — with complete ownership. Nothing is locked behind our account.",
          },
          {
            q: "Can you redesign an existing product instead of starting from scratch?",
            a: "Absolutely. We start with a UX audit of your current product, keep what's working, and redesign the flows where users hesitate or drop off.",
          },
          {
            q: "How long does a typical UI/UX project take?",
            a: "Most projects run two to six weeks depending on scope. You see wireframes within the first week and reviewed progress every week after — no long silent stretches.",
          },
          {
            q: "Do you hand off to our developers or build it yourselves?",
            a: "Either. Every design ships with developer-ready specs and an interactive prototype, and our frontend engineering team can take it straight to production if you prefer.",
          },
        ],
      },
      {
        slug: "motion-design",
        title: "Motion Design",
        icon: Film,
        tagline: "Animation & micro-interactions that delight",
        summary:
          "Purposeful motion that guides attention and adds polish — from micro-interactions to full animated sequences that make your product feel alive and premium.",
        capabilities: [
          {
            title: "Micro-interactions",
            description:
              "Subtle feedback and transitions that keep users engaged.",
          },
          {
            title: "UI animation",
            description:
              "Motion that directs attention and communicates state changes.",
          },
          {
            title: "Motion assets",
            description:
              "Lottie and After Effects assets exported ready for the web.",
          },
        ],
        deliverables: [
          "Motion principles",
          "Animated prototypes",
          "Lottie / export assets",
          "Implementation specs",
        ],
        outcomes: [
          { value: "2.1x", label: "Engagement" },
          { value: "60fps", label: "Smooth motion" },
          { value: "1", label: "Motion system" },
        ],
        process: [
          {
            title: "Storyboard",
            description:
              "We define the key moments motion should reinforce.",
          },
          {
            title: "Animate",
            description: "Purposeful, performant motion crafted to spec.",
          },
          {
            title: "Handoff",
            description: "Assets and specs ready for engineering.",
          },
        ],
        faqs: [
          {
            q: "Will animations slow down our site?",
            a: "No. Every animation is built to a performance budget — lightweight Lottie files, CSS, and GPU-friendly transforms targeting a steady 60fps, even on mid-range phones.",
          },
          {
            q: "What formats do you deliver?",
            a: "Lottie JSON for the web, MP4/WebM for video placements, After Effects source files, and implementation specs with exact timing and easing values.",
          },
          {
            q: "Can you add motion to a product that's already live?",
            a: "Yes. We audit your existing interface, identify the moments where motion adds clarity or delight, and layer it in without a redesign.",
          },
          {
            q: "Do you implement the animations in code?",
            a: "We can. Assets come with specs your engineers can follow, or our frontend team implements them directly using GSAP, Framer Motion, or CSS.",
          },
        ],
      },
      {
        slug: "ai-design-automation",
        title: "AI Design Automation",
        icon: Wand2,
        tagline: "AI-accelerated design workflows",
        summary:
          "We embed AI into your design pipeline — automating asset generation, variant production, and repetitive design ops so your team ships more, faster, without losing quality.",
        capabilities: [
          {
            title: "AI asset generation",
            description:
              "Automated production of on-brand images, icons, and variations.",
          },
          {
            title: "Automated variants",
            description:
              "Rapid multi-variant output to feed testing and localization.",
          },
          {
            title: "Design ops automation",
            description:
              "Pipelines that remove repetitive, manual design tasks.",
          },
        ],
        deliverables: [
          "AI workflow setup",
          "Prompt & asset library",
          "Automation pipelines",
          "Team playbook",
        ],
        outcomes: [
          { value: "3x", label: "Design velocity" },
          { value: "-70%", label: "Repetitive work" },
          { value: "scale", label: "Variant output" },
        ],
        process: [
          {
            title: "Assess",
            description:
              "We find the highest-leverage tasks to automate first.",
          },
          {
            title: "Automate",
            description: "AI workflows wired into your design tooling.",
          },
          {
            title: "Enable",
            description: "We train your team to run it independently.",
          },
        ],
        faqs: [
          {
            q: "Which AI tools do you work with?",
            a: "We're tool-agnostic. Depending on your workflow we combine Figma plugins, image models like Midjourney and Stable Diffusion, and custom pipelines built around your design system.",
          },
          {
            q: "Will AI-generated assets stay on-brand?",
            a: "Yes. We build brand-trained prompt libraries and review loops around your guidelines, so generated output follows your colors, style, and tone — not generic AI aesthetics.",
          },
          {
            q: "Is our design data safe?",
            a: "We use private workspaces and providers that don't train on your data. Sensitive brand assets never enter public model training.",
          },
          {
            q: "Will our team be able to run this without you?",
            a: "That's the goal. Every engagement ends with a documented playbook and hands-on training sessions so your designers operate the workflows independently.",
          },
        ],
      },
    ],
  },
  {
    label: "AI & Development",
    slug: "development",
    icon: Code2,
    accent: GREEN,
    intro:
      "AI that answers, automates, and acts — backed by fast, resilient engineering. From voice agents that never miss a call to workflows that run your back office on autopilot.",
    services: [
      {
        slug: "ai-voice-agents",
        title: "AI Voice Agents",
        icon: PhoneCall,
        tagline: "24/7 AI receptionists that never miss a call",
        summary:
          "62% of calls to small businesses go unanswered — and 85% of those callers never call back. We deploy AI voice agents that answer every call, qualify the lead, and book the appointment, 24/7, for a fraction of a receptionist's cost.",
        overview: {
          heading: "Every missed call is a missed customer",
          body: [
            "The average small business loses six figures a year to missed calls. A caller who hits voicemail rarely leaves a message — they simply dial your competitor. An AI voice agent removes that leak entirely: every call is answered on the first ring, at 2 p.m. or 2 a.m.",
            "Our agents are trained on your business — your services, pricing, service area, and FAQs. They qualify the caller, answer common questions in a natural human voice, book directly into your calendar, and route urgent or complex calls to a real person with a full summary attached.",
            "The math is simple: a full-time receptionist costs $50,000+ per year and covers 40 hours a week. An AI voice agent covers all 168 hours for a small monthly fee — and one recovered job often pays for months of service. It's the highest-ROI automation a service business can buy in 2026.",
          ],
        },
        capabilities: [
          {
            title: "24/7 call answering & booking",
            description:
              "Natural-voice agents that answer instantly and book appointments straight into your calendar.",
          },
          {
            title: "Lead qualification & routing",
            description:
              "Every caller is qualified, logged to your CRM, and urgent calls escalate to a human.",
          },
          {
            title: "Trained on your business",
            description:
              "Custom knowledge of your services, pricing, and policies — no generic scripts.",
          },
        ],
        deliverables: [
          "Custom voice agent setup",
          "Calendar & CRM integration",
          "Call flows & escalation rules",
          "Call recordings & weekly reports",
        ],
        outcomes: [
          { value: "100%", label: "Calls answered" },
          { value: "24/7", label: "Coverage, including after-hours" },
          { value: "-90%", label: "Cost vs. human receptionist" },
        ],
        process: [
          {
            title: "Demo",
            description:
              "We build a working agent on your real business info and let you call it.",
          },
          {
            title: "Launch",
            description:
              "Phone number, calendar, and CRM wired in — live within days.",
          },
          {
            title: "Optimize",
            description:
              "We review transcripts weekly and keep tuning answers and booking rates.",
          },
        ],
        faqs: [
          {
            q: "Will callers know they're talking to an AI?",
            a: "Modern voice models have crossed the threshold where calls feel natural and helpful. We disclose it where required, and most callers simply care that their question was answered and their appointment was booked — instantly, with no hold music.",
          },
          {
            q: "What happens when a call is too complex for the agent?",
            a: "The agent transfers to your team live, or takes a structured message and sends an instant summary by SMS, email, or Slack. Nothing gets guessed — anything uncertain escalates to a human.",
          },
          {
            q: "Which businesses benefit most?",
            a: "High-call-volume services where a missed call is a lost job: HVAC, plumbing, roofing, dental and medical practices, law firms, real estate, and salons. If your phone rings while your team is busy, this pays for itself.",
          },
          {
            q: "How fast can we go live?",
            a: "Most agents launch within one to two weeks: a few days to train the agent on your business and integrate your calendar and CRM, then a supervised launch period while we tune it on real calls.",
          },
        ],
      },
      {
        slug: "frontend-engineering",
        title: "Frontend Engineering",
        icon: Code2,
        tagline: "Next.js, Shadcn & edge-fast builds",
        summary:
          "Production frontends built on Next.js with zero server lag. We turn designs into blazing-fast, accessible, SEO-ready experiences deployed on the edge.",
        capabilities: [
          {
            title: "Next.js & Shadcn pipelines",
            description:
              "Modern, maintainable builds with sub-1.5s load times.",
          },
          {
            title: "Edge deployment",
            description:
              "Globally distributed rendering and aggressive CDN caching.",
          },
          {
            title: "Micro-interactions",
            description:
              "Advanced browser interactions that keep users engaged.",
          },
        ],
        deliverables: [
          "Component-driven codebase",
          "Edge deployment setup",
          "Performance & SEO tuning",
          "CI/CD pipeline",
        ],
        outcomes: [
          { value: "<1.5s", label: "Load time" },
          { value: "99+", label: "Lighthouse score" },
          { value: "99.2%", label: "Cache hit rate" },
        ],
        process: [
          {
            title: "Architect",
            description: "We plan a fast, scalable frontend architecture.",
          },
          {
            title: "Build",
            description: "Componentized, tested, and performance-budgeted code.",
          },
          {
            title: "Ship",
            description: "Edge deploy with monitoring and CI/CD.",
          },
        ],
        faqs: [
          {
            q: "What stack do you build with?",
            a: "Next.js and React with Tailwind and Shadcn UI, deployed to edge platforms like Vercel. It's a modern, widely adopted stack any engineering team can maintain.",
          },
          {
            q: "Can you migrate our WordPress or legacy site?",
            a: "Yes. We run staged migrations with full URL mapping and redirects, so you keep your search rankings while gaining a dramatically faster site.",
          },
          {
            q: "Who owns the code?",
            a: "You do. The repository, the CI/CD pipeline, and the deployment accounts are all yours from day one — no lock-in.",
          },
          {
            q: "Do you provide support after launch?",
            a: "Yes. We offer maintenance retainers covering monitoring, dependency updates, performance checks, and new feature work as you grow.",
          },
        ],
      },
      {
        slug: "ai-workflow-automation",
        title: "AI Workflow Automation",
        icon: Workflow,
        tagline: "Fixed-scope automations that replace busywork",
        summary:
          "Productized AI automations built on n8n and Make — lead qualification, review requests, outreach pipelines, and back-office workflows. Fixed scope, fixed price, live in weeks, with hours of manual work removed every day.",
        overview: {
          heading: "You don't need an AI strategy. You need one workflow that works.",
          body: [
            "Most businesses know they should be using AI — the blocker is knowing where to start. We solve that with fixed-scope automation packages that target the workflows eating the most hours: qualifying inbound leads, chasing reviews, running outreach, and processing documents and intake.",
            "Every automation is built on proven orchestration platforms like n8n and Make, wired into the tools you already use, with AI steps (GPT, Claude) handling the classification, drafting, and decision-making that used to need a human.",
            "Because packages are productized, you know the price and the outcome before we start — and a monthly retainer keeps everything monitored, maintained, and improving as your volume grows.",
          ],
        },
        capabilities: [
          {
            title: "Lead capture & qualification",
            description:
              "Every inbound lead scored, enriched, routed, and answered within 60 seconds.",
          },
          {
            title: "Back-office automation",
            description:
              "Document intake, invoicing, and data entry handled by AI-powered pipelines.",
          },
          {
            title: "CRM & multi-channel sync",
            description:
              "WhatsApp, SMS, email, and CRM wired together so nothing is copied by hand.",
          },
        ],
        deliverables: [
          "Automation audit & roadmap",
          "n8n / Make workflow builds",
          "CRM & webhook integrations",
          "Monitoring, alerts & retainer support",
        ],
        outcomes: [
          { value: "60s", label: "Lead response" },
          { value: "-84%", label: "Manual tasks" },
          { value: "24/7", label: "Always-on" },
        ],
        process: [
          {
            title: "Audit",
            description:
              "We find the workflow where automation saves the most hours first.",
          },
          {
            title: "Automate",
            description: "Fixed-scope build on n8n or Make, wired end-to-end.",
          },
          {
            title: "Monitor",
            description: "Alerts, dashboards, and monthly tuning keep it reliable.",
          },
        ],
        faqs: [
          {
            q: "What does a typical automation package cost?",
            a: "Packages are fixed-scope: entry automations like review requests or lead qualification start around $1,000, multi-step pipelines run $2,500–$5,000, and AI-powered workflows with GPT or Claude steps range higher. You know the price before we build.",
          },
          {
            q: "Which tools can you integrate?",
            a: "HubSpot, Salesforce, Zoho, Google Sheets, WhatsApp and Twilio, Slack, and virtually anything with an API. n8n and Make cover hundreds of native integrations, and custom webhooks handle the rest.",
          },
          {
            q: "Do we need to replace our current tools?",
            a: "No. We wire the automation around the stack you already use — the goal is to remove manual steps, not force a migration.",
          },
          {
            q: "What happens if an automation fails?",
            a: "Every workflow ships with retries, error alerts, and monitoring dashboards. You find out about issues from us — not from a lost lead.",
          },
        ],
      },
      {
        slug: "ai-agents-llm",
        title: "AI Agents & LLM",
        icon: Cpu,
        tagline: "Autonomous workflows on your data",
        summary:
          "Custom AI agents trained on your business. We build autonomous workflows that qualify leads, triage requests, and execute complex logic around the clock.",
        capabilities: [
          {
            title: "Custom AI agents",
            description:
              "Autonomous agents trained on your internal documentation.",
          },
          {
            title: "LLM integrations",
            description:
              "Production API connectors bridging LLMs to your software stack.",
          },
          {
            title: "Agentic workflows",
            description:
              "Automated triage and operational logic that runs itself.",
          },
        ],
        deliverables: [
          "Agent architecture",
          "Knowledge base ingestion",
          "LLM API integration",
          "Guardrails & evaluation",
        ],
        outcomes: [
          { value: "24/7", label: "Lead filtering" },
          { value: "-70%", label: "Response cost" },
          { value: "0", label: "Missed after-hours leads" },
        ],
        process: [
          {
            title: "Scope",
            description: "We identify high-value tasks to automate first.",
          },
          {
            title: "Train",
            description: "Agents grounded in your data with guardrails.",
          },
          {
            title: "Deploy",
            description: "Integrated into your stack and monitored.",
          },
        ],
        faqs: [
          {
            q: "Is our business data safe with the AI?",
            a: "Yes. Agents run with scoped access, encrypted storage, and providers that don't train on your data. Your internal documents never leave your controlled environment.",
          },
          {
            q: "How do you stop the agent from giving wrong answers?",
            a: "Agents are grounded strictly in your documentation, wrapped in guardrails, and evaluated against test cases before launch. Anything uncertain is escalated to a human instead of guessed.",
          },
          {
            q: "Which AI models do you use?",
            a: "The best fit for each task — OpenAI, Anthropic, or open-source models. Architectures are built model-agnostic so you can swap providers as pricing and quality evolve.",
          },
          {
            q: "What should we automate first?",
            a: "High-volume, repetitive work with clear rules: lead qualification, support triage, FAQ handling, and internal lookups. We scope the highest-ROI task and start there.",
          },
        ],
      },
    ],
  },
  {
    label: "AI Search & Growth",
    slug: "marketing-growth",
    icon: TrendingUp,
    accent: PURPLE,
    intro:
      "Your buyers now shortlist vendors inside ChatGPT before they ever hit Google. We make AI engines cite your brand — then convert that visibility into pipeline with funnels built on clean data.",
    services: [
      {
        slug: "ai-search-optimization",
        title: "AI Search Optimization",
        icon: ScanSearch,
        tagline: "Get cited by ChatGPT, Perplexity & AI Overviews",
        summary:
          "Buyers now research vendors inside ChatGPT, Perplexity, and Google AI Overviews before they ever click a link. We optimize your brand to be the answer AI engines cite — the #1 new growth channel of 2026.",
        overview: {
          heading: "If AI can't vouch for you, you're invisible",
          body: [
            "Answer Engine Optimization (AEO) — also called GEO — is the discipline of structuring your content, schema, and authority signals so AI platforms cite your brand when answering buyer questions. Nearly 9 in 10 B2B buyers now use generative AI during vendor research; brands the machines can't vouch for lose the deal before outreach even lands.",
            "We start with an AI Visibility Audit: a full report of how your brand currently appears across ChatGPT, Perplexity, Gemini, and Google AI Overviews versus your competitors — which prompts you win, which you lose, and why.",
            "Then we close the gaps: entity and schema optimization, citation-ready content built around real buyer prompts, and the off-site authority work that carries most of the weight in AI synthesis. Every month you see exactly which AI engines cite you, for which questions, and how that trends.",
          ],
        },
        capabilities: [
          {
            title: "AI Visibility Audit",
            description:
              "How your brand appears across ChatGPT, Perplexity, Gemini, and AI Overviews — mapped prompt by prompt.",
          },
          {
            title: "Entity & schema optimization",
            description:
              "Structured data and content formatting that makes your pages easy for AI engines to extract and cite.",
          },
          {
            title: "Authority & citation building",
            description:
              "Earned mentions in the sources AI engines trust — the most durable ranking signal in AI search.",
          },
        ],
        deliverables: [
          "AI Visibility Report (30-day audit)",
          "Schema & entity optimization",
          "Citation-ready content strategy",
          "Monthly AI citation tracking",
        ],
        outcomes: [
          { value: "4+", label: "AI engines tracked" },
          { value: "30d", label: "To first visibility report" },
          { value: "94%", label: "Of CMOs increasing AEO spend" },
        ],
        process: [
          {
            title: "Audit",
            description:
              "30-day AI Visibility Report across every major AI engine.",
          },
          {
            title: "Optimize",
            description:
              "Schema, entities, and content rebuilt for AI citation.",
          },
          {
            title: "Earn",
            description:
              "Authority building and monthly citation tracking that compounds.",
          },
        ],
        faqs: [
          {
            q: "How is AEO different from SEO?",
            a: "SEO optimizes for ranked links; AEO optimizes for being cited inside AI-generated answers. The work overlaps — content, schema, authority — but AEO targets how models extract, synthesize, and recommend. Done right, it strengthens your traditional SEO too.",
          },
          {
            q: "How do you measure results?",
            a: "We track which prompts your brand is cited for across ChatGPT, Perplexity, Gemini, and Google AI Overviews, benchmarked against competitors, plus referral traffic and pipeline from AI sources. You get a plain-numbers monthly report.",
          },
          {
            q: "How long until AI engines start citing us?",
            a: "Schema and content fixes can show up within weeks as models refresh. Durable citation growth — earned through authority building — typically compounds over two to four months. The audit sets realistic targets for your category.",
          },
          {
            q: "Do we still need traditional SEO?",
            a: "Yes — AI engines learn from the same web Google indexes, so a healthy organic foundation feeds AEO. We treat them as one system: SEO keeps you indexed and ranked, AEO makes you the answer.",
          },
        ],
      },
      {
        slug: "funnel-optimization",
        title: "Funnel Optimization",
        icon: Target,
        tagline: "Split testing & smart retargeting",
        summary:
          "Granular funnel splitting that separates cold acquisition from warm retargeting — so every stage is measured, tested, and improved.",
        capabilities: [
          {
            title: "Funnel splitting",
            description:
              "Isolate cold targets from hot remarketing for precise control.",
          },
          {
            title: "Split testing",
            description:
              "Structured experiments on creative, offers, and pages.",
          },
          {
            title: "Retargeting systems",
            description:
              "Sequenced remarketing that recovers lost intent.",
          },
        ],
        deliverables: [
          "Funnel map",
          "Experiment roadmap",
          "Retargeting sequences",
          "Conversion reporting",
        ],
        outcomes: [
          { value: "+120%", label: "Funnel throughput" },
          { value: "3", label: "Segmented stages" },
          { value: "continuous", label: "Testing" },
        ],
        process: [
          {
            title: "Segment",
            description: "We split the funnel into measurable stages.",
          },
          {
            title: "Test",
            description: "Structured experiments at each step.",
          },
          {
            title: "Compound",
            description: "Winning variants roll forward continuously.",
          },
        ],
        faqs: [
          {
            q: "How much traffic do we need for split testing?",
            a: "Enough to reach statistical significance in a reasonable window. If volume is low, we sequence tests by expected impact and test bigger swings first, so learning never stalls.",
          },
          {
            q: "Do you work with our existing campaigns?",
            a: "Yes. We layer funnel segmentation and testing on top of your current setup — no need to pause or rebuild what's already running.",
          },
          {
            q: "What do you actually test?",
            a: "Offers, creative, landing pages, audience splits, and retargeting sequences — prioritized by where the funnel data shows the biggest leak.",
          },
          {
            q: "When do improvements show up?",
            a: "First experiments launch within the first couple of weeks. Gains compound from there as winning variants roll forward into the next round.",
          },
        ],
      },
      {
        slug: "creative-motion",
        title: "AI Creative Production",
        icon: Clapperboard,
        tagline: "UGC-style video & ad creative at AI speed",
        summary:
          "High-impact video and ad creative produced with AI — UGC-style videos without a film crew, motion graphics, and hook-driven variants shipped in days, not weeks.",
        capabilities: [
          {
            title: "AI video generation",
            description:
              "UGC-style ads and product videos produced with AI avatars and generation models — no film crew needed.",
          },
          {
            title: "Hook-driven creative",
            description:
              "Concepts built on proven psychological triggers.",
          },
          {
            title: "Rapid variant production",
            description:
              "AI-accelerated batches that keep testing pipelines fed with fresh creative.",
          },
        ],
        deliverables: [
          "Creative concepts",
          "AI-generated video & motion assets",
          "Variant sets for testing",
          "Platform-ready exports",
        ],
        outcomes: [
          { value: "2x", label: "Thumb-stop rate" },
          { value: "+", label: "Creative velocity" },
          { value: "multi", label: "Platform ready" },
        ],
        process: [
          {
            title: "Ideate",
            description: "Hooks and angles mapped to your audience.",
          },
          {
            title: "Produce",
            description: "Motion and static assets in testable batches.",
          },
          {
            title: "Iterate",
            description: "Double down on what performs.",
          },
        ],
        faqs: [
          {
            q: "Do we need to provide footage or brand assets?",
            a: "A brand kit helps, but it's not required. We can produce concepts entirely from scratch using motion graphics, stock, and AI-assisted production.",
          },
          {
            q: "Which platforms are the assets made for?",
            a: "Meta, TikTok, YouTube, and display — each delivered in the right aspect ratios, durations, and safe zones for its placement.",
          },
          {
            q: "How many variants do we get?",
            a: "Creative ships in testable batches — multiple hooks and formats per concept — so your media buyer always has fresh variants to rotate in.",
          },
          {
            q: "How fast is turnaround?",
            a: "The first batch typically lands within one to two weeks, with faster iteration cycles once the visual system is established.",
          },
        ],
      },
      {
        slug: "ecommerce-growth",
        title: "E-Commerce Growth",
        icon: ShoppingCart,
        tagline: "Cross-border headless commerce",
        summary:
          "Decoupled, high-performance commerce built to sell across borders. We remove checkout friction, bypass merchant restrictions, and handle flash-sale volume without crashing.",
        capabilities: [
          {
            title: "Headless commerce",
            description:
              "Decoupled storefronts syncing global checkout APIs on the edge.",
          },
          {
            title: "Cross-border payments",
            description:
              "Multi-currency routing and localized checkout that reduces rejections.",
          },
          {
            title: "Inventory sync",
            description:
              "Instant stock updates and near-zero loading lag.",
          },
        ],
        deliverables: [
          "Headless storefront",
          "Payment gateway integrations",
          "Multi-currency setup",
          "Load & scale testing",
        ],
        outcomes: [
          { value: "+184%", label: "Checkout conversion" },
          { value: "0.8s", label: "Store load time" },
          { value: "global", label: "Payment coverage" },
        ],
        process: [
          {
            title: "Architect",
            description: "We design a fast, decoupled commerce stack.",
          },
          {
            title: "Integrate",
            description: "Payments, currencies, and inventory wired in.",
          },
          {
            title: "Scale",
            description: "Load-tested for spikes and flash sales.",
          },
        ],
        faqs: [
          {
            q: "Which platforms do you build on?",
            a: "Headless storefronts on Next.js connected to commerce backends like Shopify, Medusa, or custom APIs — you get platform reliability with none of the theme limitations.",
          },
          {
            q: "Can you handle international payments?",
            a: "Yes. Multi-currency routing, localized payment methods, and checkout flows tuned per region — which directly reduces payment rejections abroad.",
          },
          {
            q: "Will the store survive a flash sale?",
            a: "That's the point of the architecture. Edge caching and load testing mean traffic spikes hit the CDN, not your backend.",
          },
          {
            q: "Can you migrate our existing store?",
            a: "Yes. Products, customers, and order history move over in a staged migration with URLs and SEO preserved throughout.",
          },
        ],
      },
    ],
  },
  {
    label: "Amazon Growth",
    slug: "amazon-growth",
    icon: Store,
    accent: ORANGE,
    intro:
      "Amazon is the world's biggest shelf — but only if shoppers find you and buy. We run your Amazon store end to end: listings that rank, ads that pay for themselves, and an account that never gets in trouble.",
    services: [
      {
        slug: "amazon-account-management",
        title: "Account Management",
        icon: Store,
        tagline: "Your Amazon store, run for you A to Z",
        summary:
          "Running an Amazon store is a full-time job. We take the whole operation off your plate — account health, inventory planning, customer issues, and day-to-day operations — so you focus on your product while we keep sales moving.",
        overview: {
          heading: "Focus on your product, not the dashboard",
          body: [
            "Between suppressed listings, stranded inventory, policy warnings, and restock math, Amazon quietly eats your week. Our account management service exists so it doesn't eat yours.",
            "We become the team behind your Seller Central account: monitoring account health daily, resolving listing and inventory issues before they cost sales, planning restocks with real forecasts, and reporting back in plain numbers you can act on.",
            "You get one accountable team that already knows your catalog, your margins, and your goals — not a ticket queue.",
          ],
        },
        capabilities: [
          {
            title: "Account health monitoring",
            description:
              "Daily checks that catch suppressed listings and policy flags before they hurt sales.",
          },
          {
            title: "Inventory forecasting",
            description:
              "Restock planning that prevents stockouts and costly overstock fees.",
          },
          {
            title: "Full store operations",
            description:
              "Case handling, catalog fixes, and reporting handled end to end.",
          },
        ],
        deliverables: [
          "Full account audit",
          "Weekly health reports",
          "Inventory restock plan",
          "Issue resolution & case handling",
        ],
        outcomes: [
          { value: "0", label: "Missed policy issues" },
          { value: "24/7", label: "Account monitoring" },
          { value: "A–Z", label: "Store operations covered" },
        ],
        process: [
          {
            title: "Audit",
            description:
              "We review your account health, listings, and inventory flow.",
          },
          {
            title: "Stabilize",
            description: "Fix suppressed listings, flags, and stock gaps first.",
          },
          {
            title: "Operate",
            description: "Ongoing management with clear weekly reporting.",
          },
        ],
        faqs: [
          {
            q: "Do you need full access to our Seller Central account?",
            a: "We work through Amazon's user permissions system, so you grant us only the access levels we need. You always keep full ownership and control of your account.",
          },
          {
            q: "Can you take over an account that's already in trouble?",
            a: "Yes. Recovering account health — suppressed listings, stranded inventory, policy warnings — is usually the first thing we fix before moving to growth.",
          },
          {
            q: "Which marketplaces do you support?",
            a: "The US, Canada, UK, EU, and UAE marketplaces, including cross-listing your catalog as you expand into new regions.",
          },
          {
            q: "How do we know what you're doing each week?",
            a: "You get a weekly health report in plain numbers — sales, issues found and fixed, inventory position — plus a direct channel to the team managing your account.",
          },
        ],
      },
      {
        slug: "amazon-listing-optimization",
        title: "Listing & A+ Content",
        icon: Search,
        tagline: "Listings that rank on page one and convert",
        summary:
          "Your listing is your salesperson working 24/7. We write keyword-rich titles, bullets, and backend terms that push you up the search results, then add A+ Content and images that turn browsers into buyers.",
        capabilities: [
          {
            title: "Amazon SEO copywriting",
            description:
              "Titles, bullets, and backend keywords built from real search data.",
          },
          {
            title: "A+ Content design",
            description:
              "Premium brand pages that build trust and lift conversion.",
          },
          {
            title: "Image & content strategy",
            description:
              "Main images and galleries designed to win the click.",
          },
        ],
        deliverables: [
          "Keyword research report",
          "Optimized titles & bullets",
          "A+ Content modules",
          "Backend keyword setup",
        ],
        outcomes: [
          { value: "+", label: "Organic ranking" },
          { value: "+38%", label: "Conversion lift" },
          { value: "24/7", label: "Selling for you" },
        ],
        process: [
          {
            title: "Research",
            description:
              "We find the exact keywords your buyers actually search.",
          },
          {
            title: "Rewrite",
            description: "Copy and content rebuilt to rank and persuade.",
          },
          {
            title: "Test",
            description: "We measure, compare, and keep improving.",
          },
        ],
        faqs: [
          {
            q: "How long until rankings improve?",
            a: "New keywords index within days. Meaningful ranking movement typically shows in two to six weeks, depending on category competitiveness and your review base.",
          },
          {
            q: "Do we need Brand Registry for A+ Content?",
            a: "Yes, A+ Content requires Brand Registry. If you're not enrolled yet, we guide you through the process — it also unlocks Stores and better brand protection.",
          },
          {
            q: "Do you handle product images too?",
            a: "Yes. We plan and design the full gallery — main image, infographics, and lifestyle shots — because images decide the click as much as keywords decide the ranking.",
          },
          {
            q: "Can you optimize our whole catalog?",
            a: "Yes. We prioritize by revenue impact: hero ASINs first, then roll the proven structure out across the rest of the catalog.",
          },
        ],
      },
      {
        slug: "amazon-ppc",
        title: "Amazon PPC",
        icon: BadgeDollarSign,
        tagline: "Sponsored ads tuned for profit, not just clicks",
        summary:
          "Most Amazon ad accounts quietly leak money on the wrong keywords. We structure Sponsored Products, Brands, and Display campaigns around one goal — profitable sales — then optimize bids and targets week after week.",
        capabilities: [
          {
            title: "Campaign architecture",
            description:
              "Clean, structured campaigns you can actually read and scale.",
          },
          {
            title: "Bid & keyword optimization",
            description:
              "Continuous tuning that cuts wasted spend and lowers ACoS.",
          },
          {
            title: "Transparent reporting",
            description:
              "Plain-numbers dashboards — spend, sales, and profit, no jargon.",
          },
        ],
        deliverables: [
          "Ad account audit",
          "Campaign structure rebuild",
          "Weekly optimization",
          "Performance dashboard",
        ],
        outcomes: [
          { value: "-30%", label: "Wasted ad spend" },
          { value: "ACoS", label: "Optimized weekly" },
          { value: "100%", label: "Spend transparency" },
        ],
        process: [
          {
            title: "Audit",
            description: "We find where your ad budget is leaking today.",
          },
          {
            title: "Rebuild",
            description: "Campaigns restructured around profitable keywords.",
          },
          {
            title: "Optimize",
            description: "Weekly bid and target tuning that compounds.",
          },
        ],
        faqs: [
          {
            q: "What ad budget do we need?",
            a: "We work with modest budgets — a clean campaign structure makes small budgets efficient, and the same structure scales as profit allows spend to grow.",
          },
          {
            q: "What ACoS should we expect?",
            a: "It depends on your margins and category. We set the target from your actual profit goal — sometimes a higher ACoS is right for launch, lower for harvest.",
          },
          {
            q: "How quickly does wasted spend drop?",
            a: "Usually within the first two weeks. Negative keywords, bid corrections, and cutting broad-match leaks are the first moves after the audit.",
          },
          {
            q: "Do you manage everything or just advise?",
            a: "Full management: structure, bids, keywords, and budgets tuned weekly, with a plain-numbers dashboard so you always see spend, sales, and profit.",
          },
        ],
      },
      {
        slug: "amazon-launch-growth",
        title: "Launch & Growth Strategy",
        icon: Rocket,
        tagline: "Data-backed roadmaps for new & scaling products",
        summary:
          "A great product with a weak launch never reaches its potential. We build your launch plan — pricing, keywords, promotions, and ranking strategy — then keep scaling what works as your catalog grows.",
        capabilities: [
          {
            title: "Launch roadmaps",
            description:
              "Step-by-step plans covering pricing, promos, and ranking.",
          },
          {
            title: "Competitor analysis",
            description:
              "We map competitor gaps you can win before spending a dollar.",
          },
          {
            title: "Growth scaling",
            description:
              "Seasonal pushes and catalog expansion built on real data.",
          },
        ],
        deliverables: [
          "Market & competitor analysis",
          "Launch strategy document",
          "Ranking keyword plan",
          "90-day growth roadmap",
        ],
        outcomes: [
          { value: "90d", label: "Structured growth plan" },
          { value: "1st", label: "Page ranking target" },
          { value: "data", label: "Every decision backed" },
        ],
        process: [
          {
            title: "Analyze",
            description: "Market, competitors, and pricing mapped in detail.",
          },
          {
            title: "Launch",
            description: "Coordinated listings, ads, and promotions go live.",
          },
          {
            title: "Grow",
            description: "We double down on what the data proves works.",
          },
        ],
        faqs: [
          {
            q: "Is this only for brand-new products?",
            a: "No. We build launch plans for new products, but also re-launch strategies for listings that stalled and scaling roadmaps for products already selling.",
          },
          {
            q: "How long does it take to reach page one?",
            a: "It varies by category and competition. The 90-day roadmap sets realistic ranking milestones, and every promotion and keyword push is sequenced toward them.",
          },
          {
            q: "Do you execute the plan or just hand us a document?",
            a: "Both are possible. Most clients have us execute end to end — listings, PPC, and account operations — through our other Amazon services, all coordinated under the same strategy.",
          },
          {
            q: "Can you help us expand to other marketplaces?",
            a: "Yes. Once your home marketplace is profitable, we map expansion into the US, UK, EU, Canada, or UAE with localized listings and per-market pricing.",
          },
        ],
      },
    ],
  },
];

export const allServices: (ServiceDetail & {
  category: string;
  categorySlug: string;
  accent: Accent;
})[] = serviceCategories.flatMap((category) =>
  category.services.map((service) => ({
    ...service,
    category: category.label,
    categorySlug: category.slug,
    accent: category.accent,
  }))
);

export function getServiceBySlug(slug: string) {
  return allServices.find((service) => service.slug === slug);
}

export function getRelatedServices(slug: string) {
  const current = getServiceBySlug(slug);
  if (!current) return [];
  return allServices.filter(
    (service) =>
      service.categorySlug === current.categorySlug && service.slug !== slug
  );
}
