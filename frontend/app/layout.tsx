import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";

export const metadata: Metadata = {
  title: "QueryPilot AI — SQL Optimization Copilot",
  description:
    "AI-powered SQL optimization, query analysis, and performance observability for developers.",
  keywords: ["SQL", "optimization", "AI", "database", "performance", "query"],
  authors: [{ name: "QueryPilot" }],
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "QueryPilot AI",
    description: "AI-powered SQL optimization copilot for developers.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className="dark"
      suppressHydrationWarning
    >
      <body
        className={`
          ${GeistSans.variable}
          ${GeistMono.variable}
          font-sans antialiased bg-background text-foreground
          min-h-screen overflow-x-hidden
        `}
      >
        {children}
      </body>
    </html>
  );
}