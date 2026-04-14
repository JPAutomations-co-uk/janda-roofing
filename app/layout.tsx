import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space-grotesk" });

export const metadata: Metadata = {
  title: "J&A Roofing Specialists | Roofing Services in Portsmouth & Hampshire",
  description: "Over 30 years of roofing expertise across Portsmouth, Fareham, Havant, Eastleigh and Hampshire. Pitched roofing, flat roofing, UPVC guttering, chimney repairs and more. No call-out charges. 7 days a week.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${spaceGrotesk.variable} font-sans bg-[var(--bg-primary)] text-[var(--text-primary)] antialiased`}>
        {children}
      </body>
    </html>
  );
}
