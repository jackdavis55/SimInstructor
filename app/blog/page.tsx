import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { article, articleImage, articleImageCredit, articlePath, category, readingTime } from "@/lib/article";
import { isPublishable, siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Insights | Human Factor",
  ...(siteUrl && { alternates: { canonical: "/blog" } }),
  robots: { index: isPublishable },
};

export default function BlogIndex() {
  return (
    <main id="main" tabIndex={-1} className="shell blog-index">
      <h1>Insights</h1>
      <Link href={articlePath} className="index-card">
        <div className="index-photo">
          <Image src={articleImage.url} alt="" fill sizes="(max-width: 700px) 100vw, 420px" />
        </div>
        <div className="index-copy">
          <p className="eyebrow">{category}</p>
          <h2>{article.title}</h2>
          <p>{article.standfirst}</p>
          <span className="index-reading">{readingTime} min read <ArrowUpRight aria-hidden="true" size={18} /></span>
        </div>
      </Link>
      <p className="mt-2 text-xs text-[var(--muted-foreground)]">
        KINS APR1400 simulator photo by the <a className="underline" href={articleImageCredit.source}>{articleImageCredit.author}</a>
        {" · "}<a className="underline" href={articleImageCredit.licenseUrl}>{articleImageCredit.license}</a>
        {" · Cropped to fit."}
      </p>
    </main>
  );
}
