"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import GlassCard from "@/components/GlassCard";
import { detectLang, getLocale, type Lang } from "@/lib/i18n";

function AboutContent() {
  const searchParams = useSearchParams();
  const [lang, setLang] = useState<Lang>("en");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const urlLang = searchParams.get("lang");
    const stored = localStorage.getItem("whisperto_lang");
    setLang(detectLang(urlLang, stored));
    setMounted(true);
  }, [searchParams]);

  const handleLangChange = (newLang: Lang) => {
    setLang(newLang);
    localStorage.setItem("whisperto_lang", newLang);
  };

  const t = getLocale(lang);

  if (!mounted) return null;

  const credits = [
    { role: t.about.creator, name: "itss.z4ckyzz", icon: "✨" },
    { role: t.about.ai_dev, name: "Claude (Anthropic)", icon: "🤖" },
    { role: t.about.ai_ideation, name: "ChatGPT (OpenAI)", icon: "💡" },
    { role: t.about.deployment, name: "Vercel", icon: "🚀" },
  ];

  return (
    <>
      <Navbar t={t} lang={lang} onLangChange={handleLangChange} />

      <main
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "100px 24px 60px",
        }}
      >
        <div style={{ maxWidth: "600px", width: "100%" }}>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(32px, 5vw, 52px)",
              fontWeight: 300,
              marginBottom: "40px",
              textAlign: "center",
            }}
          >
            <span className="gradient-text">{t.about.title}</span>
          </motion.h1>

          {/* What section */}
          <GlassCard glow="violet" style={{ marginBottom: "20px" }}>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "24px",
                fontWeight: 400,
                marginBottom: "16px",
                color: "#f0e8ff",
              }}
            >
              {t.about.what_title}
            </h2>
            <p
              style={{
                color: "rgba(240,232,255,0.65)",
                lineHeight: 1.75,
                fontSize: "15px",
              }}
            >
              {t.about.what_body}
            </p>
          </GlassCard>

          {/* Credits */}
          <GlassCard glow="rose">
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "24px",
                fontWeight: 400,
                marginBottom: "20px",
                color: "#f0e8ff",
              }}
            >
              {t.about.credits_title}
            </h2>
            <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
              {credits.map((c, i) => (
                <motion.div
                  key={c.role}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "14px",
                    padding: "14px 16px",
                    background: "rgba(255,255,255,0.04)",
                    borderRadius: "12px",
                    border: "1px solid rgba(255,255,255,0.06)",
                  }}
                >
                  <span style={{ fontSize: "22px" }}>{c.icon}</span>
                  <div>
                    <p
                      style={{
                        fontSize: "11px",
                        color: "rgba(240,232,255,0.4)",
                        marginBottom: "2px",
                        textTransform: "uppercase",
                        letterSpacing: "0.08em",
                      }}
                    >
                      {c.role}
                    </p>
                    <p style={{ color: "#f0e8ff", fontSize: "15px", fontWeight: 500 }}>
                      {c.name}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </GlassCard>
        </div>
      </main>
    </>
  );
}

export default function AboutPage() {
  return (
    <Suspense>
      <AboutContent />
    </Suspense>
  );
}
