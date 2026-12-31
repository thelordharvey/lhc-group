import { useRouterState } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { useSiteSettings } from "@/lib/site-settings";

// Liste, visites et envois sont centralisés sur LHC Mentor IA.
const API = "https://lhc-mentor-ia.netlify.app/api/newsletter";
const send = (path: string, body: unknown) => fetch(`${API}/${path}`, { method: "POST", body: JSON.stringify(body), keepalive: true });

const read = (key: string) => { try { return localStorage.getItem(key); } catch { return null; } };
const write = (key: string, value: string) => { try { localStorage.setItem(key, value); } catch { /* stockage indisponible */ } };
function visitorId() {
  let id = read("lhc:visitor");
  if (!id) { id = crypto.randomUUID(); write("lhc:visitor", id); }
  return id;
}

const COPY = {
  fr: { title: "Reçois la newsletter LHC", intro: "Deux e-mails par semaine sur la discipline en trading, le lundi et le jeudi.", name: "Prénom", consent: "Je veux recevoir la newsletter par e-mail. Désinscription à tout moment.", submit: "Recevoir la newsletter", skip: "Continuer sans m'inscrire", error: "L'inscription a échoué. Réessaie dans un instant." },
  en: { title: "Get the LHC newsletter", intro: "Two emails a week in French about trading discipline, Mondays and Thursdays.", name: "First name", consent: "I want to receive the newsletter by email. Unsubscribe at any time.", submit: "Get the newsletter", skip: "Continue without subscribing", error: "Subscription failed. Please try again." },
};

export function NewsletterGate() {
  const { language } = useSiteSettings();
  const path = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);
  const [status, setStatus] = useState<"" | "sending" | "error">("");
  const copy = COPY[language];

  useEffect(() => { setOpen(!read("lhc:newsletter")); }, []);

  // Suivi des visites. « ?moi=1 » exclut définitivement ce navigateur.
  useEffect(() => {
    const run = async () => {
      if (new URLSearchParams(window.location.search).get("moi") === "1") {
        write("lhc:moi", "1");
        await send("visit", { visitor: visitorId(), forget: true });
        return;
      }
      if (!read("lhc:moi")) await send("visit", { visitor: visitorId(), site: "group", path, email: read("lhc:email") ?? "" });
    };
    run().catch(() => { /* le suivi ne doit jamais gêner la navigation */ });
  }, [path]);

  function close(choice: string) { write("lhc:newsletter", choice); setOpen(false); }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setStatus("sending");
    try {
      const email = String(form.get("email"));
      const res = await send("subscribe", { email, firstName: form.get("firstName"), website: form.get("website"), consent: form.get("consent") === "on", source: "group" });
      if (!res.ok) throw new Error();
      write("lhc:email", email.trim().toLowerCase());
      close("oui");
    } catch {
      setStatus("error");
    }
  }

  if (!open) return null;
  const field = "w-full rounded-md border border-input bg-background px-3 py-3 text-foreground";
  return (
    <div className="fixed inset-0 z-[100] grid place-items-center overflow-y-auto bg-black/70 p-4">
      <form role="dialog" aria-modal="true" aria-labelledby="nl-title" onSubmit={submit} className="flex w-full max-w-md flex-col gap-3 rounded-xl border border-border bg-card p-6 text-card-foreground">
        <h2 id="nl-title" className="text-xl font-semibold">{copy.title}</h2>
        <p className="text-sm">{copy.intro}</p>
        <input className={field} name="firstName" placeholder={copy.name} aria-label={copy.name} autoComplete="given-name" maxLength={40} required />
        <input className={field} name="email" type="email" placeholder="email@example.com" aria-label="E-mail" autoComplete="email" required />
        <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
        <label className="flex gap-2 text-xs"><input type="checkbox" name="consent" required /> {copy.consent}</label>
        <button disabled={status === "sending"} className="rounded-md bg-primary px-4 py-3 font-medium text-primary-foreground">{copy.submit}</button>
        {status === "error" && <p role="alert" className="text-sm">{copy.error}</p>}
        <button type="button" onClick={() => close("non")} className="rounded-md border border-input px-4 py-2 text-sm">{copy.skip}</button>
      </form>
    </div>
  );
}
