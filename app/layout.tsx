import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/providers/ThemeProvider";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata = {
  title: "Lunay Simão | Backend & Full Stack Engineer",
  description:
    "Backend and Full Stack Engineer specialised in financial systems, payment infrastructures and scalable enterprise platforms. Experienced in Java, Spring Boot, PostgreSQL and distributed systems.",
  keywords: [
    "Lunay Simão",
    "Backend Engineer",
    "Java Developer",
    "Spring Boot",
    "Full Stack Engineer",
    "Financial Systems",
    "Payment Systems",
    "Software Engineer Portugal",
  ],
  authors: [{ name: "Lunay Simão" }],
  creator: "Lunay Simão",
  openGraph: {
    title: "Lunay Simão | Backend & Full Stack Engineer",
    description:
      "Engineer specialised in financial systems, payment infrastructures and enterprise platforms.",
    url: "https://lunay-portfolio.vercel.app",
    siteName: "Lunay Portfolio",
    locale: "en_US",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body className="font-sans bg-background text-foreground transition-colors duration-300">
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
