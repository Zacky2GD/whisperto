"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SUPPORTED_LANGS, type Lang } from "@/lib/i18n";

interface Props {
  currentLang: Lang;
  onChange: (lang: Lang) => void;
}

export default function LanguageSwitcher({ currentLang, onChange }: Props) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const current = SUPPORTED_LANGS.find((l) => l.code === currentLang);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSelect = (code: Lang) => {
    onChange(code);
    setOpen(false);
    if (typeof window !== "undefined") {
      localStorage.setItem("whisperto_lang", code);
    }
  };

  return (
    <div ref={ref} style={{ position: "relative", display: "inline-block" }}>
      <button
        onClick={() => setOpen((v) => !v)}
        className="glass glass-hover"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          padding: "8px 14px",
          borderRadius: "50px",
          cursor: "pointer",
          fontSize: "13px",
          color: "rgba(240,232,255,0.8)",
          fontFamily: "var(--font-body)",
          border: "1px solid var(--glass-border)",
          background: "var(--glass-bg)",
          backdropFilter: "blur(20px)",
          transition: "all 0.2s",
        }}
        aria-label="Select language"
      >
        <span style={{ fontSize: "16px" }}>{current?.flag}</span>
        <span>{current?.label}</span>
        <span
          style={{
            opacity: 0.5,
            transform: open ? "rotate(180deg)" : "rotate(0)",
            transition: "transform 0.2s",
            display: "inline-block",
          }}
        >
          ▾
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="glass"
            style={{
              position: "absolute",
              top: "calc(100% + 8px)",
              right: 0,
              minWidth: "160px",
              borderRadius: "16px",
              overflow: "hidden",
              zIndex: 100,
              border: "1px solid var(--glass-border)",
            }}
          >
            {SUPPORTED_LANGS.map((lang) => (
              <button
                key={lang.code}
                onClick={() => handleSelect(lang.code)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  width: "100%",
                  padding: "10px 16px",
                  background:
                    lang.code === currentLang
                      ? "rgba(168,85,247,0.15)"
                      : "transparent",
                  border: "none",
                  color:
                    lang.code === currentLang
                      ? "#a855f7"
                      : "rgba(240,232,255,0.7)",
                  cursor: "pointer",
                  fontSize: "14px",
                  fontFamily: "var(--font-body)",
                  textAlign: "left",
                  transition: "background 0.15s",
                }}
                onMouseEnter={(e) => {
                  if (lang.code !== currentLang)
                    (e.currentTarget as HTMLButtonElement).style.background =
                      "rgba(255,255,255,0.06)";
                }}
                onMouseLeave={(e) => {
                  if (lang.code !== currentLang)
                    (e.currentTarget as HTMLButtonElement).style.background =
                      "transparent";
                }}
              >
                <span style={{ fontSize: "18px" }}>{lang.flag}</span>
                <span>{lang.label}</span>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
