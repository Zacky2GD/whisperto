"use client";

import { motion } from "framer-motion";

interface Props {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  glow?: "rose" | "violet" | "none";
  animate?: boolean;
}

export default function GlassCard({
  children,
  className = "",
  style,
  glow = "none",
  animate = true,
}: Props) {
  const glowClass =
    glow === "rose" ? "glow-rose" : glow === "violet" ? "glow-violet" : "";

  return (
    <motion.div
      initial={animate ? { opacity: 0, y: 24 } : false}
      animate={animate ? { opacity: 1, y: 0 } : false}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className={`glass ${glowClass} ${className}`}
      style={{
        borderRadius: "24px",
        padding: "32px",
        ...style,
      }}
    >
      {children}
    </motion.div>
  );
}
