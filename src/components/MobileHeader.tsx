import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, Moon, Sun, X } from "lucide-react";
import logoUrl from "@/assets/lhc-logo.png";
import { useSiteSettings } from "@/lib/site-settings";

const SECTIONS = ["Method", "Process", "Proof", "Courses", "Coaching"] as const;

/** Phone-only header: one pill bar (logo, theme, language, menu) with a drop-down list. */
export function MobileHeader({
  page,
  instagramUrl,
}: {
  page: "home" | "proof";
  instagramUrl: string;
}) {
  const { t, theme, setTheme, language, setLanguage } = useSiteSettings();
  const [open, setOpen] = useState(false);
  const [away, setAway] = useState(false);

  // Slide the bar away while scrolling down and bring it back on the way up.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = Math.max(window.scrollY, 0);
      if (Math.abs(y - last) < 8) return;
      setAway(y > last && y > 90);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);
  const themeLabel = theme === "dark" ? "Switch to light appearance" : "Switch to dark appearance";
  const itemClass = (active: boolean) =>
    `flex min-h-12 items-center rounded-xl px-4 text-[15px] font-medium transition-colors active:bg-secondary ${active ? "bg-secondary text-foreground" : "text-foreground/70"}`;
  const round =
    "grid h-10 place-items-center rounded-full border border-border text-foreground transition-colors active:bg-secondary";

  return (
    <>
      {open && <div aria-hidden className="fixed inset-0 z-40 sm:hidden" onClick={close} />}
      <nav
        className={`fixed inset-x-0 top-0 z-50 px-4 pt-3 transition-transform duration-300 focus-within:translate-y-0 motion-reduce:transition-none sm:hidden ${away && !open ? "-translate-y-[130%]" : ""}`}
      >
        <div className="flex h-16 items-center justify-between gap-2 rounded-full liquid-glass liquid-glass-sheen pl-3 pr-3 shadow-lg">
          <Link
            to="/"
            aria-label="LHC Forex home"
            onClick={() => {
              close();
              if (page === "home") window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="flex h-11 items-center"
          >
            <img src={logoUrl} alt="LHC Forex logo" className="h-9 w-9 rounded-full object-cover" />
          </Link>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label={themeLabel}
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className={`${round} w-10`}
            >
              {theme === "dark" ? (
                <Sun aria-hidden className="h-4 w-4" />
              ) : (
                <Moon aria-hidden className="h-4 w-4" />
              )}
            </button>
            <button
              type="button"
              aria-label={language === "en" ? "Switch to French" : "Switch to English"}
              onClick={() => setLanguage(language === "en" ? "fr" : "en")}
              className={`${round} min-w-12 px-3 text-xs font-bold !text-primary`}
            >
              {language.toUpperCase()}
            </button>
            <button
              type="button"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              onClick={() => setOpen((value) => !value)}
              className="grid h-11 w-11 place-items-center rounded-full text-foreground"
            >
              <span
                key={String(open)}
                className="animate-in fade-in spin-in-45 duration-200 motion-reduce:animate-none"
              >
                {open ? (
                  <X aria-hidden className="h-6 w-6" />
                ) : (
                  <Menu aria-hidden className="h-6 w-6" />
                )}
              </span>
            </button>
          </div>
        </div>

        {open && (
          <div
            style={{ backgroundColor: "color-mix(in oklab, var(--popover) 94%, transparent)" }}
            className="mt-2 rounded-3xl liquid-glass p-3 shadow-xl animate-in fade-in slide-in-from-top-2 duration-200 motion-reduce:animate-none"
          >
            <ul className="grid gap-1">
              <li>
                <Link
                  to="/"
                  onClick={() => {
                    close();
                    if (page === "home") window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className={itemClass(page === "home")}
                >
                  {t("Home")}
                </Link>
              </li>
              {SECTIONS.map((label) => (
                <li key={label}>
                  {label === "Proof" ? (
                    <Link to="/proof" onClick={close} className={itemClass(page === "proof")}>
                      {t(label)}
                    </Link>
                  ) : page === "home" ? (
                    <a
                      href={`#${label.toLowerCase()}`}
                      onClick={close}
                      className={itemClass(false)}
                    >
                      {t(label)}
                    </a>
                  ) : (
                    <Link
                      to="/"
                      hash={label.toLowerCase()}
                      onClick={close}
                      className={itemClass(false)}
                    >
                      {t(label)}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
            <a
              href={instagramUrl}
              target="_blank"
              rel="noreferrer noopener"
              onClick={close}
              className="mt-3 flex min-h-12 items-center justify-center rounded-full bg-primary text-[15px] font-semibold text-primary-foreground"
            >
              {t("Message us on Instagram")}
            </a>
          </div>
        )}
      </nav>
    </>
  );
}
