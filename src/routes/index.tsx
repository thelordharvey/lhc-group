import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import logoUrl from "@/assets/lhc-logo.png";
import { FaqChat } from "@/components/FaqChat";
import { SiteControls } from "@/components/SiteControls";
import { MobileHeader } from "@/components/MobileHeader";
import { CoachingVideo } from "@/components/CoachingVideo";
import { HeroLogoArt } from "@/components/HeroLogoArt";
import { useSiteSettings } from "@/lib/site-settings";
import { Brain, Map, ShieldCheck, TrendingUp } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "LHC Forex — Personalized Forex Trading Coaching" },
      {
        name: "description",
        content:
          "LHC Forex helps traders build consistency, manage risk and achieve long-term financial growth through personalized 1-on-1 coaching.",
      },
      { property: "og:title", content: "LHC Forex — Personalized Forex Trading Coaching" },
      {
        property: "og:description",
        content:
          "Personalized coaching for traders who want consistency, disciplined risk and long-term growth.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const INSTAGRAM_URL =
  "https://www.instagram.com/thelordharvey?igsh=MXd3d2cwdGMwbHE5aQ%3D%3D&utm_source=qr";



const PILLARS = [
  {
    icon: ShieldCheck,
    title: "Risk architecture",
    body: "Position sizing, drawdown caps and rules that keep your capital alive through losing streaks.",
  },
  {
    icon: Brain,
    title: "Trader psychology",
    body: "Routines, tilt triggers and accountability so your execution matches your plan every session.",
  },
  {
    icon: TrendingUp,
    title: "Edge refinement",
    body: "We audit your journal, tag every setup and cut what does not pay you over a real sample.",
  },
  {
    icon: Map,
    title: "Personalized roadmap",
    body: "A written plan built around your schedule, account size and target pace of growth.",
  },
];

const STEPS = [
  { n: "01", title: "Audit", body: "We review your last 30 trades and find the leaks costing you consistency." },
  { n: "02", title: "Blueprint", body: "You receive a written trading plan with rules, risk model and weekly targets." },
  { n: "03", title: "Coaching", body: "Weekly live reviews with your coach until the process runs without you forcing it." },
  { n: "04", title: "Scale", body: "Once the curve is stable we increase size and prepare you for funded capital." },
];

const STATS = [
  { value: "480+", label: "Traders coached" },
  { value: "1:1", label: "Live weekly reviews" },
  { value: "0.5%", label: "Max risk per trade" },
  { value: "24/7", label: "Desk support" },
];

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function MenuIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
    </svg>
  );
}

function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <path d="M6 6l12 12M18 6l-12 12" strokeLinecap="round" />
    </svg>
  );
}

type NavLink = { label: string; href: string; isLink?: boolean };

const COURSES = [
  {
    id: "1on1",
    title: "1-on-1 Coaching Program",
    price: 750,
    monthlyPrice: 98.88,
    features: [
      "Personalized trading plan built around your schedule",
      "Daily trade recap call with your coach",
      "Risk and psychology review every session",
      "Direct feedback on your journal and setups",
    ],
    cta: "Apply for 1-on-1",
  },
  {
    id: "strategy",
    title: "Tailored Strategy Access",
    price: 350,
    features: [
      "Strategy matched to your daily routine",
      "Private group with daily trade recaps",
      "Curated market information and setups",
      "Community accountability and Q&A",
    ],
    cta: "Join the private group",
  },
  {
    id: "indicators",
    title: "LHC Strategy Indicators",
    price: 35,
    perMonth: true,
    features: [
      "Installs directly on TradingView",
      "Built on the strategy of the LHC server",
      "Shows which zone to trade for each session",
      "The same zones Harvey draws himself",
    ],
    cta: "Subscribe to the indicators",
  },
  {
    id: "strategy-monthly",
    title: "Monthly Strategy Access Subscription",
    price: 25,
    perMonth: true,
    features: [
      "Full access to the LH Collective Discord server",
      "The setups of the day",
      "The whole coaching ecosystem",
      "Daily trade recap",
    ],
    cta: "Subscribe monthly",
  },
];


function CheckIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
      <path d="M5 12l5 5L20 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Index() {
  const { t } = useSiteSettings();
  const [menuOpen, setMenuOpen] = useState(false);
  const [coursesOpen, setCoursesOpen] = useState(false);

  const navLinks: NavLink[] = [
    { label: "Method", href: "#method" },
    { label: "Process", href: "#process" },
    { label: "Proof", href: "/proof", isLink: true },
    { label: "Courses", href: "#courses" },
    { label: "Coaching", href: "#coaching" },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <MobileHeader page="home" instagramUrl={INSTAGRAM_URL} />
      <nav className="fixed inset-x-0 top-0 z-50 px-5 pt-4 max-sm:hidden">
        <div className="mx-auto grid max-w-6xl grid-cols-[auto_1fr_auto] items-center gap-3 sm:flex sm:flex-wrap sm:justify-between">
          <a
            href="#top"
            aria-label="LHC Forex home"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl liquid-glass liquid-glass-sheen shadow-lg"
          >
            <img
              src={logoUrl}
              alt="LHC Forex logo"
              className="h-8 w-8 rounded-full object-cover"
            />
          </a>

          <div className="order-last col-span-3 flex min-w-0 max-w-full items-center rounded-2xl liquid-glass p-1.5 shadow-lg sm:order-none sm:col-span-1">
            <ul className="flex min-w-0 flex-1 gap-1 overflow-x-auto whitespace-nowrap [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {navLinks.map((l) =>
                l.isLink ? (
                  <li key={t(l.label)}>
                    <Link
                      to="/proof"
                      className="block rounded-xl px-4 py-2 text-[15px] text-muted-foreground transition-colors hover:brightness-125 hover:text-foreground"
                    >
                      {t(l.label)}
                    </Link>
                  </li>
                ) : (
                  <li key={t(l.label)}>
                    <a
                      href={l.href}
                      className="block rounded-xl px-4 py-2 text-[15px] text-muted-foreground transition-colors hover:brightness-125 hover:text-foreground"
                    >
                      {t(l.label)}
                    </a>
                  </li>
                ),
              )}
            </ul>
            <SiteControls />
          </div>

          <div className="flex items-center justify-end gap-2">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer noopener"
              className="flex shrink-0 items-center gap-2 rounded-2xl liquid-glass liquid-glass-sheen px-4 py-2.5 text-[15px] font-medium text-foreground shadow-lg transition-colors hover:brightness-125"
            >
              <InstagramIcon className="h-4 w-4" />
              <span className="hidden sm:inline">{t("Contact")}</span>
              <span className="sm:hidden">{t("DM")}</span>
            </a>

            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
              className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl liquid-glass liquid-glass-sheen text-foreground shadow-lg transition-colors hover:brightness-125 hidden"
            >
              {menuOpen ? <XIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <div className="mx-auto mt-3 max-w-6xl md:hidden">
            <div className="rounded-2xl liquid-glass liquid-glass-sheen p-2 shadow-xl">
              <ul className="grid gap-1">
                {navLinks.map((l) =>
                  l.isLink ? (
                    <li key={t(l.label)}>
                      <Link
                        to="/proof"
                        onClick={() => setMenuOpen(false)}
                        className="block rounded-xl px-4 py-3 text-[15px] text-muted-foreground transition-colors hover:brightness-125 hover:text-foreground"
                      >
                        {t(l.label)}
                      </Link>
                    </li>
                  ) : (
                    <li key={t(l.label)}>
                      <a
                        href={l.href}
                        onClick={() => setMenuOpen(false)}
                        className="block rounded-xl px-4 py-3 text-[15px] text-muted-foreground transition-colors hover:brightness-125 hover:text-foreground"
                      >
                        {t(l.label)}
                      </a>
                    </li>
                  ),
                )}
              </ul>
            </div>
          </div>
        )}
      </nav>

      <header id="top" className="relative overflow-hidden px-5 pt-40 pb-16">
        <div className="blob animate-blob left-[-160px] top-[-140px] h-[540px] w-[540px] bg-primary/20" />
        <HeroLogoArt />
        <div className="relative mx-auto max-w-3xl text-center">
          <p className="text-[13px] font-semibold uppercase tracking-[1.5px] text-primary">
             {t("Forex coaching group")}
          </p>
          <h1 className="mt-4 text-4xl font-bold leading-[1.05] tracking-[-0.03em] sm:text-6xl">
             {t("Trade with consistency.")}
            <br />
            <span className="text-primary">{t("Grow for the long term.") }</span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-[17px] leading-relaxed text-muted-foreground">
            {t("LHC Forex is a coaching group for traders tired of good weeks followed by blown accounts. We build the process — risk, psychology and a plan you actually follow — through personalized 1-on-1 coaching.")}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer noopener"
              className="glass-btn flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-[15px] font-semibold text-primary-foreground transition-colors hover:bg-primary-glow"
            >
              <InstagramIcon className="h-5 w-5" />
               {t("Message us on Instagram")}
            </a>
            <Link
              to="/proof"
              className="glass-btn rounded-full border border-border px-6 py-3 text-[15px] font-medium transition-colors hover:bg-secondary"
            >
               {t("See the proof")}
            </Link>
          </div>
          <dl className="mx-auto mt-12 grid max-w-2xl grid-cols-2 gap-6 sm:grid-cols-4">
            {STATS.map((s) => (
              <div key={t(s.label)} className="min-w-0">
                <dt className="text-2xl font-bold">{s.value}</dt>
                <dd className="mt-1 text-[13px] text-muted-foreground">{t(s.label)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      <section id="method" className="relative px-5 py-16 max-sm:scroll-mt-6">
        <div className="mx-auto max-w-6xl">
          <p className="text-[13px] font-semibold uppercase tracking-[1.5px] text-primary">{t("The method") }</p>
          <h2 className="mt-3 max-w-xl text-3xl font-bold tracking-[-0.02em] sm:text-4xl">
             {t("Performance is a system, not a lucky streak")}
          </h2>
          <div className="mt-8 overflow-hidden rounded-2xl liquid-glass liquid-glass-sheen sm:grid sm:grid-cols-2">
            {PILLARS.map((p) => (
              <article
                key={t(p.title)}
                className="flex gap-4 border-b border-border p-5 last:border-b-0 transition-colors hover:brightness-125 sm:[&:nth-last-child(2)]:border-b-0"
              >
                <span aria-hidden className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-tg-panel text-primary">
                  <p.icon className="h-5 w-5" strokeWidth={1.8} />
                </span>
                <div className="min-w-0">
                  <h3 className="text-[17px] font-semibold">{t(p.title)}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-muted-foreground">{t(p.body)}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="relative px-5 py-16 max-sm:scroll-mt-6">
        <div className="mx-auto max-w-6xl">
          <p className="text-[13px] font-semibold uppercase tracking-[1.5px] text-primary">{t("Process") }</p>
          <h2 className="mt-3 text-3xl font-bold tracking-[-0.02em] sm:text-4xl">
             {t("From leaks to a stable curve")}
          </h2>
          <ol className="mt-8 overflow-hidden rounded-2xl liquid-glass liquid-glass-sheen">
            {STEPS.map((s) => (
              <li key={s.n} className="flex gap-4 border-b border-border p-5 last:border-b-0">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-primary text-[13px] font-bold text-primary-foreground">
                  {s.n}
                </span>
                <div className="min-w-0">
                  <h3 className="text-[17px] font-semibold">{t(s.title)}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-muted-foreground">{t(s.body)}</p>
                </div>
              </li>
            ))}
          </ol>
          <CoachingVideo />
        </div>
      </section>

      <section id="courses" className="relative px-5 py-16 max-sm:scroll-mt-6">
        <div className="mx-auto max-w-6xl">
          <p className="text-[13px] font-semibold uppercase tracking-[1.5px] text-primary">{t("Courses") }</p>
          <h2 className="mt-3 max-w-xl text-3xl font-bold tracking-[-0.02em] sm:text-4xl">
             {t("Choose how you want to level up")}
          </h2>
          <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
             {t("Coaching options built for traders who want structure, accountability and a process they can repeat.")}
          </p>

          <div className="mt-8 rounded-2xl liquid-glass liquid-glass-sheen p-5 sm:p-6">
            <p className="text-[13px] font-semibold uppercase tracking-[1.5px] text-primary">
              {t("Accepted payments")}
            </p>
            <div className="mt-3 flex flex-wrap gap-2.5">
              {["Solana", "USDT", "Bank transfer", "Mobile money"].map((m) => (
                <span
                  key={m}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-4 py-2 text-[14px] font-semibold text-secondary-foreground"
                >
                  <CheckIcon className="h-4 w-4 text-primary" />
                  {t(m)}
                </span>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setCoursesOpen((v) => !v)}
            className="glass-btn mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 text-[15px] font-semibold text-primary-foreground transition-colors hover:bg-primary-glow"
            aria-expanded={coursesOpen}
          >
            {t(coursesOpen ? "Hide courses" : "View courses")}
            <span className="grid h-5 w-5 place-items-center rounded-full bg-primary-foreground/20 text-[11px]">
              {coursesOpen ? "−" : "+"}
            </span>
          </button>

          {coursesOpen && (
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {COURSES.map((c) => (
                <article
                  key={c.id}
                  className="rounded-2xl liquid-glass liquid-glass-sheen p-6 transition-colors hover:brightness-125 sm:p-8"
                >
                  <h3 className="text-xl font-bold">{t(c.title)}</h3>
                  <div className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="text-2xl font-bold text-primary">${c.price}</span>
                    {"perMonth" in c && c.perMonth && (
                      <span className="text-[14px] text-foreground">/{t("month")}</span>
                    )}
                    {"monthlyPrice" in c && c.monthlyPrice && (
                      <span className="text-[14px] text-foreground">
                        {t("or")} ${c.monthlyPrice}/{t("month")}
                      </span>
                    )}
                  </div>
                  <ul className="mt-5 grid gap-3">
                    {("features" in c ? c.features : []).map((f) => (
                      <li key={t(f)} className="flex items-start gap-3 text-[15px] text-muted-foreground">
                        <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                        <span>{t(f)}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="glass-btn mt-8 inline-flex w-full items-center justify-center gap-2 rounded-full border border-border bg-secondary px-6 py-3 text-[15px] font-semibold text-secondary-foreground transition-colors hover:bg-primary hover:text-primary-foreground sm:w-auto"
                  >
                    <InstagramIcon className="h-4 w-4" />
                    {t(c.cta)}
                  </a>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <section id="coaching" className="px-5 pb-20 max-sm:scroll-mt-24">
        <div className="mx-auto max-w-6xl rounded-3xl liquid-glass liquid-glass-sheen p-8 text-center sm:p-14">
          <h2 className="text-3xl font-bold tracking-[-0.02em] sm:text-4xl">
             {t("Ready for consistent execution?")}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
            {t("Send a DM on Instagram and a LHC Forex coach will answer with your next step toward long-term financial growth.")}
          </p>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer noopener"
            className="glass-btn mt-8 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3 text-[15px] font-semibold text-primary-foreground transition-colors hover:bg-primary-glow"
          >
            <InstagramIcon className="h-5 w-5" />
            @thelordharvey
          </a>
        </div>
      </section>

      <footer className="border-t border-border px-5 py-8">
        <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 sm:flex sm:justify-between">
          <p className="truncate text-[13px] text-muted-foreground">LHC Forex — {t("Coaching group")}</p>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer noopener"
            className="shrink-0 text-[13px] text-muted-foreground transition-colors hover:text-primary"
          >
            Instagram · @thelordharvey
          </a>
        </div>
      </footer>
      <FaqChat />
    </div>
  );
}
