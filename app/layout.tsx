import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Dipanshu Rana | Portfolio",
    template: "%s | Dipanshu Rana",
  },
  description:
    "Professional portfolio of Dipanshu Rana. Web development, digital experiences, and growth-focused solutions.",
  keywords: [
    "portfolio",
    "web developer",
    "frontend",
    "React",
    "Next.js",
    "Dipanshu Rana",
  ],
  authors: [{ name: "Dipanshu Rana", url: "https://dipanshurana.in" }],
  creator: "Dipanshu Rana",
  openGraph: {
    type: "website",
    title: "Dipanshu Rana | Portfolio",
    description:
      "Professional portfolio of Dipanshu Rana. Web development and digital experiences.",
    siteName: "Dipanshu Rana Portfolio",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dipanshu Rana | Portfolio",
    description:
      "Professional portfolio of Dipanshu Rana. Web development and digital experiences.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  metadataBase: new URL("https://dipanshurana.in"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">

      <body className="antialiased">{children}</body>
    </html>
  );
}
