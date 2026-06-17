"use client";

import Link from "next/link";
import LanguageSwitcher from "./LanguageSwitcher";
import { type Lang } from "@/lib/i18n";

interface Props {
  t: { nav: { create: string; about: string; home: string } };
  lang: Lang;
  onLangChange: (lang: Lang) => void;
}

export default function Navbar({ t, lang, onLangChange }: Props) {
  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        padding: "16px 24px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        backdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        background: "rgba(10,6,18,0.6)",
      }}
    >
      <Link
        href="/"
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "22px",
          fontWeight: 400,
          letterSpacing: "0.02em",
          textDecoration: "none",
          background: "linear-gradient(135deg, #ff6b9d, #a855f7)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          backgroundClip: "text",
        }}
      >
        WhisperTo
      </Link>

      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <Link
          href="/about"
          style={{
            fontSize: "14px",
            color: "rgba(240,232,255,0.6)",
            textDecoration: "none",
            transition: "color 0.2s",
          }}
          onMouseEnter={(e) =>
            ((e.target as HTMLElement).style.color = "rgba(240,232,255,0.9)")
          }
          onMouseLeave={(e) =>
            ((e.target as HTMLElement).style.color = "rgba(240,232,255,0.6)")
          }
        >
          {t.nav.about}
        </Link>
        <LanguageSwitcher currentLang={lang} onChange={onLangChange} />
      </div>
    </nav>
  );
}
