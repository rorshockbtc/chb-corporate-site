import { useState } from "react";
import { Link } from "wouter";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { Smile } from "@/components/brand/smile";
import { RiseLines, FadeUp } from "@/components/brand/motion";
import { PageClose, type CloseCardItem } from "@/components/brand/page-close";
import { Seo } from "@/components/brand/seo";
import { PRODUCT_COLORS } from "@/lib/product-colors";
import { trackEvent } from "@/lib/ga4";

const EASE = [0.22, 1, 0.36, 1] as const;

const PROCESS = [
  {
    n: "01",
    t: "Send the problem.",
    color: "#0A9BE0",
    mark: "?",
    b: "A link to your current site or app, plus a few sentences on what's broken or what you want. No RFP, no discovery deck, no 40-question intake form.",
  },
  {
    n: "02",
    t: "I pull it apart.",
    color: "#3FA535",
    mark: "{ }",
    b: "I pull down what you have today, audit the stack, content, and hosting, and come back with a fixed scope and a fixed price—usually within two business days.",
  },
  {
    n: "03",
    t: "You get it rebuilt.",
    color: "#FE299E",
    mark: ": - ]",
    b: "A faster, cleaner, deployed rebuild—or a migration off whatever's holding you back. You get the repository, the docs, and BANG! so you can edit it yourself.",
  },
];

const JOBS = [
  { who: "Fix the whole website", color: "#0A9BE0", line: "Slow, dated, hard to edit, or just embarrassing. We rebuild it properly and hand you the keys." },
  { who: "Migrate off a bad setup", color: "#3FA535", line: "Stuck on aging WordPress, a page-builder, or an agency that holds your site hostage? We move you to something you own." },
  { who: "Build a small web app", color: "#FE299E", line: "Booking, intake, dashboards, internal tools—the thing your team currently does in five spreadsheets." },
  { who: "Build something from scratch", color: "#0A9BE0", line: "A new product, platform, or prototype. Banking, healthcare, schools, Main Street—we've shipped in all of them." },
];

const WEEK = [
  { d: "Mon", t: "Listen", color: "#0A9BE0", b: "You explain the challenge. We define the problem and ask the hard questions." },
  { d: "Tue", t: "Map", color: "#3FA535", b: "Architecture, data models, and constraints pinned down. Building begins." },
  { d: "Wed", t: "Build", color: "#0A9BE0", b: "Working code and live data. A reviewable milestone so you know we're on the right track." },
  { d: "Thu", t: "Refine", color: "#3FA535", b: "Design and craft applied to working software: ergonomics, UI polish, and edge cases." },
  { d: "Fri", t: "Smile", color: "#FE299E", b: "Live walkthrough, decision memo, and the repository handed over outright. : - ]" },
];

const TIERS = [
  {
    name: "The Day",
    kind: "day",
    price: "$1,500",
    per: "one focused day",
    body: "One day is often enough to ship a fix, a rebuilt page, or a working first version. Good for a first project together.",
    cta: "Book a day",
  },
  {
    name: "The Sprint",
    kind: "sprint",
    price: "$7,500",
    per: "one week, fixed scope",
    body: "A full rebuild, migration, or working prototype in five days, deployed, with an architecture you can build on. You own every line.",
    cta: "Book a sprint",
  },
  {
    name: "The Retainer",
    kind: "partner",
    price: "Flexible",
    per: "monthly, sized to your budget",
    body: "Ongoing design and engineering for your product or site: new features, fixes, and a design system that keeps up. Bigger custom builds can be scoped by milestone. Pause anytime.",
    cta: "Start a conversation",
  },
];

const STATS = [
  { val: "1", color: "#0A9BE0", desc: "Principal architect from first call to final pull request." },
  { val: "5 days", color: "#3FA535", desc: "To go from a gnarly thesis to deployed, working software." },
  { val: "100%", color: "#FE299E", desc: "Your repository, your design tokens, your IP on day one." },
];

