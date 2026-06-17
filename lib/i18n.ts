import en from "@/locales/en.json";
import id from "@/locales/id.json";
import zhCN from "@/locales/zh-CN.json";
import ja from "@/locales/ja.json";

export type Lang = "en" | "id" | "zh-CN" | "ja";

export const SUPPORTED_LANGS: { code: Lang; label: string; flag: string }[] = [
  { code: "en", label: "English", flag: "🇺🇸" },
  { code: "id", label: "Indonesia", flag: "🇮🇩" },
  { code: "zh-CN", label: "中文", flag: "🇨🇳" },
  { code: "ja", label: "日本語", flag: "🇯🇵" },
];

const locales: Record<Lang, typeof en> = { en, id, "zh-CN": zhCN, ja };

export function getLocale(lang: Lang): typeof en {
  return locales[lang] ?? locales["en"];
}

export function detectLang(
  urlParam?: string | null,
  storedLang?: string | null
): Lang {
  const supported = SUPPORTED_LANGS.map((l) => l.code);
  if (urlParam && supported.includes(urlParam as Lang)) return urlParam as Lang;
  if (storedLang && supported.includes(storedLang as Lang))
    return storedLang as Lang;
  if (typeof navigator !== "undefined") {
    const nav = navigator.language;
    if (nav.startsWith("id")) return "id";
    if (nav.startsWith("zh")) return "zh-CN";
    if (nav.startsWith("ja")) return "ja";
  }
  return "en";
}
