import copy from "@/content/simulator-instructor.json";

export const article = copy;
export const articlePath = "/blog/what-makes-an-effective-simulator-instructor";
export const articleImage = {
  url: "/apr1400-simulator.webp",
  width: 1424,
  height: 1070,
  alt: "A simulator specialist briefs a visiting group beside the consoles at the KINS APR1400 simulator.",
};
export const articleImageCredit = {
  source: "https://commons.wikimedia.org/wiki/File:KINS_APR1400_Simulator_(28186372031).jpg",
  author: "U.S. Nuclear Regulatory Commission",
  license: "CC BY 2.0",
  licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
};
export const category = "Simulator Training / Human Performance";
export const seoTitle = "Effective Nuclear Simulator Instructor Training | Human Factor";
export const description = "Explore the skills that make an effective nuclear simulator instructor and Human Factor’s blended training, simulator observation and coaching programme.";
export const keywords = [
  "nuclear simulator instructor training",
  "simulator trainer development",
  "control room simulator training",
  "simulator coaching",
  "human performance",
  "crew resource management",
];

const articleText = [
  article.title,
  article.standfirst,
  ...article.intro,
  ...article.sections.flatMap(({ title, blocks, modes, summary, closing }) => [
    title,
    ...blocks,
    ...(modes ?? []).flatMap((mode) => [mode.title, ...mode.blocks]),
    summary ?? "",
    closing ?? "",
  ]),
].join(" ");

export const wordCount = articleText.match(/[\p{L}\p{N}]+(?:['’–-][\p{L}\p{N}]+)*/gu)?.length ?? 0;
export const readingTime = Math.ceil(wordCount / 220);
