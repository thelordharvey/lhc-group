import { useEffect, useRef, useState } from "react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { MessageCircle, X } from "lucide-react";
import {
  Conversation,
  ConversationContent,
  ConversationScrollButton,
} from "@/components/ai-elements/conversation";
import { Message, MessageContent, MessageResponse } from "@/components/ai-elements/message";
import {
  PromptInput,
  PromptInputSubmit,
  PromptInputTextarea,
  PromptInputFooter,
} from "@/components/ai-elements/prompt-input";
import { Shimmer } from "@/components/ai-elements/shimmer";
import logoUrl from "@/assets/lhc-logo.png";
import { useSiteSettings } from "@/lib/site-settings";

const SUGGESTIONS = [
  "What do the courses cost?",
  "How does the 1-on-1 coaching work?",
  "How do I get started?",
];


// Réponses fixes pour l'indicateur et le Strategy Access mensuel : elles ne dépendent d'aucun service d'IA
// et ne révèlent jamais la stratégie elle-même.
const IG = "@thelordharvey";
function localAnswer(question: string, fr: boolean): string | null {
  const q = question.toLowerCase();
  const asksStrategy = /(bas[ée]e? sur|based on|sur quoi|quelle strat|which strat|what strat|r[èe]gles? de la strat|strategy rules|how (are|do) the zones)/.test(q);
  if (asksStrategy && !/(access|acc[èe]s|abonn|mensuel|monthly)/.test(q)) {
    return fr ? `La stratégie derrière l'indicateur est privée : ses règles et la façon dont les zones sont calculées ne sont pas partagées publiquement. Les membres l'apprennent dans l'accompagnement. Pour en savoir plus, écrivez en DM à ${IG} sur Instagram.` : `The strategy behind the indicator is private: its rules and how the zones are calculated are not shared publicly. Members learn it inside the program. To know more, DM ${IG} on Instagram.`;
  }
  if (/indicat/.test(q)) {
    if (/(bas[ée]|based|r[èe]gles?|rules?|calcul|logique|logic|param[èe]tres?|settings?|concepts?|timeframe|unit[ée] de temps|quelle strat|which strat|what strat|strat[ée]gie utilis)/.test(q)) {
      return fr
        ? `La stratégie derrière l'indicateur est privée : ses règles et la façon dont les zones sont calculées ne sont pas partagées publiquement. Les membres l'apprennent dans l'accompagnement. Pour en savoir plus, écrivez en DM à ${IG} sur Instagram.`
        : `The strategy behind the indicator is private: its rules and how the zones are calculated are not shared publicly. Members learn it inside the program. To know more, DM ${IG} on Instagram.`;
    }
    return fr
      ? `C'est l'indicateur LHC Strategy. Il s'installe directement sur TradingView et vous montre, pour chaque session, la zone à trader. Ce sont les mêmes zones que celles que Harvey trace lui-même, et l'équipe a travaillé des mois dessus. L'idée : décider plus simplement, sans se noyer dans l'information. Il coûte 35 $/mois en abonnement mensuel. C'est une aide à la décision, sans garantie de résultats. Pour l'obtenir, écrivez en DM à ${IG} sur Instagram.`
      : `It's the LHC Strategy indicator. It installs directly on TradingView and shows you, for each session, which zone to trade. These are the same zones Harvey draws himself, and the team spent months building it. The idea: decide more simply, without drowning in information. It costs $35/month as a monthly subscription. It is a decision aid, with no guarantee of results. To get it, DM ${IG} on Instagram.`;
  }
  if (/(strategy access|acc[èe]s strat|mensuel|monthly|abonnement|subscription)/.test(q)) {
    return fr
      ? `L'abonnement Strategy Access mensuel coûte 25 $/mois. Il comprend l'accès complet au serveur Discord LH Collective, les setups du jour, tout l'écosystème de l'accompagnement et un récap journalier des trades. Il existe aussi en paiement unique (Tailored Strategy Access, 350 $). Pour la facturation, l'annulation ou choisir la formule qui vous convient, écrivez en DM à ${IG} sur Instagram.`
      : `The monthly Strategy Access subscription costs $25/month. It includes full access to the LH Collective Discord server, the setups of the day, the whole coaching ecosystem and a daily trade recap. It is also available as a one-time payment (Tailored Strategy Access, $350). For billing, cancellation or which form suits you, DM ${IG} on Instagram.`;
  }
  return null;
}

