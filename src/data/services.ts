import {
  BadgeDollarSign,
  Clapperboard,
  Cloud,
  Code2,
  Cpu,
  Film,
  Layout,
  Megaphone,
  Palette,
  PenTool,
  Rocket,
  Search,
  Server,
  ShoppingCart,
  Store,
  Target,
  TrendingUp,
  Wand2,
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
    label: "Development",
    slug: "development",
    icon: Code2,
    accent: GREEN,
    intro:
      "Fast, resilient engineering across the stack. We ship modern frontends and automate the backend so buyer intent is captured and acted on in real time.",
    services: [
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
        slug: "backend-automation",
        title: "Backend & Automation",
        icon: Server,
        tagline: "Webhooks, CRM sync & lead routing",
        summary:
          "Intelligent cloud backends that capture, route, and act on leads instantly. We eliminate manual admin and make sure no hot lead ever goes cold.",
        capabilities: [
          {
            title: "Multi-channel routing",
            description:
              "Instant WhatsApp, SMS, and email distribution the moment a lead arrives.",
          },
          {
            title: "CRM synchronization",
            description:
              "Live sync linking marketing channels directly to your team's tools.",
          },
          {
            title: "Webhook execution",
            description:
              "Hands-free lead routing through custom database webhooks.",
          },
        ],
        deliverables: [
          "Automation architecture",
          "Webhook & CRM integrations",
          "Notification workflows",
          "Monitoring & alerts",
        ],
        outcomes: [
          { value: "60s", label: "Lead response" },
          { value: "-84%", label: "Manual tasks" },
          { value: "24/7", label: "Always-on" },
        ],
        process: [
          {
            title: "Map flows",
            description: "We diagram every lead path and handoff.",
          },
          {
            title: "Automate",
            description: "Webhooks, routing, and sync wired end-to-end.",
          },
          {
            title: "Monitor",
            description: "Alerts and dashboards keep it reliable.",
          },
        ],
        faqs: [
          {
            q: "Which CRMs and tools can you integrate?",
            a: "HubSpot, Salesforce, Zoho, Google Sheets, WhatsApp and Twilio, Slack, and virtually anything with an API. Custom webhooks cover tools that don't have native integrations.",
          },
          {
            q: "Do we need to replace our current tools?",
            a: "No. We wire the automation around the stack you already use — the goal is to remove manual steps, not force a migration.",
          },
          {
            q: "What happens if an automation fails?",
            a: "Every workflow ships with retries, error alerts, and monitoring dashboards. You find out about issues from us — not from a lost lead.",
          },
          {
            q: "How fast can leads actually be routed?",
            a: "Under sixty seconds from form submission to a notification in your sales channel, including CRM entry and lead scoring along the way.",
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
      {
        slug: "cloud-security",
        title: "Cloud & Security",
        icon: Cloud,
        tagline: "Managed Ubuntu, backups & firewalls",
        summary:
          "High-availability infrastructure and hardened security. We deploy and manage resilient cloud systems so you stay online during traffic spikes and sealed against threats.",
        capabilities: [
          {
            title: "Managed Ubuntu servers",
            description:
              "High-availability deployments tuned for heavy workloads.",
          },
          {
            title: "Failover & backups",
            description:
              "Automated live failover and continuous real-time backups.",
          },
          {
            title: "Cybersecurity",
            description:
              "Advanced firewall configs and end-to-end encryption.",
          },
        ],
        deliverables: [
          "Infrastructure setup",
          "Backup & failover config",
          "Firewall & encryption",
          "Uptime monitoring",
        ],
        outcomes: [
          { value: "99.9%", label: "Uptime" },
          { value: "real-time", label: "Backups" },
          { value: "0", label: "Unpatched vulnerabilities" },
        ],
        process: [
          {
            title: "Provision",
            description: "We stand up resilient, right-sized infrastructure.",
          },
          {
            title: "Harden",
            description: "Firewalls, encryption, and backup loops in place.",
          },
          {
            title: "Maintain",
            description: "Proactive monitoring and patching.",
          },
        ],
        faqs: [
          {
            q: "Can you migrate us without downtime?",
            a: "Yes. We run staged migrations with the new environment fully tested in parallel, then switch traffic over with live failover in place — visitors never notice.",
          },
          {
            q: "What happens if a server goes down at 3 a.m.?",
            a: "Automated failover takes over immediately while our monitoring alerts us. Most incidents are resolved before anyone on your side notices.",
          },
          {
            q: "Do you work with our existing cloud provider?",
            a: "Yes — AWS, DigitalOcean, Hetzner, and most major providers. We can also recommend and provision the most cost-effective setup for your workload.",
          },
          {
            q: "How are backups handled?",
            a: "Continuous, real-time backups stored separately from production, with restores tested regularly. A backup you've never restored is not a backup.",
          },
        ],
      },
    ],
  },
  {
    label: "Marketing & Growth",
    slug: "marketing-growth",
    icon: TrendingUp,
    accent: PURPLE,
    intro:
      "Traffic without optimization is a donation to ad networks. We build ad systems on clean data and real return — turning spend into scalable, profitable acquisition.",
    services: [
      {
        slug: "paid-traffic",
        title: "Paid Traffic",
        icon: Megaphone,
        tagline: "Meta & Google performance campaigns",
        summary:
          "Performance campaigns built on clean tracking and real cash return. We rebuild your pixel architecture and funnel targeted buyers through accounts engineered for ROI.",
        capabilities: [
          {
            title: "Pixel architecture rebuilds",
            description:
              "Complete Meta Business Manager and Google data pixel overhauls.",
          },
          {
            title: "Account structure audits",
            description:
              "Deep structural audits that isolate what's actually profitable.",
          },
          {
            title: "Scalable spend models",
            description:
              "Frameworks that lower CAC while growing profitable volume.",
          },
        ],
        deliverables: [
          "Pixel & tracking rebuild",
          "Campaign structure",
          "Audience architecture",
          "Reporting dashboard",
        ],
        outcomes: [
          { value: "4.8x", label: "ROAS" },
          { value: "-34%", label: "CAC" },
          { value: "98%", label: "Pixel health" },
        ],
        process: [
          {
            title: "Audit",
            description: "We assess tracking, accounts, and spend efficiency.",
          },
          {
            title: "Rebuild",
            description: "Clean pixels and a profitable campaign structure.",
          },
          {
            title: "Scale",
            description: "Tune and expand what proves profitable.",
          },
        ],
        faqs: [
          {
            q: "What's the minimum ad budget to work with you?",
            a: "There's no hard floor — the structure we build scales with spend. What matters is that your budget can generate enough conversion data to optimize against; we'll tell you honestly in the audit.",
          },
          {
            q: "How soon can we expect results?",
            a: "Tracking fixes pay off immediately. Campaigns typically need two to four weeks of learning before efficiency compounds — we share progress weekly so nothing is a black box.",
          },
          {
            q: "Do you fix tracking, or just run ads?",
            a: "Tracking comes first. We rebuild your pixel and server-side (Conversions API) setup before scaling spend, because optimizing on bad data just burns budget faster.",
          },
          {
            q: "How do you report performance?",
            a: "A live dashboard with spend, revenue, CAC, and ROAS in plain numbers, plus a weekly summary of what we changed and why.",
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
        title: "Creative & Motion",
        icon: Clapperboard,
        tagline: "Ad hooks & motion graphic assets",
        summary:
          "High-impact creative built on psychological hooks. We produce motion graphics and ad assets designed to stop the scroll and drive action.",
        capabilities: [
          {
            title: "Motion graphics",
            description:
              "Scroll-stopping animated assets for paid placements.",
          },
          {
            title: "Hook-driven creative",
            description:
              "Concepts built on proven psychological triggers.",
          },
          {
            title: "Creative testing",
            description:
              "Rapid variant production to feed performance testing.",
          },
        ],
        deliverables: [
          "Creative concepts",
          "Motion graphic assets",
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