const ECOSYSTEM_PLATFORMS = [
  {
    mark: "|||",
    title: "Native Desktop (Mac & Windows)",
    color: PRODUCT_COLORS.pipes,
    body: "Lightweight, local-first desktop apps built with Rust and native OS capabilities—not bloated 8GB wrappers.",
  },
  {
    mark: "; - ]",
    title: "iOS, Android & Web",
    color: PRODUCT_COLORS.semi,
    body: "Fast, accessible mobile and web applications sharing one disciplined design system and data architecture.",
  },
  {
    mark: "#",
    title: "Chromium Extensions",
    color: PRODUCT_COLORS.hash,
    body: "Browser companions and live diagnostic plugins that work on any website without surveillance.",
  },
  {
    mark: "!",
    title: "BANG! Local IDE ($0 Edits)",
    color: PRODUCT_COLORS.bang,
    body: "We hand you BANG! inside Pipes for Desktop so non-technical teams can invoke our Pipes to update text, images, and pages locally for $0—without calling us.",
  },
];

const FAQ = [
  {
    q: "What do I actually need to send you?",
    a: "A link to your current site or app (if you have one), and a few honest sentences: what's broken, what you wish it did, and anything you're worried about. That's it. I'll pull it down, look under the hood, and reply with a fixed scope and price.",
  },
  {
    q: "Do you work in agile, Scrum, or Google Design Sprints?",
    a: "I can, and have for years—including running Google-style Design Sprints inside large organizations. But I'm most useful when you hand me the problem and let me fix it end-to-end: the whole website, a migration, or a small app built from scratch. If your team needs me inside your rituals, the Partner tier is built for that.",
  },
  {
    q: "Is it really just one person?",
    a: "One principal—Kyle Cyree (most people know me professionally by my nickname, Cubby; 15+ years across Custodia Bank, UnitedHealth Group, and Walmart)—leading every decision from architecture to code. When a project needs additional hands, we bring trusted specialists, but you always talk directly to the person doing the work.",
  },
  {
    q: "Do you do smaller or single-day builds?",
    a: "Yes. A single day is $1,500, and it's often enough to ship a fix or a working first version. Ongoing work can be a monthly retainer sized to your budget.",
  },
  {
    q: "Do you do design or engineering?",
    a: "Yes. That's the point. The handoff between them is where most products lose months.",
  },
  {
    q: "What if my problem isn't scary?",
    a: "Then it's probably fun, and we like fun too.",
  },
  {
    q: "How do you handle privacy and intellectual property?",
    a: "Your repository, design tokens, and intellectual property belong to you on day one. We never train external models on your private data or lock you into proprietary maintenance retainers.",
  },
];

const STUDIO_CLOSE_CARDS: [CloseCardItem, CloseCardItem, CloseCardItem] = [
  {
    title: "Fixed Sprints",
    body: "$1,500 single day or $7,500 one-week sprint. Monthly retainers sized to your budget.",
  },
  {
    title: "Direct to Kyle (Cubby)",
    body: "One principal from first call to final pull request. Strategy, design, and code in one head.",
  },
  {
    title: "Zero Lock-In",
    body: "Your repository, your design tokens, and BANG! so you can make simple edits yourself for $0.",
  },
];

const STUDIO_QUOTES = [
  {
    quote:
      "He'll dive in and help evolve your ideas into actionable plans and then he'll help create it with high focus on the craft of delivering those budding ideas. If you're considering a working relationship with Kyle, my recommendation would be that you make it happen.",
    name: "Jeremy Smith",
    role: "Strategic Product Leader · Managed Kyle directly",
  },
  {
    quote:
      "He is an excellent designer who is hard working and a great team player. Kyle is extremely passionate about solving clients' problems through creative design.",
    name: "Brian Prince",
    role: "Senior Software Engineer · UltraLinq Healthcare",
  },
  {
    quote:
      "Kyle has a tremendous acumen of business knowledge, specifically when it comes to marketing and operations. He is highly technical and his experience in startups makes him extremely resourceful, hard-working and operationally sound.",
    name: "Tamer Salam",
    role: "Fractional CFO & Strategic Finance Executive",
  },
];

