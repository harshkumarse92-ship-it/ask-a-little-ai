import type { Metadata } from "next";
import { Andika } from "next/font/google";
import "./globals.css";

// Made for new readers: its capital I has bars, so "AI" never reads as "Al".
const andika = Andika({
  variable: "--font-andika",
  weight: ["400", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ask a Little AI",
  description: "Small games that explain big AI ideas. No code, no jargon.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${andika.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
