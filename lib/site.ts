function httpsUrl(value?: string) {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    if (url.protocol === "https:" && !url.username && !url.password) return url;
  } catch {
    return undefined;
  }
}

const origin = httpsUrl(process.env.SITE_URL);
export const siteUrl = origin?.origin;

function pageUrl(value?: string) {
  if (!value) return undefined;
  if (siteUrl && value.startsWith("/") && !value.startsWith("//")) {
    try {
      const url = new URL(value, siteUrl);
      return url.origin === siteUrl ? url.href : undefined;
    } catch {
      return undefined;
    }
  }
  return httpsUrl(value)?.href;
}

function dateOnly(value?: string) {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return undefined;
  const date = new Date(value);
  if (Number.isFinite(date.valueOf()) && date.toISOString().slice(0, 10) === value) return value;
}

export const siteName = "Human Factor";
export const contactUrl = pageUrl(process.env.CONTACT_URL);
export const serviceUrl = pageUrl(process.env.SIMULATOR_TRAINING_URL);
export const publishedOn = dateOnly(process.env.ARTICLE_PUBLISHED_ON);
export const articleAuthor = process.env.ARTICLE_AUTHOR?.trim() || undefined;
export const isPublishable = Boolean(siteUrl && contactUrl && publishedOn && articleAuthor);
