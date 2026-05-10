import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/contexts/ThemeContext";

export const metadata: Metadata = {
  title: "FutureShield AI – Predict. Protect. Prosper.",
  description: "Next-generation AI-powered Business Resilience & Future-Proofing Platform. Detect risks, forecast opportunities, and automate decisions with advanced AI.",
  keywords: "AI business intelligence, predictive analytics, business resilience, cyber security, supply chain AI",
  openGraph: {
    title: "FutureShield AI",
    description: "Predict. Protect. Prosper. – AI-Powered Business Resilience Platform",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // No 'dark' class by default → light mode is default
    // ThemeProvider will add 'dark' if user preference is saved
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased" style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }}>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
