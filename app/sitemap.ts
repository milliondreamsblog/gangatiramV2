import type { MetadataRoute } from "next";
import { servicePages } from "@/content/servicePages";
import { postSummaries } from "@/content/blogPosts";
import { caseStudies } from "@/content/caseStudies";

const siteUrl = "https://gangatiram.in";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries: MetadataRoute.Sitemap = [
    { url: siteUrl, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/buy`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/blogs`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${siteUrl}/case-studies`, changeFrequency: "monthly", priority: 0.6 },
  ];
  const postEntries: MetadataRoute.Sitemap = postSummaries.map((p) => ({
    url: `${siteUrl}/blogs/${p.slug}`,
    lastModified: p.isoDate,
    changeFrequency: "monthly",
    priority: 0.7,
  }));
  const studyEntries: MetadataRoute.Sitemap = caseStudies.map((c) => ({
    url: `${siteUrl}/case-studies/${c.slug}`,
    changeFrequency: "monthly",
    priority: 0.6,
  }));
  const chapterEntries: MetadataRoute.Sitemap = servicePages.map((p) => ({
    url: `${siteUrl}/services/${p.slug}`,
    changeFrequency: "monthly",
    priority: 0.6,
  }));
  return [...staticEntries, ...postEntries, ...studyEntries, ...chapterEntries];
}
