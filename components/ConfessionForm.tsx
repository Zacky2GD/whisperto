"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { type Lang } from "@/lib/i18n";

export interface FormData {
  senderName: string;
  anonymous: boolean;
  recipientName: string;
  recipientBio: string;
  message: string;
  revealMode: boolean;
}

interface Props {
  t: {
    create: {
      title: string;
      step: string;
      of: string;
      step1_title: string;
      sender_label: string;
      sender_placeholder: string;
      anonymous_toggle: string;
      step2_title: string;
      recipient_label: string;
      recipient_placeholder: string;
      step3_title: string;
      bio_label: string;
      bio_placeholder: string;
      step4_title: string;
      message_label: string;
      message_placeholder: string;
      step5_title: string;
      reveal_label: string;
      reveal_desc: string;
      next: string;
      back: string;
      submit: string;
      submitting: string;
    };
  };
  onSubmit: (data: FormData) => Promise<void>;
  isSubmitting: boolean;
}

const TOTAL_STEPS = 5;

export default function ConfessionForm({ t, onSubmit, isSubmitting }: Props) {
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1);
  const [data, setData] = useState<FormData>({
    senderName: "",
    anonymous: false,
    recipientName: "",
    recipientBio: "",
    message: "",
    revealMode: false,
  });

  const update = (key: keyof FormData, value: string | boolean) =>
    setData((prev) => ({ ...prev, [key]: value }));

  const canNext = () => {
    if (step === 2 && !data.recipientName.trim()) return false;
    return true;
  };

  const go = (dir: 1 | -1) => {
    setDirection(dir);
    setStep((s) => s + dir);
  };

  const handleSubmit = async () => {
    if (!data.recipientName.trim()) return;
    await onSubmit(data);
  };

  const stepTitles = [
    t.create.step1_title,
    t.create.step2_title,
    t.create.step3_title,
    t.create.step4_title,
    t.create.step5_title,
  ];

  const variants = {
    enter: (d: number) => ({
      x: d > 0 ? 60 : -60,
      opacity: 0,
    }),
    center: { x: 0, opacity: 1 },
    exit: (d: number) => ({
      x: d > 0 ? -60 : 60,
      opacity: 0,
    }),
  };

  return (
    <div>
      {/* Step indicator */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "8px",
          marginBottom: "32px",
        }}
      >
        {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
          <div
            key={i}
            className={`step-dot ${i + 1 === step ? "active" : i + 1 < step ? "done" : ""}`}
          />
        ))}
      </div>

      {/* Step label */}
      <p
        style={{
          textAlign: "center",
          fontSize: "12px",
          color: "rgba(240,232,255,0.35)",
          marginBottom: "8px",
          letterSpacing: "0.08em",
          textTransform: "uppercase",
        }}
      >
        {t.create.step} {step} {t.create.of} {TOTAL_STEPS}
      </p>

      {/* Step content */}
      <div style={{ overflow: "hidden", minHeight: "200px" }}>
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={step}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Step 1: Sender */}
            {step === 1 && (
              <div>
                <h2 style={stepTitleStyle}>{stepTitles[0]}</h2>

                <label style={labelStyle}>{t.create.sender_label}</label>
                <input
                  className="input-glass"
                  placeholder={t.create.sender_placeholder}
                  value={data.senderName}
                  onChange={(e) => update("senderName", e.target.value)}
                  disabled={data.anonymous}
                  style={{
                    marginBottom: "20px",
                    opacity: data.anonymous ? 0.4 : 1,
                  }}
                />

                <div
                  className="toggle-wrap"
                  onClick={() => update("anonymous", !data.anonymous)}
                  style={{ userSelect: "none" }}
                >
                  <div className={`toggle-track ${data.anonymous ? "on" : ""}`}>
                    <div className="toggle-thumb" />
                  </div>
                  <span
                    style={{ color: "rgba(240,232,255,0.7)", fontSize: "14px" }}
                  >
                    {t.create.anonymous_toggle}
                  </span>
                </div>
              </div>
            )}

            {/* Step 2: Recipient */}
            {step === 2 && (
              <div>
                <h2 style={stepTitleStyle}>{stepTitles[1]}</h2>
                <label style={labelStyle}>{t.create.recipient_label} *</label>
                <input
                  className="input-glass"
                  placeholder={t.create.recipient_placeholder}
                  value={data.recipientName}
                  onChange={(e) => update("recipientName", e.target.value)}
                  autoFocus
                />
              </div>
            )}

            {/* Step 3: Bio */}
            {step === 3 && (
              <div>
                <h2 style={stepTitleStyle}>{stepTitles[2]}</h2>
                <label style={labelStyle}>{t.create.bio_label}</label>
                <input
                  className="input-glass"
                  placeholder={t.create.bio_placeholder}
                  value={data.recipientBio}
                  onChange={(e) => update("recipientBio", e.target.value)}
                  autoFocus
                />
              </div>
            )}

            {/* Step 4: Message */}
            {step === 4 && (
              <div>
                <h2 style={stepTitleStyle}>{stepTitles[3]}</h2>
                <label style={labelStyle}>{t.create.message_label}</label>
                <textarea
                  className="input-glass"
                  placeholder={t.create.message_placeholder}
                  value={data.message}
                  onChange={(e) => update("message", e.target.value)}
                  rows={5}
                  autoFocus
                  style={{ resize: "vertical" }}
                />
              </div>
            )}

            {/* Step 5: Reveal mode */}
            {step === 5 && (
              <div>
                <h2 style={stepTitleStyle}>{stepTitles[4]}</h2>

                <div
                  onClick={() => update("revealMode", !data.revealMode)}
                  className="glass glass-hover"
                  style={{
                    padding: "20px",
                    borderRadius: "16px",
                    cursor: "pointer",
                    transition: "all 0.2s",
                    border: data.revealMode
                      ? "1px solid rgba(168,85,247,0.4)"
                      : "1px solid var(--glass-border)",
                    background: data.revealMode
                      ? "rgba(168,85,247,0.08)"
                      : "var(--glass-bg)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "14px",
                    }}
                  >
                    <div
                      className={`toggle-track ${data.revealMode ? "on" : ""}`}
                      style={{ marginTop: "2px" }}
                    >
                      <div className="toggle-thumb" />
                    </div>
                    <div>
                      <p
                        style={{
                          fontWeight: 500,
                          color: "#f0e8ff",
                          marginBottom: "6px",
                          fontSize: "15px",
                        }}
                      >
                        🎬 {t.create.reveal_label}
                      </p>
                      <p
                        style={{
                          color: "rgba(240,232,255,0.5)",
                          fontSize: "13px",
                          lineHeight: 1.6,
                        }}
                      >
                        {t.create.reveal_desc}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation buttons */}
      <div
        style={{
          display: "flex",
          gap: "12px",
          marginTop: "32px",
          justifyContent: step === 1 ? "flex-end" : "space-between",
        }}
      >
        {step > 1 && (
          <button onClick={() => go(-1)} className="btn-ghost">
            {t.create.back}
          </button>
        )}

        {step < TOTAL_STEPS ? (
          <button
            onClick={() => go(1)}
            className="btn-primary"
            disabled={!canNext()}
            style={{ marginLeft: step === 1 ? "auto" : "0" }}
          >
            {t.create.next}
          </button>
        ) : (
          <button
            onClick={handleSubmit}
            className="btn-primary"
            disabled={isSubmitting || !data.recipientName.trim()}
          >
            {isSubmitting ? t.create.submitting : t.create.submit}
          </button>
        )}
      </div>
    </div>
  );
}

const stepTitleStyle: React.CSSProperties = {
  fontFamily: "var(--font-display)",
  fontSize: "clamp(20px, 3.5vw, 28px)",
  fontWeight: 400,
  color: "#f0e8ff",
  marginBottom: "20px",
};

const labelStyle: React.CSSProperties = {
  display: "block",
  fontSize: "12px",
  color: "rgba(240,232,255,0.45)",
  marginBottom: "8px",
  letterSpacing: "0.06em",
  textTransform: "uppercase",
};
