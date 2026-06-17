"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Props {
  recipientName: string;
  t: {
    reveal_title: string;
    reveal_subtitle: string;
    open: string;
  };
  onReveal: () => void;
}

export default function RevealModal({ recipientName, t, onReveal }: Props) {
  const [particles, setParticles] = useState<
    { id: number; x: number; y: number; size: number; color: string }[]
  >([]);

  useEffect(() => {
    const colors = ["#ff6b9d", "#a855f7", "#60a5fa", "#ffd6e7", "#e0b0ff"];
    setParticles(
      Array.from({ length: 20 }, (_, i) => ({
        id: i,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 6 + 3,
        color: colors[Math.floor(Math.random() * colors.length)],
      }))
    );
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      style={{
        position: "fixed",
        inset: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 50,
        padding: "20px",
        background: "rgba(10, 6, 18, 0.92)",
        backdropFilter: "blur(24px)",
      }}
    >
      {/* Floating particles */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: [0, 0.8, 0],
            scale: [0, 1, 0],
            y: [-20, -80],
            x: [0, (Math.random() - 0.5) * 60],
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            delay: Math.random() * 2,
            repeat: Infinity,
            repeatDelay: Math.random() * 3,
          }}
          style={{
            position: "absolute",
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            borderRadius: "50%",
            background: p.color,
            pointerEvents: "none",
          }}
        />
      ))}

      <motion.div
        initial={{ opacity: 0, scale: 0.7, y: 60 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
        className="glass glow-violet"
        style={{
          maxWidth: "420px",
          width: "100%",
          borderRadius: "28px",
          padding: "48px 40px",
          textAlign: "center",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Inner glow */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at 50% 0%, rgba(168,85,247,0.12) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          style={{ fontSize: "64px", marginBottom: "20px" }}
        >
          💌
        </motion.div>

        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(22px, 4vw, 30px)",
            fontWeight: 400,
            color: "#f0e8ff",
            marginBottom: "12px",
            lineHeight: 1.3,
          }}
        >
          {t.reveal_title}
        </h2>

        <p
          style={{
            color: "rgba(240,232,255,0.6)",
            fontSize: "15px",
            marginBottom: "8px",
            lineHeight: 1.6,
          }}
        >
          {t.reveal_subtitle}
        </p>

        <p
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "20px",
            fontStyle: "italic",
            color: "rgba(240,232,255,0.5)",
            marginBottom: "36px",
          }}
        >
          {recipientName}
        </p>

        <motion.button
          onClick={onReveal}
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.97 }}
          className="btn-primary"
          style={{ width: "100%", fontSize: "16px", padding: "16px 32px" }}
        >
          {t.open} ✨
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
