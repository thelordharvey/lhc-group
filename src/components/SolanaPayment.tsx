import { useEffect, useRef, useState } from "react";
import { SOLANA_WALLET } from "@/lib/solana-payment";
import { useSiteSettings } from "@/lib/site-settings";

function SolanaMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <polygon points="6.6,4 22,4 19.4,7.33 4,7.33" />
      <polygon points="4,10.33 19.4,10.33 22,13.66 6.6,13.66" />
      <polygon points="6.6,14.66 22,14.66 19.4,18 4,18" />
    </svg>
  );
}

function CopyIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <rect x="9" y="9" width="11" height="11" rx="2.5" />
      <path d="M15 5.5A2.5 2.5 0 0 0 12.5 3H6.5A2.5 2.5 0 0 0 4 5.5v6A2.5 2.5 0 0 0 6.5 14" strokeLinecap="round" />
    </svg>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden>
      <path d="M5 12l5 5L20 7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SolanaPayment() {
  const { t } = useSiteSettings();
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copyAddress() {
    let ok = false;
    try {
      await navigator.clipboard.writeText(SOLANA_WALLET);
      ok = true;
    } catch {
      // Some browsers block the async clipboard API: fall back to a hidden field.
      const field = document.createElement("textarea");
      field.value = SOLANA_WALLET;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.top = "-1000px";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      try {
        ok = document.execCommand("copy");
      } catch {
        ok = false;
      }
      document.body.removeChild(field);
    }
    if (!ok) return;
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2400);
  }

  return (
    <div className="mt-8 rounded-3xl liquid-glass liquid-glass-sheen p-6 sm:p-8">
      <p className="mono-label text-primary">{t("Payment")}</p>
      <div className="mt-3 flex items-start gap-3">
        <span
          aria-hidden
          className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-tg-panel text-primary"
        >
          <SolanaMark className="h-5 w-5" />
        </span>
        <div className="min-w-0">
          <h3 className="text-xl font-bold">{t("Pay with Solana (SOL)")}</h3>
          <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
            {t(
              "You can settle either program in SOL. Send the amount to the wallet below, then DM us on Instagram so we can confirm your spot.",
            )}
          </p>
        </div>
      </div>

      <div className="mt-6 rounded-2xl border border-border bg-secondary/40 p-4">
        <p className="mono-label text-muted-foreground">{t("Solana wallet address")}</p>
        <p className="mt-2 break-all font-mono text-[13px] leading-relaxed text-foreground select-all sm:text-[15px]">
          {SOLANA_WALLET}
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={copyAddress}
            className="glass-btn inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-[14px] font-semibold text-primary-foreground transition-colors hover:bg-primary-glow"
          >
            {copied ? <CheckIcon className="h-4 w-4" /> : <CopyIcon className="h-4 w-4" />}
            {copied ? t("Address copied") : t("Copy address")}
          </button>
          <span aria-live="polite" className="text-[13px] text-muted-foreground">
            {copied ? t("Paste it in your Solana wallet.") : t("Solana network only — other assets sent here cannot be recovered.")}
          </span>
        </div>
      </div>
    </div>
  );
}