export default function StudioPage() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <div className="brand-canvas min-h-screen">
      <Seo
        title="Studio | Colon Hyphen Bracket : - ] — One Principal Architect. No Handoffs."
        description="From scary thesis to shipped production code in five days. Single-day builds ($1,500), one-week sprints ($7,500), and flexible monthly retainers by principal designer-architect Kyle Cyree."
        path="/studio"
        image="/images/og/og-studio.jpg"
      />

      {/* Hero */}
      <section className="pt-28 sm:pt-40 pb-16 sm:pb-24">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <h1 className="font-display font-bold text-mega">
            <RiseLines immediate lines={["One principal architect.", <span key="n" className="text-[#FE299E]">No handoffs.</span>]} />
          </h1>
          <FadeUp delay={0.3} className="mt-8 sm:mt-12 grid lg:grid-cols-12 gap-8 sm:gap-10">
            <p className="lg:col-span-7 text-lg sm:text-2xl leading-[1.45] text-[#111827]/80">
              Most product teams lose months translating between strategy decks, design files, and engineering tickets.
              At Colon Hyphen Bracket, the person who understands your problem is the same person who designs the
              screens and writes the code. Less telephone, more shipping.
            </p>
            <div className="lg:col-span-5 lg:justify-self-end self-end flex flex-col items-start gap-3">
              <div className="flex flex-wrap items-center gap-3">
                <motion.div whileHover={{ y: -3, rotate: -1.5 }} whileTap={{ scale: 0.95 }} transition={{ type: "spring", stiffness: 420, damping: 14 }}>
                  <Link href="/contact" className="inline-flex items-center gap-2.5 min-h-[44px] px-7 py-4 rounded-full bg-[#FE299E] hover:bg-[#111827] text-white text-base sm:text-lg font-semibold no-underline shadow-[0_10px_30px_-10px_rgba(254,41,158,0.6)] transition-colors">
                    Send me your problem <ArrowRight className="w-5 h-5" />
                  </Link>
                </motion.div>
                <a
                  href="https://calendly.com/cubby-colonhyphenbracket/30min"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent("calendly_click", { location: "studio_hero" })}
                  data-testid="studio-hero-calendly"
                  className="inline-flex items-center gap-2 min-h-[44px] px-6 py-4 rounded-full border-2 border-[#111827]/20 hover:border-[#111827] text-[#111827] text-base sm:text-lg font-semibold no-underline transition-colors"
                >
                  Book a 30-min call <ArrowUpRight className="w-5 h-5 text-[#FE299E]" />
                </a>
              </div>
              <a href="#how" className="link-swipe inline-flex items-center gap-2 min-h-[44px] text-base font-semibold text-[#111827]/75 no-underline">
                See how it works <ArrowRight className="w-4 h-4 rotate-90 text-[#FE299E]" />
              </a>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Bold Typographic Handoff-Elimination Band */}
      <section className="bg-[#111827] text-[#FAF8F5] py-16 sm:py-28">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <FadeUp className="lg:col-span-6 space-y-4">
            <div className="font-display text-xl sm:text-3xl font-bold text-white/35 line-through decoration-[#FE299E] decoration-4">
              Strategy deck → Figma handoff → Jira backlog → 4 months lost
            </div>
            <div className="font-display text-2xl sm:text-5xl font-bold text-white leading-tight pt-2">
              <span className="text-[#0A9BE0]">Problem</span> →{" "}
              <span className="text-[#3FA535]">Working Build</span> →{" "}
              <span className="text-[#FE299E]">Refined Code</span>{" "}
              <span className="text-white/60">in one head.</span>
            </div>
          </FadeUp>
          <div className="lg:col-span-6 grid sm:grid-cols-3 gap-6 border-t lg:border-t-0 lg:border-l border-white/15 pt-8 lg:pt-0 lg:pl-12">
            {STATS.map((st, idx) => (
              <motion.div
                key={st.val}
                initial={{ opacity: 0, y: 20, scale: 0.92 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-8% 0px" }}
                transition={{ duration: 0.55, delay: idx * 0.1, ease: EASE }}
              >
                <div className="font-display text-4xl sm:text-5xl font-bold" style={{ color: st.color }}>
                  {st.val}
                </div>
                <p className="mt-2 text-base text-white/75 leading-relaxed">{st.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How working together works */}
      <section id="how" className="py-20 sm:py-32 scroll-mt-24" data-testid="studio-how">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <FadeUp>
            <div className="font-mono text-[13px] font-bold uppercase tracking-[0.16em] text-[#FE299E] mb-3">
              How working together works
            </div>
            <h2 className="font-display font-bold text-huge max-w-4xl">
              Three steps. <span className="text-[#111827]/40">No ceremonies.</span>
            </h2>
          </FadeUp>
          <ol className="mt-12 sm:mt-16 grid md:grid-cols-3 gap-12 md:gap-10">
            {PROCESS.map((p, i) => (
              <motion.li
                key={p.n}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-8% 0px" }}
                transition={{ type: "spring", stiffness: 180, damping: 18, delay: i * 0.12 }}
                className="group relative pt-6 border-t-2"
                style={{ borderTopColor: p.color }}
              >
                <div className="flex items-baseline justify-between">
                  <span className="font-display text-xl font-bold text-[#111827]/30">{p.n}</span>
                  <motion.span
                    aria-hidden="true"
                    className="font-display text-3xl sm:text-4xl font-black select-none"
                    style={{ color: p.color }}
                    initial={{ scale: 0, rotate: -25 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    whileHover={{ rotate: [0, -12, 10, -6, 0], scale: 1.15 }}
                    transition={{ type: "spring", stiffness: 380, damping: 12, delay: 0.25 + i * 0.12 }}
                  >
                    {p.mark}
                  </motion.span>
                </div>
                <h3 className="font-display text-3xl sm:text-4xl font-bold mt-3">{p.t}</h3>
                <p className="mt-4 text-lg leading-relaxed text-[#111827]/75">{p.b}</p>
              </motion.li>
            ))}
          </ol>
          <FadeUp delay={0.2} className="mt-12 sm:mt-14 pt-8 border-t border-[#111827]/10 grid lg:grid-cols-12 gap-6 items-center">
            <p className="lg:col-span-8 text-lg sm:text-xl leading-relaxed text-[#111827]/75">
              Bigger or ongoing? The same three steps become a{" "}
              <a href="#tiers" className="underline decoration-[#FE299E]/60 underline-offset-4 hover:decoration-[#FE299E]">fixed one-week sprint</a>, a
              milestone build, or a fractional partnership. You always talk to the person doing the work.
            </p>
            <div className="lg:col-span-4 lg:justify-self-end">
              <Link href="/contact" className="link-swipe inline-flex items-center gap-2 min-h-[44px] text-lg font-semibold text-[#111827] no-underline">
                Start with step one <ArrowRight className="w-5 h-5 text-[#FE299E]" />
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* What people hire us for */}
      <section className="py-20 sm:py-32 bg-[#F3EEE6]">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <FadeUp>
            <h2 className="font-display font-bold text-huge max-w-4xl">What people usually hire us for.</h2>
          </FadeUp>
          <ul className="mt-10 sm:mt-14">
            {JOBS.map((w, i) => (
              <FadeUp key={w.who} delay={i * 0.06}>
                <li className="group grid md:grid-cols-12 gap-3 md:gap-8 items-baseline py-6 sm:py-7 border-t border-[#111827]/10">
                  <span className="md:col-span-5 font-display font-bold text-big group-hover:text-[#FE299E] group-hover:translate-x-1.5 transition-[color,transform] duration-300 flex items-baseline gap-3">
                    <span className="inline-block w-2.5 h-2.5 rounded-full shrink-0 group-hover:scale-150 transition-transform duration-300" style={{ backgroundColor: w.color }} />
                    {w.who}
                  </span>
                  <span className="md:col-span-7 text-lg sm:text-xl text-[#111827]/70">{w.line}</span>
                </li>
              </FadeUp>
            ))}
          </ul>
        </div>
      </section>

      {/* A sprint week */}
      <section className="py-20 sm:py-36">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <FadeUp>
            <div className="font-mono text-[13px] font-bold uppercase tracking-[0.16em] text-[#FE299E] mb-3">
              If you book a one-week sprint
            </div>
            <h2 className="font-display font-bold text-huge max-w-4xl">Five days from scary to shipped.</h2>
          </FadeUp>
          <div className="mt-12 sm:mt-16 grid sm:grid-cols-2 lg:grid-cols-5 gap-6 sm:gap-8">
            {WEEK.map((w, i) => (
              <motion.div
                key={w.d}
                initial={{ opacity: 0, y: 24, rotate: i % 2 ? 2 : -2 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                whileHover={{ y: -4 }}
                viewport={{ once: true, margin: "-8% 0px" }}
                transition={{ type: "spring", stiffness: 220, damping: 16, delay: i * 0.08 }}
                className="pl-4 sm:pl-0 border-l-2 sm:border-l-0"
                style={{ borderLeftColor: w.color }}
              >
                <div className="font-display text-xl font-bold text-[#111827]/35">{w.d}</div>
                <div className={`font-display text-3xl sm:text-4xl font-bold mt-1.5 sm:mt-2 ${i === 4 ? "text-[#FE299E]" : ""}`}>{w.t}</div>
                <p className="mt-2.5 sm:mt-3 text-[17px] leading-relaxed text-[#111827]/70">{w.b}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Thinking in Ecosystems */}
      <section className="py-20 sm:py-32 border-b border-[#111827]/10">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <FadeUp className="grid lg:grid-cols-12 gap-8 sm:gap-12 items-end">
            <div className="lg:col-span-7">
              <div className="font-display text-sm sm:text-base font-bold uppercase tracking-wider text-[#FE299E] mb-3">
                Cross-Platform Architecture
              </div>
              <h2 className="font-display font-bold text-huge text-[#111827]">
                We think in ecosystems, <span className="text-[#0A9BE0]">not just websites.</span>
              </h2>
            </div>
            <p className="lg:col-span-5 text-lg sm:text-xl leading-relaxed text-[#111827]/75">
              Most shops only build brochure sites or single-wrapper React Native apps. We’re just as happy to tackle a focused one-day task, but our real edge is building across every platform—and handing you the keys so you never have to pay us just to change a headline.
            </p>
          </FadeUp>

          <div className="mt-12 sm:mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {ECOSYSTEM_PLATFORMS.map((plat, i) => (
              <FadeUp
                key={plat.title}
                delay={i * 0.08}
                className="pt-6 border-t border-[#111827]/15 sm:pr-4 flex flex-col"
              >
                <div className="font-display text-3xl sm:text-4xl font-black" style={{ color: plat.color }}>
                  {plat.mark}
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#111827] mt-3">
                  {plat.title}
                </h3>
                <p className="mt-2.5 text-base text-[#111827]/75 leading-relaxed flex-1">
                  {plat.body}
                </p>
              </FadeUp>
            ))}
          </div>

          <FadeUp delay={0.2} className="mt-8 sm:mt-10 flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#111827]/10">
            <p className="text-base sm:text-lg text-[#111827]/70">
              See how our own cross-platform ecosystem works in the wild—from Pipes across 5 platforms to the BANG! local IDE.
            </p>
            <Link
              href="/products"
              className="link-swipe inline-flex items-center gap-2 text-base sm:text-lg font-semibold text-[#111827] no-underline"
            >
              Explore our products <ArrowRight className="w-5 h-5 text-[#FE299E]" />
            </Link>
          </FadeUp>
        </div>
      </section>

      {/* Tiers */}
      <section id="tiers" className="py-20 sm:py-36 scroll-mt-24">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <FadeUp>
            <h2 className="font-display font-bold text-huge max-w-4xl">Three ways to pay for it.</h2>
          </FadeUp>
          <div className="mt-6 sm:mt-14 grid md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#111827]/10 border-t border-[#111827]/10">
            {TIERS.map((t, i) => (
              <FadeUp key={t.name} delay={i * 0.1} className="py-8 sm:pt-10 md:px-8 first:md:pl-0 last:md:pr-0 sm:pb-10 flex flex-col">
                <div className="font-display text-2xl sm:text-3xl font-bold">{t.name}</div>
                <div className="mt-4 sm:mt-6 font-display text-5xl sm:text-6xl font-bold tracking-tight">{t.price}</div>
                <div className="text-base sm:text-lg text-[#111827]/55 mt-1">{t.per}</div>
                <p className="mt-5 sm:mt-6 text-lg leading-relaxed text-[#111827]/75 flex-1">{t.body}</p>
                <Link href={`/contact?kind=${t.kind}`} className="mt-6 sm:mt-8 link-swipe inline-flex items-center gap-2 min-h-[44px] text-lg font-semibold text-[#111827] no-underline self-start">
                  {t.cta} <ArrowRight className="w-5 h-5 text-[#FE299E]" />
                </Link>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* Track Record & Client Zero */}
      <section
        className="py-20 sm:py-32 mb-20 sm:mb-28 bg-[#F3EEE6] border-y border-[#111827]/10"
        data-testid="studio-proof-bridge"
      >
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <FadeUp>
            <div className="font-mono text-[13px] font-bold uppercase tracking-[0.16em] text-[#FE299E] mb-3">
              Track Record &amp; Client Zero
            </div>
            <h2 className="font-display font-bold text-huge text-[#111827] max-w-4xl">
              Proof in production—not agency slideware.
            </h2>
          </FadeUp>

          <div className="mt-12 sm:mt-16 grid md:grid-cols-2 gap-10 md:gap-0 md:divide-x divide-[#111827]/12 border-t border-[#111827]/12">
            <FadeUp delay={0.08} className="pt-8 sm:pt-10 md:pr-12 flex flex-col justify-between">
              <div>
                <div className="font-mono text-2xl sm:text-3xl font-bold text-[#FE299E]">: - ]</div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#111827] mt-3">
                  15+ Years Shipping High-Stakes Systems
                </h3>
                <p className="mt-4 text-lg leading-relaxed text-[#111827]/75">
                  Before founding Colon Hyphen Bracket, principal architect Kyle Cyree led zero-to-one product design and systems architecture across regulated banking (<strong>Custodia Bank</strong>), 35M-patient healthcare (<strong>UnitedHealth Group &amp; Optum</strong>), and 3M-associate enterprise search (<strong>Walmart</strong>), plus <strong>Fidelity</strong> and <strong>IronNet</strong>.
                </p>
              </div>
              <div className="mt-7 flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-6">
                <a
                  href="https://hire.colonhyphenbracket.pink#work"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-swipe inline-flex items-center gap-2 min-h-[44px] text-base sm:text-lg font-semibold text-[#111827] no-underline"
                >
                  Inspect architectural case studies <ArrowUpRight className="w-5 h-5 text-[#FE299E]" />
                </a>
                <a
                  href="https://hire.colonhyphenbracket.pink#recommendations"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-swipe inline-flex items-center gap-2 min-h-[44px] text-base sm:text-lg font-semibold text-[#111827] no-underline"
                >
                  Read 11 verified leader &amp; engineer reviews <ArrowUpRight className="w-5 h-5 text-[#FE299E]" />
                </a>
              </div>
            </FadeUp>

            <FadeUp delay={0.14} className="pt-8 sm:pt-10 md:pl-12 border-t md:border-t-0 border-[#111827]/12 flex flex-col justify-between">
              <div>
                <div className="font-mono text-2xl sm:text-3xl font-bold" style={{ color: PRODUCT_COLORS.pipes }}>|||</div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#111827] mt-3">
                  Client Zero &amp; Zero-Hostage Handovers
                </h3>
                <p className="mt-4 text-lg leading-relaxed text-[#111827]/75">
                  We never treat client engagements as experiments for unproven tooling. Every capability we offer—local-first cross-platform apps (<strong>Pipes</strong>), plain-English site editing (<strong>BANG!</strong>), open-source design tokens (<strong>Accént</strong>), multi-room publishing (<strong>asterisk</strong>), and zero-knowledge browser analytics (<strong>Marigold</strong>)—is dogfooded across our own eight live tools first. For <strong>Hacienda Chicuinaco</strong> (<a href="https://chicuinaco.com" target="_blank" rel="noopener noreferrer" className="underline decoration-[#FE299E]/70 underline-offset-4 hover:decoration-[#FE299E]">chicuinaco.com</a>), we built a custom static web platform and handed proprietor Joe Coffey full ownership of the codebase and pipeline—maintained independently via BANG! IDE with $0/mo retainer lock-in. Already have a stack or repo your team loves? We build cleanly inside yours, too.
                </p>
              </div>
              <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-2">
                <a
                  href="https://hire.colonhyphenbracket.pink/case-studies/chicuinaco"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-swipe inline-flex items-center gap-2 min-h-[44px] text-base sm:text-lg font-semibold text-[#111827] no-underline"
                >
                  Read the Chicuinaco case study <ArrowUpRight className="w-5 h-5 text-[#FE299E]" />
                </a>
                <Link
                  href="/products"
                  className="link-swipe inline-flex items-center gap-2 min-h-[44px] text-base sm:text-lg font-semibold text-[#111827]/80 no-underline"
                >
                  Explore our 8 live tools <ArrowRight className="w-5 h-5 text-[#FE299E]" />
                </Link>
              </div>
            </FadeUp>
          </div>

          <div
            data-testid="studio-quotes"
            className="mt-12 sm:mt-16 pt-10 border-t border-[#111827]/12 grid md:grid-cols-3 gap-8 md:gap-0 md:divide-x divide-[#111827]/12"
          >
            {STUDIO_QUOTES.map((q, i) => (
              <FadeUp
                key={q.name}
                delay={i * 0.08}
                className="flex flex-col justify-between gap-5 md:px-8 first:md:pl-0 last:md:pr-0"
              >
                <p className="text-base sm:text-[17px] leading-relaxed text-[#111827]/80">
                  &ldquo;{q.quote}&rdquo;
                </p>
                <footer className="text-sm">
                  <div className="font-semibold text-[#111827]">{q.name}</div>
                  <div className="text-[#111827]/60 mt-0.5">{q.role}</div>
                </footer>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="pb-20 sm:pb-36">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="mt-6 sm:mt-10">
            {FAQ.map((f, i) => (
              <div key={f.q} className="border-t border-[#111827]/10">
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full flex items-center justify-between gap-4 sm:gap-6 py-5 sm:py-6 text-left bg-transparent cursor-pointer"
                  aria-expanded={open === i}
                >
                  <span className="font-display text-xl sm:text-3xl font-bold">{f.q}</span>
                  <motion.span animate={{ rotate: open === i ? 45 : 0 }} className="shrink-0">
                    <Plus className="w-6 h-6 sm:w-7 sm:h-7 text-[#FE299E]" />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {open === i && (
                    <motion.p
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden text-lg sm:text-xl leading-relaxed text-[#111827]/75 pr-4 sm:pr-12"
                    >
                      <span className="block pb-6 sm:pb-7">{f.a}</span>
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Close */}
      <PageClose
        headline="Ready to skip the handoffs? Let's make it smile."
        subhead="Go from a gnarly problem to working, deployed software in five days—or bring us in as an embedded fractional partner."
        cards={STUDIO_CLOSE_CARDS}
        primaryCta="Start a project"
        primaryHref="/contact"
        secondaryCta="cubby@colonhyphenbracket.pink"
        secondaryHref="mailto:cubby@colonhyphenbracket.pink"
        secondaryExternal
      />
    </div>
  );
}
