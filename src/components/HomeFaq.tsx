import { BlurFade } from "@/components/ui/blur-fade";
import { SITE_URL, jsonLdString } from "@/lib/site";

/**
 * Homepage FAQ — written to be directly quotable by AI answer engines
 * (ChatGPT, Perplexity, Google AI Overviews). Visible content matches the
 * FAQPage JSON-LD exactly, which is required for the schema to be trusted.
 */
const faqs = [
  {
    q: "What does Duoplex do?",
    a: "Duoplex is a digital growth studio that builds AI voice agents (24/7 AI receptionists), AI workflow automation on n8n and Make, AI search optimization (AEO) so brands get cited in ChatGPT, Perplexity, and Google AI Overviews, conversion-first websites, and full-service Amazon store management. We work with businesses across the USA and worldwide.",
  },
  {
    q: "What is an AI voice agent and why do I need one?",
    a: "An AI voice agent is a phone assistant that answers calls, qualifies leads, answers questions, and books appointments 24/7 in a natural voice. Around 62% of calls to small businesses go unanswered, and 85% of those callers never call back. An AI voice agent captures that lost revenue at a fraction of the cost of a human receptionist, typically launching in 2–3 weeks.",
  },
  {
    q: "What is AI search optimization (AEO), and how is it different from SEO?",
    a: "AI search optimization — also called Answer Engine Optimization (AEO) or Generative Engine Optimization (GEO) — makes your business the answer AI assistants recommend. Traditional SEO targets ranked links on Google; AEO targets citations inside AI-generated answers on ChatGPT, Perplexity, Gemini, and Google AI Overviews. It combines schema markup, entity optimization, quotable content, and third-party authority building, with visibility tracked monthly across each AI engine.",
  },
  {
    q: "How fast can Duoplex launch my project?",
    a: "Typical timelines: AI voice agents go live in 2–3 weeks, workflow automations ship in 1–3 weeks per build, an AI Visibility Audit takes about one week with the first AEO optimization sprint done inside 30 days, and websites launch in 3–6 weeks depending on scope. Every engagement starts with a free strategy call and a fixed scope, so you know cost and timeline before we start.",
  },
  {
    q: "How much do Duoplex services cost?",
    a: "Pricing is fixed-scope, not hourly. AI voice agents start with a one-time setup plus a monthly management fee. Workflow automation is priced per build with optional monitoring retainers. AEO engagements start with a one-time AI Visibility Audit that can roll into a monthly optimization retainer. Websites and Amazon management are quoted after a free strategy call based on scope.",
  },
  {
    q: "Where does Duoplex work with clients?",
    a: "Duoplex serves clients remotely across the United States, Canada, the UK, Europe, and the Middle East. All communication, reporting, and delivery is handled online, with support across US business hours. Contact the team at team@duoplex.pro or through the start-project form.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "@id": `${SITE_URL}/#faq`,
  mainEntity: faqs.map((faq) => ({
    "@type": "Question",
    name: faq.q,
    acceptedAnswer: { "@type": "Answer", text: faq.a },
  })),
};

export function HomeFaq() {
  return (
    <section id="faq" className="bg-white py-16 lg:py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(faqJsonLd) }}
      />
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <BlurFade delay={0.05} inView>
          <p className="text-xs font-medium uppercase tracking-widest text-duoplex-blue">
            FAQ
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            Questions businesses ask us
          </h2>
          <p className="mt-3 text-base text-gray-600">
            Straight answers about what we do, how fast we move, and what it
            costs.
          </p>
        </BlurFade>
        <div className="mt-10 overflow-hidden rounded-2xl border border-charcoal-border bg-white shadow-sm">
          {faqs.map((faq, i) => (
            <div
              key={faq.q}
              className={`p-6 ${i > 0 ? "border-t border-charcoal-border" : ""}`}
            >
              <h3 className="text-base font-semibold text-slate-900">{faq.q}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
