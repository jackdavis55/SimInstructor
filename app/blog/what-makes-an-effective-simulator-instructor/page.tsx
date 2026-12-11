import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CalendarDays, ChevronRight, Clock3, UserRound } from "lucide-react";
import { ArticleBlocks } from "@/components/blog/article-blocks";
import { ArticleCta } from "@/components/blog/article-cta";
import { ArticleToc } from "@/components/blog/article-toc";
import { InstructorProgramme } from "@/components/blog/instructor-programme";
import { article, articleImage, articleImageCredit, articlePath, category, description, keywords, readingTime, seoTitle, wordCount } from "@/lib/article";
import { articleAuthor, isPublishable, publishedOn, siteName, siteUrl } from "@/lib/site";

const canonical = siteUrl ? new URL(articlePath, siteUrl).href : undefined;

export const metadata: Metadata = {
  title: seoTitle,
  description,
  keywords,
  ...(articleAuthor && { authors: [{ name: articleAuthor }] }),
  ...(canonical && { alternates: { canonical } }),
  robots: { index: isPublishable },
  openGraph: {
    type: "article",
    title: seoTitle,
    description,
    siteName,
    locale: "en_GB",
    section: category,
    ...(canonical && { url: canonical }),
    ...(publishedOn && { publishedTime: publishedOn }),
    ...(siteUrl && { images: [articleImage] }),
  },
  twitter: {
    card: siteUrl ? "summary_large_image" : "summary",
    title: seoTitle,
    description,
    ...(siteUrl && { images: [{ url: articleImage.url, alt: articleImage.alt }] }),
  },
};

const blogPosting = {
  "@context": "https://schema.org",
  "@type": "BlogPosting",
  headline: article.title,
  description,
  articleSection: category,
  inLanguage: "en-GB",
  wordCount,
  keywords,
  ...(articleAuthor && {
    author: { "@type": articleAuthor === siteName ? "Organization" : "Person", name: articleAuthor },
  }),
  publisher: { "@type": "Organization", name: siteName, ...(siteUrl && { url: siteUrl }) },
  ...(publishedOn && { datePublished: publishedOn }),
  ...(canonical && { url: canonical, mainEntityOfPage: { "@type": "WebPage", "@id": canonical } }),
  ...(siteUrl && { image: new URL(articleImage.url, siteUrl).href }),
};

const displayDate = publishedOn && new Intl.DateTimeFormat("en-GB", {
  dateStyle: "long",
  timeZone: "UTC",
}).format(new Date(publishedOn));

export default function SimulatorInstructorArticle() {
  return (
    <main id="main" tabIndex={-1}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogPosting).replace(/</g, "\\u003c") }}
      />
      <article aria-labelledby="article-title">
        <div className="hero">
          <div className="shell hero-inner">
            <div className="hero-copy">
              <nav className="breadcrumb" aria-label="Breadcrumb">
                <Link href="/blog">Insights</Link>
                <ChevronRight size={14} aria-hidden="true" />
                <span aria-current="page">Article</span>
              </nav>
              <p className="eyebrow">{category}</p>
              <h1 id="article-title">{article.title}</h1>
              <p className="standfirst">{article.standfirst}</p>
              <div className="byline">
                <span className="byline-author"><UserRound size={16} aria-hidden="true" /> {articleAuthor ?? siteName}</span>
                <span><Clock3 size={16} aria-hidden="true" /> {readingTime} min read</span>
                {publishedOn && <time dateTime={publishedOn}><CalendarDays size={16} aria-hidden="true" /> {displayDate}</time>}
              </div>
            </div>
            <figure className="hero-figure">
              <div className="hero-photo">
                <Image src={articleImage.url} alt={articleImage.alt} fill preload sizes="(max-width: 780px) 100vw, (max-width: 1280px) 48vw, 590px" />
              </div>
              <figcaption>
                Briefing at the KINS APR1400 simulator in Daejeon, South Korea.
                {" Photo: "}<a href={articleImageCredit.source}>{articleImageCredit.author}</a>
                {" · "}<a href={articleImageCredit.licenseUrl}>{articleImageCredit.license}</a>
                {" · Cropped to fit."}
              </figcaption>
            </figure>
          </div>
        </div>
        <div className="shell article-grid">
          <ArticleToc sections={article.sections} />
          <div className="article-content">
            <div className="article-intro"><ArticleBlocks blocks={article.intro} /></div>
            {article.sections.map(({ id, title, blocks, modes, summary, closing }) => (
              <section key={id} aria-labelledby={id}>
                <h2 id={id} tabIndex={-1}>{title}</h2>
                <ArticleBlocks blocks={blocks} />
                {modes && <InstructorProgramme modes={modes} />}
                {summary && <p>{summary}</p>}
                {closing && <ArticleCta closing={closing} />}
              </section>
            ))}
          </div>
        </div>
      </article>
    </main>
  );
}
