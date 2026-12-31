/**
 * Durcissement serveur : origines autorisées, limitation de débit, validation stricte des
 * messages du chat et en-têtes de sécurité HTTP. Aucune dépendance, utilisable sur tout hébergeur.
 */

const DEFAULT_ORIGINS = [
  "https://lhc-group.lovable.app",
  "https://lhcgroup.netlify.app",
  "https://main--lhcgroup.netlify.app",
];

/** Origines supplémentaires via la variable d'environnement ALLOWED_ORIGINS (séparées par des virgules). */
function allowedOrigins(): string[] {
  const extra = (process.env["ALLOWED_ORIGINS"] ?? "")
    .split(",")
    .map((o) => o.trim())
    .filter(Boolean);
  return [...DEFAULT_ORIGINS, ...extra];
}

export function isAllowedOrigin(origin: string | null): boolean {
  if (!origin) return false;
  if (allowedOrigins().includes(origin)) return true;
  // Aperçus de l'éditeur Lovable et développement local.
  if (/^https:\/\/id-preview--[a-z0-9-]+\.lovable\.app$/.test(origin)) return true;
  if (/^http:\/\/localhost:\d+$/.test(origin)) return true;
  return false;
}

/** En-têtes CORS : uniquement pour une origine autorisée, jamais « * ». */
export function corsHeaders(request: Request): Record<string, string> {
  const origin = request.headers.get("origin");
  const base: Record<string, string> = {
    Vary: "Origin",
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
  };
  if (!isAllowedOrigin(origin)) return base;
  return {
    ...base,
    "Access-Control-Allow-Origin": origin as string,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, X-Lovable-AIG-Run-ID, X-LHC-Language",
    "Access-Control-Expose-Headers": "X-Lovable-AIG-Run-ID",
    "Access-Control-Max-Age": "600",
  };
}

/* ───────── Limitation de débit (en mémoire, par IP) ─────────
 * Sur un hébergement « serverless », chaque instance a sa propre mémoire : c'est une protection
 * de base. Pour une protection complète, ajouter une règle de limitation chez l'hébergeur / Cloudflare. */
const WINDOWS: { ms: number; max: number }[] = [
  { ms: 60_000, max: 8 },
  { ms: 3_600_000, max: 60 },
];
const hits = new Map<string, number[]>();

export function clientIp(request: Request): string {
  const h = request.headers;
  const raw =
    h.get("cf-connecting-ip") ??
    h.get("x-nf-client-connection-ip") ??
    h.get("x-real-ip") ??
    h.get("x-forwarded-for")?.split(",")[0] ??
    "unknown";
  return raw.trim().slice(0, 64) || "unknown";
}

/** Retourne le nombre de secondes à attendre si la limite est dépassée, sinon null. */
export function rateLimit(key: string, now = Date.now()): number | null {
  const longest = WINDOWS[WINDOWS.length - 1].ms;
  const list = (hits.get(key) ?? []).filter((t) => now - t < longest);
  for (const w of WINDOWS) {
    const recent = list.filter((t) => now - t < w.ms);
    if (recent.length >= w.max) {
      hits.set(key, list);
      return Math.max(1, Math.ceil((w.ms - (now - recent[0])) / 1000));
    }
  }
  list.push(now);
  hits.set(key, list);
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (!v.some((t) => now - t < longest)) hits.delete(k);
  }
  return null;
}

/* ───────── Validation du chat ───────── */
const MAX_BODY_BYTES = 24_000;
const MAX_MESSAGES = 16;
const MAX_TEXT = 1_200;
const MAX_TOTAL_TEXT = 6_000;

export type CleanMessage = {
  id: string;
  role: "user" | "assistant";
  parts: { type: "text"; text: string }[];
};

/** Ne garde que du texte brut, avec les rôles user/assistant : aucun système, outil ni fichier. */
export function sanitizeMessages(input: unknown): CleanMessage[] | null {
  if (!Array.isArray(input) || input.length === 0 || input.length > MAX_MESSAGES) return null;
  const out: CleanMessage[] = [];
  let total = 0;
  for (const raw of input) {
    if (!raw || typeof raw !== "object") return null;
    const m = raw as { id?: unknown; role?: unknown; parts?: unknown };
    if (m.role !== "user" && m.role !== "assistant") return null;
    if (!Array.isArray(m.parts)) return null;
    let text = "";
    for (const p of m.parts) {
      if (p && typeof p === "object" && (p as { type?: unknown }).type === "text") {
        const t = (p as { text?: unknown }).text;
        if (typeof t === "string") text += t;
      }
    }
    text = text.replace(/\u0000/g, "").slice(0, MAX_TEXT).trim();
    if (!text) continue;
    total += text.length;
    if (total > MAX_TOTAL_TEXT) return null;
    const id = typeof m.id === "string" ? m.id.replace(/[^\w-]/g, "").slice(0, 64) : "";
    out.push({ id: id || `m${out.length}`, role: m.role, parts: [{ type: "text", text }] });
  }
  if (!out.length || out[out.length - 1].role !== "user") return null;
  return out;
}

export async function readJsonBody(request: Request): Promise<unknown | null> {
  const type = request.headers.get("content-type") ?? "";
  if (!type.toLowerCase().includes("application/json")) return null;
  const declared = Number(request.headers.get("content-length") ?? "0");
  if (declared > MAX_BODY_BYTES) return null;
  try {
    const text = await request.text();
    if (text.length > MAX_BODY_BYTES) return null;
    return JSON.parse(text);
  } catch {
    return null;
  }
}

/* ───────── En-têtes de sécurité des pages ───────── */
const IS_PREVIEW = /(^|\.)(id-preview--[a-z0-9-]+\.lovable\.app|lovableproject\.com|lovable\.dev)$/;

export function securityHeaders(host: string | null): Record<string, string> {
  const h = (host ?? "").split(":")[0].toLowerCase();
  const preview = IS_PREVIEW.test(h) || h === "localhost";
  const headers: Record<string, string> = {
    "Strict-Transport-Security": "max-age=31536000",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Permissions-Policy":
      "camera=(), microphone=(), geolocation=(), payment=(), usb=(), bluetooth=(), interest-cohort=()",
    "Cross-Origin-Opener-Policy": "same-origin",
    "X-Permitted-Cross-Domain-Policies": "none",
  };
  // L'éditeur Lovable affiche le site dans un cadre et injecte ses propres scripts : pas de CSP en aperçu.
  if (!preview) {
    headers["Content-Security-Policy"] = CSP;
    headers["X-Frame-Options"] = "DENY";
  }
  return headers;
}

export const CSP = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  // Les pages rendues côté serveur contiennent des scripts d'amorçage en ligne.
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' data: https://fonts.gstatic.com",
  "img-src 'self' data: blob: https:",
  "media-src 'self' blob: https:",
  "connect-src 'self' https://lhc-group.lovable.app https://lhc-mentor-ia.netlify.app",
  "frame-src 'none'",
  "upgrade-insecure-requests",
].join("; ");

export function withSecurityHeaders(response: Response, host: string | null): Response {
  const headers = new Headers(response.headers);
  for (const [k, v] of Object.entries(securityHeaders(host))) {
    if (!headers.has(k)) headers.set(k, v);
  }
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}
