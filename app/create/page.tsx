"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import GlassCard from "@/components/GlassCard";
import ConfessionForm, { type FormData } from "@/components/ConfessionForm";
import { QRCodeSVG } from "qrcode.react";
import { detectLang, getLocale, type Lang } from "@/lib/i18n";
import { saveConfession } from "@/lib/storage";
import { generateConfessionId } from "@/lib/crypto";

function CreateContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [lang, setLang] = useState<Lang>("en");
  const [mounted, setMounted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<{
    id: string;
    link: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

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

  const handleSubmit = async (data: FormData) => {
    setIsSubmitting(true);
    try {
      const id = generateConfessionId();
      const confession = {
        id,
        senderName: data.anonymous ? undefined : data.senderName || undefined,
        anonymous: data.anonymous,
        recipientName: data.recipientName,
        recipientBio: data.recipientBio || undefined,
        message: data.message || undefined,
        revealMode: data.revealMode,
        createdAt: new Date().toISOString(),
      };

      await saveConfession(confession);

      const baseUrl = window.location.origin;
      const link = `${baseUrl}/c/${id}?lang=${lang}`;
      setResult({ id, link });
    } catch (err) {
      console.error("Failed to save confession:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopy = async () => {
    if (!result) return;
    await navigator.clipboard.writeText(result.link);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  if (!mounted) return null;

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
        <div style={{ maxWidth: "520px", width: "100%" }}>
          {!result ? (
            <>
              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(28px, 4vw, 42px)",
                  fontWeight: 300,
                  textAlign: "center",
                  marginBottom: "32px",
                  color: "#f0e8ff",
                }}
              >
                <span className="gradient-text">{t.create.title}</span>
              </motion.h1>

              <GlassCard glow="violet">
                <ConfessionForm
                  t={t}
                  onSubmit={handleSubmit}
                  isSubmitting={isSubmitting}
                />
              </GlassCard>
            </>
          ) : (
            /* Result screen */
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <div style={{ textAlign: "center", marginBottom: "32px" }}>
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  style={{ fontSize: "56px", marginBottom: "16px" }}
                >
                  ✨
                </motion.div>
                <h2
                  style={{
                    fontFamily: "var(--font-display)",
                    fontSize: "clamp(24px, 4vw, 36px)",
                    fontWeight: 300,
                    color: "#f0e8ff",
                    marginBottom: "8px",
                  }}
                >
                  <span className="gradient-text">{t.result.title}</span>
                </h2>
                <p style={{ color: "rgba(240,232,255,0.5)", fontSize: "14px" }}>
                  {t.result.subtitle}
                </p>
              </div>

              <GlassCard glow="rose" style={{ marginBottom: "16px" }}>
                {/* Link display */}
                <div
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    borderRadius: "12px",
                    padding: "14px 16px",
                    marginBottom: "12px",
                    wordBreak: "break-all",
                    fontSize: "13px",
                    color: "rgba(240,232,255,0.6)",
                    border: "1px solid rgba(255,255,255,0.06)",
                    fontFamily: "monospace",
                  }}
                >
                  {result.link}
                </div>

                <button
                  onClick={handleCopy}
                  className="btn-primary"
                  style={{ width: "100%", marginBottom: "24px" }}
                >
                  {copied ? `✓ ${t.result.copied}` : `📋 ${t.result.copy}`}
                </button>

                {/* QR Code */}
                <div style={{ textAlign: "center" }}>
                  <p
                    style={{
                      fontSize: "12px",
                      color: "rgba(240,232,255,0.35)",
                      marginBottom: "16px",
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                    }}
                  >
                    {t.result.qr_title}
                  </p>
                  <div
                    style={{
                      display: "inline-block",
                      padding: "16px",
                      background: "white",
                      borderRadius: "16px",
                    }}
                  >
                    <QRCodeSVG
                      value={result.link}
                      size={160}
                      level="M"
                    />
                  </div>
                </div>
              </GlassCard>

              {/* Bot message template */}
              <GlassCard style={{ marginBottom: "16px" }}>
                <p
                  style={{
                    fontSize: "12px",
                    color: "rgba(240,232,255,0.35)",
                    marginBottom: "12px",
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                  }}
                >
                  💬 Template pesan bot
                </p>
                <div
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    borderRadius: "12px",
                    padding: "14px 16px",
                    fontSize: "13px",
                    color: "rgba(240,232,255,0.7)",
                    lineHeight: 1.7,
                    border: "1px solid rgba(255,255,255,0.06)",
                    whiteSpace: "pre-wrap",
                    fontFamily: "var(--font-body)",
                  }}
                >
                  {result.link}
                </div>
                <p style={{ fontSize: "12px", color: "rgba(240,232,255,0.3)", marginTop: "10px" }}>
                  Kirim link ini lewat bot kamu. Panduan integrasi bot ada di bawah. 👇
                </p>
              </GlassCard>

              <Link href={`/create?lang=${lang}`}>
                <button className="btn-ghost" style={{ width: "100%" }}>
                  {t.result.create_another}
                </button>
              </Link>
            </motion.div>
          )}
        </div>
      </main>
    </>
  );
}

export default function CreatePage() {
  return (
    <Suspense>
      <CreateContent />
    </Suspense>
  );
}
