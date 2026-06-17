import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "WhisperTo — Say what your heart has been holding",
  description:
    "Send anonymous confessions. Let someone know they matter. Beautiful, emotional, private.",
  openGraph: {
    title: "WhisperTo",
    description: "Say what your heart has been holding.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {/* Ambient background blobs */}
        <div className="blob blob-rose" aria-hidden="true" />
        <div className="blob blob-violet" aria-hidden="true" />
        <div className="blob blob-blue" aria-hidden="true" />
        <div style={{ position: "relative", zIndex: 1 }}>{children}</div>
      </body>
    </html>
  );
}
