import { ALL_NEWS, ALL_PAGES } from "@/lib/queries";
import { wpFetch } from "@/lib/wpFetch";

const baseUrl = (process.env.SITE_URL || "http://localhost:3000").replace(/\/$/, "");

export default async function sitemap() {
  const entries = [
    { url: `${baseUrl}/`, lastModified: new Date(), changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/hr`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/en`, changeFrequency: "weekly", priority: 0.9 },
  ];

  try {
    const [pagesData, hrNews, enNews] = await Promise.all([
      wpFetch(ALL_PAGES, { first: 200, lang: "HR" }),
      wpFetch(ALL_NEWS, { first: 100, lang: "HR", order: "DESC" }),
      wpFetch(ALL_NEWS, { first: 100, lang: "EN", order: "DESC" }),
    ]);

    for (const page of pagesData?.pages?.nodes || []) {
      if (page?.uri) entries.push({ url: `${baseUrl}${page.uri}`, changeFrequency: "monthly", priority: 0.7 });
    }

    for (const post of hrNews?.posts?.nodes || []) {
      if (post?.slug) entries.push({ url: `${baseUrl}/hr/novosti/${post.slug}/`, lastModified: post.date ? new Date(post.date) : undefined, changeFrequency: "weekly", priority: 0.6 });
    }

    for (const post of enNews?.posts?.nodes || []) {
      if (post?.slug) entries.push({ url: `${baseUrl}/en/news/${post.slug}/`, lastModified: post.date ? new Date(post.date) : undefined, changeFrequency: "weekly", priority: 0.6 });
    }
  } catch {
    // Keep static locale entries available when WordPress is temporarily unavailable.
  }

  return entries;
}
