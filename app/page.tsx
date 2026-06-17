"use client";

import { useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { detectLang, getLocale, type Lang } from "@/lib/i18n";
import { Suspense } from "react";

function LandingContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [lang, setLang] = useState<Lang>("en");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const urlLang = searchParams.get("lang");
    const stored =
      typeof window !== "undefined"
        ? localStorage.getItem("whisperto_lang")
        : null;
    setLang(detectLang(urlLang, stored));
    setMounted(true);
  }, [searchParams]);

  const handleLangChange = (newLang: Lang) => {
    setLang(newLang);
    localStorage.setItem("whisperto_lang", newLang);
  };

  const t = getLocale(lang);

  if (!mounted) return null;

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.12, delayChildren: 0.2 },
    },
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
  };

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
          textAlign: "center",
        }}
      >
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          style={{ maxWidth: "640px", width: "100%" }}
        >
          {/* Icon */}
          <motion.div variants={item}>
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              style={{ fontSize: "72px", marginBottom: "24px", display: "block" }}
            >
              💌
            </motion.div>
          </motion.div>

          {/* Brand */}
          <motion.h1
            variants={item}
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(48px, 8vw, 80px)",
              fontWeight: 300,
              lineHeight: 1.1,
              marginBottom: "8px",
              letterSpacing: "-0.02em",
            }}
          >
            <span className="gradient-text">WhisperTo</span>
          </motion.h1>

          {/* Tagline */}
          <motion.p
            variants={item}
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "clamp(18px, 3vw, 26px)",
              fontStyle: "italic",
              color: "rgba(240,232,255,0.75)",
              marginBottom: "12px",
              fontWeight: 300,
            }}
          >
            {t.landing.tagline}
          </motion.p>

          {/* Subtitle */}
          <motion.p
            variants={item}
            style={{
              fontSize: "15px",
              color: "rgba(240,232,255,0.45)",
              marginBottom: "48px",
              lineHeight: 1.7,
            }}
          >
            {t.landing.subtitle}
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={item}
            style={{
              display: "flex",
              gap: "16px",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <Link href={`/create?lang=${lang}`}>
              <motion.button
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="btn-primary"
                style={{ fontSize: "16px", padding: "16px 36px" }}
              >
                {t.landing.cta_create}
              </motion.button>
            </Link>
            <Link href={`/about?lang=${lang}`}>
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                className="btn-ghost"
                style={{ fontSize: "15px" }}
              >
                {t.landing.cta_about}
              </motion.button>
            </Link>
          </motion.div>
        </motion.div>

        {/* Floating decorative elements */}
        <div
          style={{ position: "absolute", inset: 0, pointerEvents: "none", overflow: "hidden" }}
          aria-hidden="true"
        >
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              animate={{
                y: [0, -20, 0],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 4 + i * 0.8,
                repeat: Infinity,
                delay: i * 0.7,
              }}
              style={{
                position: "absolute",
                left: `${10 + i * 15}%`,
                top: `${20 + (i % 3) * 25}%`,
                width: 4 + (i % 3) * 2,
                height: 4 + (i % 3) * 2,
                borderRadius: "50%",
                background:
                  i % 2 === 0 ? "rgba(255,107,157,0.4)" : "rgba(168,85,247,0.4)",
              }}
            />
          ))}
        </div>

        {/* Footer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          style={{
            position: "fixed",
            bottom: "24px",
            fontSize: "12px",
            color: "rgba(240,232,255,0.2)",
          }}
        >
          made with ♥ by itss.z4ckyzz
        </motion.p>
      </main>
    </>
  );
}

export default function LandingPage() {
  return (
    <Suspense>
      <LandingContent />
    </Suspense>
  );
}
