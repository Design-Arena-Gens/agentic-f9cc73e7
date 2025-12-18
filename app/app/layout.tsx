import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Pipeline Pilot — Lead Generation Agent",
  description:
    "Convert visitors into qualified opportunities with an autonomous lead generation agent that scores, segments, and crafts outreach instantly.",
  metadataBase: new URL("https://agentic-f9cc73e7.vercel.app"),
  openGraph: {
    title: "Pipeline Pilot — Lead Generation Agent",
    description:
      "Capture leads, score intent, and automate outreach playbooks with a full-funnel copilot built for revenue teams.",
    url: "https://agentic-f9cc73e7.vercel.app",
    siteName: "Pipeline Pilot",
    images: [
      {
        url: "/og-cover.png",
        width: 1200,
        height: 630,
        alt: "Pipeline Pilot lead generation agent hero image",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pipeline Pilot — Lead Generation Agent",
    description:
      "Qualify and engage prospects in real time with a lead generation agent that never sleeps.",
    images: ["/og-cover.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
