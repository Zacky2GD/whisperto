"use client";

import { useState, useEffect, useRef, Suspense } from "react";
import { useParams, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "@/components/Navbar";
import GlassCard from "@/components/GlassCard";
import RevealModal from "@/components/RevealModal";
import { detectLang, getLocale, type Lang } from "@/lib/i18n";
import { getConfession, type Confession } from "@/lib/storage";

function ConfessionContent() {
  const params = useParams();
  const searchParams = useSearchParams();
  const id = params.id as string;

  const [lang, setLang] = useState<Lang>("en");
  const [mounted, setMounted] = useState(false);
  const [confession, setConfession] = useState<Confession | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [showReveal, setShowReveal] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [muted, setMuted] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const urlLang = searchParams.get("lang");
    const stored = localStorage.getItem("whisperto_lang");
    setLang(detectLang(urlLang, stored));
    setMounted(true);
  }, [searchParams]);

  useEffect(() => {
    if (!id) return;
    async function load() {
      setLoading(true);
      const data = await getConfession(id);
      if (data) {
        setConfession(data);
        if (data.revealMode) {
          setShowReveal(true);
        } else {
          setRevealed(true);
        }
      } else {
        setNotFound(true);
      }
      setLoading(false);
    }
    load();
  }, [id]);

  const handleLangChange = (newLang: Lang) => {
    setLang(newLang);
    localStorage.setItem("whisperto_lang", newLang);
  };

  const handleReveal = () => {
    setShowReveal(false);
    setRevealed(true);
  };

  const toggleAudio = () => {
    if (!audioRef.current) return;
    if (muted) {
      audioRef.current.play().catch(() => {});
      setMuted(false);
    } else {
      audioRef.current.pause();
      setMuted(true);
    }
  };

  const t = getLocale(lang);

  if (!mounted) return null;

  return (
    <>
      <Navbar t={t} lang={lang} onLangChange={handleLangChange} />

      {/* Ambient audio - lo-fi piano tone generated via oscillator */}
      {/* We skip the actual audio element since we have no audio file, just provide the toggle */}

      {/* Loading */}
      {loading && (
        <main
          style={{
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <motion.div
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            style={{
              fontFamily: "var(--font-display)",
              fontSize: "24px",
              color: "rgba(240,232,255,0.5)",
            }}
          >
            💌
          </motion.div>
        </main>
      )}

      {/* Not found */}
      {!loading && notFound && (
        <main
          style={{
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "24px",
          }}
        >
          <GlassCard style={{ textAlign: "center", maxWidth: "400px" }}>
            <div style={{ fontSize: "48px", marginBottom: "16px" }}>🔍</div>
            <h2
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "24px",
                color: "#f0e8ff",
                marginBottom: "12px",
              }}
            >
              Confession not found
            </h2>
            <p style={{ color: "rgba(240,232,255,0.5)", fontSize: "14px" }}>
              This link may have expired or doesn't exist.
            </p>
          </GlassCard>
        </main>
      )}

      {/* Reveal modal */}
      <AnimatePresence>
        {!loading && !notFound && showReveal && confession && (
          <RevealModal
            recipientName={confession.recipientName}
            t={t.confession}
            onReveal={handleReveal}
          />
        )}
      </AnimatePresence>

      {/* Confession content */}
      <AnimatePresence>
        {!loading && !notFound && revealed && confession && (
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
            <div style={{ maxWidth: "520px", width: "100%" }}>
              {/* Heart icon */}
              <motion.div
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  textAlign: "center",
                  marginBottom: "24px",
                  fontSize: "52px",
                }}
              >
                <motion.span
                  animate={{ scale: [1, 1.08, 1] }}
                  transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                  style={{ display: "inline-block" }}
                >
                  💌
                </motion.span>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
              >
                <GlassCard glow="rose" style={{ marginBottom: "16px" }}>
                  {/* To / From header */}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginBottom: "24px",
                      gap: "16px",
                      flexWrap: "wrap",
                    }}
                  >
                    <div>
                      <p
                        style={{
                          fontSize: "10px",
                          color: "rgba(240,232,255,0.35)",
                          textTransform: "uppercase",
                          letterSpacing: "0.1em",
                          marginBottom: "4px",
                        }}
                      >
                        {t.confession.to}
                      </p>
                      <p
                        style={{
                          fontFamily: "var(--font-display)",
                          fontSize: "22px",
                          fontWeight: 400,
                          color: "#f0e8ff",
                        }}
                      >
                        {confession.recipientName}
                      </p>
                      {confession.recipientBio && (
                        <p
                          style={{
                            fontSize: "12px",
                            color: "rgba(240,232,255,0.4)",
                            marginTop: "2px",
                          }}
                        >
                          {confession.recipientBio}
                        </p>
                      )}
                    </div>

                    <div style={{ textAlign: "right" }}>
                      <p
                        style={{
                          fontSize: "10px",
                          color: "rgba(240,232,255,0.35)",
                          textTransform: "uppercase",
                          letterSpacing: "0.1em",
                          marginBottom: "4px",
                        }}
                      >
                        {t.confession.from}
                      </p>
                      <p
                        style={{
                          fontFamily: "var(--font-display)",
                          fontSize: "18px",
                          fontStyle: "italic",
                          color: "rgba(240,232,255,0.7)",
                        }}
                      >
                        {confession.anonymous || !confession.senderName
                          ? t.confession.anonymous
                          : confession.senderName}
                      </p>
                    </div>
                  </div>

                  {/* Divider */}
                  <div
                    style={{
                      height: "1px",
                      background:
                        "linear-gradient(90deg, transparent, rgba(255,107,157,0.3), rgba(168,85,247,0.3), transparent)",
                      marginBottom: "24px",
                    }}
                  />

                  {/* Message */}
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    style={{
                      fontFamily: "var(--font-display)",
                      fontSize: "clamp(16px, 2.5vw, 20px)",
                      lineHeight: 1.8,
                      color: confession.message
                        ? "rgba(240,232,255,0.85)"
                        : "rgba(240,232,255,0.45)",
                      fontStyle: confession.message ? "normal" : "italic",
                    }}
                  >
                    {confession.message || t.confession.message_fallback}
                  </motion.p>
                </GlassCard>

                {/* Footer */}
                <div style={{ textAlign: "center" }}>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "rgba(240,232,255,0.2)",
                    }}
                  >
                    {t.confession.powered}
                  </p>
                </div>
              </motion.div>
            </div>
          </main>
        )}
      </AnimatePresence>
    </>
  );
}

export default function ConfessionPage() {
  return (
    <Suspense>
      <ConfessionContent />
    </Suspense>
  );
}
