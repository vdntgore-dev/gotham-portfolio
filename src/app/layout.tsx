import type { Metadata } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/inter/700.css";
import "@fontsource/orbitron/500.css";
import "@fontsource/orbitron/600.css";
import "@fontsource/orbitron/700.css";
import "@fontsource/orbitron/800.css";
import "@fontsource/rajdhani/500.css";
import "@fontsource/rajdhani/600.css";
import "@fontsource/rajdhani/700.css";
import "@fontsource/jetbrains-mono/400.css";
import "@fontsource/jetbrains-mono/500.css";
import "@fontsource/jetbrains-mono/600.css";
import "@fontsource/jetbrains-mono/700.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "WAYNE_TECH_OS // Developer Portfolio",
  description:
    "Batman / Gotham Tech-themed developer portfolio — Computer Science & AI/ML undergraduate building intelligent systems and full-stack applications.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full antialiased dark">
      <body className="min-h-full flex flex-col bg-gotham-bg text-gray-200 font-sans relative overflow-x-hidden">
        {/* Global tactical grid backdrop */}
        <div
          aria-hidden="true"
          className="fixed inset-0 bg-tactical-grid opacity-35 pointer-events-none z-0"
        />
        <div
          aria-hidden="true"
          className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,rgba(245,197,24,0.04),transparent_55%)] pointer-events-none z-0"
        />
        <div className="relative z-10 flex-1 flex flex-col">{children}</div>
      </body>
    </html>
  );
}
