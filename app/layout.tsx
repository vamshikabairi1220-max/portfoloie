import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Bairi Vamshika | AI & Data Science Developer",
  description:
    "Portfolio of Bairi Vamshika — AI & Data Science Developer specialising in deep learning, computer vision, and data analytics. B.Tech student at Vidya Jyothi Institute of Technology.",
  keywords: [
    "Bairi Vamshika",
    "AI Developer",
    "Data Science",
    "Deep Learning",
    "Computer Vision",
    "Portfolio",
    "Python",
    "Machine Learning",
  ],
  authors: [{ name: "Bairi Vamshika" }],
  openGraph: {
    title: "Bairi Vamshika | AI & Data Science Developer",
    description:
      "Intelligent systems, deep learning, and data-driven solutions.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
