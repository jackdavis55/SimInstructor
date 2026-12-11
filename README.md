# Human Factor Insights

The article lives at `/blog/what-makes-an-effective-simulator-instructor` and is the landing page for the standalone preview. `/blog` lists the article in Insights. Its full copy is stored in `content/simulator-instructor.json`. The project uses the Next.js App Router, Tailwind CSS and local shadcn/ui component patterns.

Run `npm ci`, then `npm run dev` for local development. Run `npm run lint`, `npm run typecheck` and `npm run build` to verify the project.

## Vercel setup

Import the project with the Next.js preset and a supported Node.js version (22 or later). Enter verified values at build time using the keys in `.env.example`.

| Variable | Value |
| --- | --- |
| `SITE_URL` | The canonical HTTPS origin. |
| `CONTACT_URL` | The confirmed contact route or an absolute HTTPS URL. |
| `SIMULATOR_TRAINING_URL` | The confirmed service route or absolute HTTPS URL, if available. |
| `ARTICLE_PUBLISHED_ON` | The actual publication date in YYYY-MM-DD format. |
| `ARTICLE_AUTHOR` | The approved author byline. |

The article and index carry a noindex directive and the sitemap stays empty until the canonical origin, contact URL, publication date and attribution are configured. The approved closing line is visible in previews. CTA links appear when their destinations are configured. Root-relative destinations resolve on the configured site.

## Editorial review

Confirm the proposed programme activity descriptions, author credit and actual publication date with Human Factor before publishing. Confirm the canonical domain and contact route, then check the button destination on the deployed preview. Approve the standalone visual treatment before connecting this project to the main site.

- [IAEA-TECDOC-1411, *Use of Control Room Simulators for Training of Nuclear Power Plant Personnel* (2004)](https://www-pub.iaea.org/MTCD/publications/PDF/te_1411_web.pdf)
- [IAEA-TECDOC-1392/Rev. 1, *Development of Instructors for Nuclear Power Plant Personnel Training* (2018)](https://www-pub.iaea.org/MTCD/Publications/PDF/TE-1392web.pdf)
- [IAEA SSG-75, *Recruitment, Qualification and Training of Personnel for Nuclear Power Plants* (2022)](https://www-pub.iaea.org/MTCD/Publications/PDF/PUB2029_web.pdf)
- [Rudolph et al., *There's no such thing as “nonjudgmental” debriefing: a theory and method for debriefing with good judgment* (2006)](https://pubmed.ncbi.nlm.nih.gov/19088574/)
- [Endsley, *Toward a Theory of Situation Awareness in Dynamic Systems* (1995)](https://journals.sagepub.com/doi/10.1518/001872095779049543)

The article, blog listing and sharing metadata use the U.S. Nuclear Regulatory Commission’s [photograph of a briefing at the KINS APR1400 simulator in Daejeon, South Korea](https://commons.wikimedia.org/wiki/File:KINS_APR1400_Simulator_(28186372031).jpg), licensed under [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/). The photograph is encoded as WebP and cropped to fit the page layouts.
