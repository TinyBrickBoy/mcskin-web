// Öffentliche Base-URL der mcskin-API. Über NEXT_PUBLIC_API_BASE überschreibbar
// (z. B. für eine Self-Hosted-Instanz).
export const API_BASE =
  process.env.NEXT_PUBLIC_API_BASE ?? "https://api.mcskin.me";

export const SITE_URL = "https://mcskin.me";

export type Variant = "skin" | "face" | "head" | "avatar" | "body" | "pfp";

/** Baut eine Render-URL für einen Spieler. */
export function buildURL(variant: Variant, player: string, size: number): string {
  const p = encodeURIComponent((player || "Notch").trim() || "Notch");
  return `${API_BASE}/${variant}/${p}?size=${size}`;
}