export function FaqChat() {
  const { t, language } = useSiteSettings();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const { messages, sendMessage, setMessages, status, error } = useChat({
    transport: new DefaultChatTransport({
      api: "/api/chat",
      // On static hosts like Netlify there is no server, so use the Lovable-hosted endpoint.
      fetch: (input, init) => {
        const host = window.location.hostname;
        const remote = !host.endsWith("lovable.app") && host !== "localhost";
        return fetch(remote ? "https://lhc-group.lovable.app/api/chat" : input, init);
      },
    }),
  });

  const isBusy = status === "submitted" || status === "streaming";

  useEffect(() => {
    if (open) textareaRef.current?.focus();
  }, [open]);

  useEffect(() => {
    if (!isBusy && open) textareaRef.current?.focus();
  }, [isBusy, open]);

  const send = (text: string) => {
    const value = text.trim();
    if (!value || isBusy) return;
    const local = localAnswer(value, language === "fr");
    if (local) {
      const id = () => (typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : String(Math.random()));
      setMessages((m) => [
        ...m,
        { id: id(), role: "user", parts: [{ type: "text", text: value }] },
        { id: id(), role: "assistant", parts: [{ type: "text", text: local }] },
      ]);
      setInput("");
      return;
    }
    void sendMessage({ text: value }, { headers: { "X-LHC-Language": language } });
    setInput("");
    textareaRef.current?.focus();
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={t(open ? "Close FAQ chat" : "Open FAQ chat")}
        className={`glass-btn fixed right-5 z-[60] grid h-14 w-14 place-items-center rounded-full bg-primary text-primary-foreground shadow-xl transition-colors hover:bg-primary-glow ${open ? "top-4 bottom-auto sm:top-auto sm:bottom-5" : "bottom-5"}`}
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex h-dvh max-h-none flex-col overflow-hidden rounded-none liquid-glass liquid-glass-sheen shadow-2xl sm:inset-x-auto sm:top-auto sm:right-5 sm:bottom-24 sm:h-[70vh] sm:max-h-[560px] sm:w-[380px] sm:rounded-3xl">
          <div className="flex items-center gap-3 border-b border-border px-4 py-3">
            <img src={logoUrl} alt="LHC Forex" className="h-9 w-9 rounded-full object-cover" />
            <div className="min-w-0">
              <p className="truncate text-[15px] font-semibold">{t("LHC Forex assistant")}</p>
              <p className="truncate text-[12px] text-muted-foreground">{t("Answers about coaching & courses")}</p>
            </div>
          </div>

          <Conversation className="flex-1">
            <ConversationContent className="gap-3 px-4 py-4">
              {messages.length === 0 && (
                <div className="grid gap-3">
                  <p className="text-[14px] leading-relaxed text-muted-foreground">
                    {t("Hi 👋 Ask me anything about LHC Forex — coaching, courses, pricing or how to start.")}
                  </p>
                  <div className="grid gap-2">
                    {SUGGESTIONS.map((s) => (
                      <button
                        key={t(s)}
                        type="button"
                        onClick={() => send(t(s))}
                        className="glass-btn rounded-xl border border-border px-3 py-2 text-left text-[14px] transition-colors hover:bg-secondary"
                      >
                        {t(s)}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {messages.map((message) => {
                const text = message.parts
                  .map((part) => (part.type === "text" ? part.text : ""))
                  .join("");
                if (!text) return null;
                return (
                  <Message from={message.role} key={message.id}>
                    <MessageContent>
                      {message.role === "assistant" ? (
                        <MessageResponse>{text}</MessageResponse>
                      ) : (
                        text
                      )}
                    </MessageContent>
                  </Message>
                );
              })}

              {status === "submitted" && <Shimmer>{t("Thinking...")}</Shimmer>}

              {error && (
                <p className="text-[13px] text-destructive">
                  {t("Something went wrong. Please try again, or DM @thelordharvey on Instagram.")}
                </p>
              )}
            </ConversationContent>
            <ConversationScrollButton />
          </Conversation>

          <div className="border-t border-border p-3">
            <PromptInput
              onSubmit={(_, event) => {
                event.preventDefault();
                send(input);
              }}
            >
              <PromptInputTextarea
                ref={textareaRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={t("Ask a question...")}
              />
              <PromptInputFooter className="justify-end">
                <PromptInputSubmit status={status} disabled={!input.trim() && !isBusy} />
              </PromptInputFooter>
            </PromptInput>
          </div>
        </div>
      )}
    </>
  );
}
