import type { Metadata } from "next";
import "./globals.css";
import AppShell from "@/components/AppShell";

// Note: Google Fonts require network access at build time. This environment builds
// offline, so we fall back to high-quality system font stacks defined in globals.css
// via the --font-sora / --font-inter / --font-jbmono CSS variables. Swap in
// next/font/google (Sora, Inter, JetBrains_Mono) if you build with internet access.

export const metadata: Metadata = {
  title: "ProfitPulse — Multichannel Seller Analytics",
  description: "Profit analytics dashboard for eBay, Shopify, Amazon & Walmart sellers.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-base-900 text-ink-100 font-body min-h-screen">
        <AppShell>{children}</AppShell>
      </body>
    </html>
  );
}
