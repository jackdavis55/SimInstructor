import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { contactUrl, siteName, siteUrl } from "@/lib/site";
import "@fontsource/poppins/latin-400.css";
import "@fontsource/poppins/latin-500.css";
import "@fontsource/poppins/latin-600.css";
import "@fontsource/poppins/latin-700.css";
import "./globals.css";

export const metadata: Metadata = {
  ...(siteUrl && { metadataBase: new URL(siteUrl) }),
  title: siteName,
};

function Wordmark() {
  return (
    <Link className="wordmark" href="/blog" aria-label="Human Factor insights">
      <span className="wordmark-icon" aria-hidden="true"><i /><i /><i /></span>
      Human Factor<span className="wordmark-dot" aria-hidden="true">.</span>
    </Link>
  );
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB">
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <header className="site-header">
          <div className="shell site-bar">
            <Wordmark />
            <nav className="site-nav" aria-label="Main navigation">
              <Link href="/blog">Insights</Link>
              {contactUrl && <a href={contactUrl}>Contact <ArrowUpRight size={15} aria-hidden="true" /></a>}
            </nav>
          </div>
        </header>
        {children}
        <footer className="site-footer">
          <div className="shell site-bar">
            <Wordmark />
            <nav className="site-nav" aria-label="Footer navigation">
              <Link href="/blog">Insights</Link>
              {contactUrl && <a href={contactUrl}>Contact <ArrowUpRight size={15} aria-hidden="true" /></a>}
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
