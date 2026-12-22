import type { MetadataRoute } from "next";
import { getAllBlogPosts } from "@/lib/blog";

const SITE_URL = "https://thesolution.at";

interface RouteEntry {
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
  lastModified?: string;
}

const STATIC_ROUTES: RouteEntry[] = [
  { path: "", changeFrequency: "weekly", priority: 1.0 },
  { path: "/blog", changeFrequency: "weekly", priority: 0.9 },
  { path: "/tools/solution", changeFrequency: "weekly", priority: 0.9 },
  { path: "/tools/product", changeFrequency: "weekly", priority: 0.9 },
  { path: "/tools/product/cloudshift", changeFrequency: "weekly", priority: 0.85 },
  { path: "/team", changeFrequency: "monthly", priority: 0.85 },
  { path: "/about", changeFrequency: "monthly", priority: 0.8 },
  { path: "/tools/solution/ai-agent-vm", changeFrequency: "monthly", priority: 0.8 },
  { path: "/tools/solution/openclaw-iac", changeFrequency: "monthly", priority: 0.7 },
  { path: "/tools/solution/coolify-iac", changeFrequency: "monthly", priority: 0.7 },
  { path: "/tools/solution/databricks-iac", changeFrequency: "monthly", priority: 0.7 },
  { path: "/tools/solution/personal-security", changeFrequency: "monthly", priority: 0.6 },
  { path: "/tools/solution/web-check", changeFrequency: "monthly", priority: 0.6 },
  { path: "/tools/solution/augentrainer", changeFrequency: "monthly", priority: 0.5 },
  { path: "/impressum", changeFrequency: "monthly", priority: 0.4 },
];

function localizedEntries(route: RouteEntry, fallbackDate: Date): MetadataRoute.Sitemap {
  const deUrl = route.path === "" ? `${SITE_URL}/` : `${SITE_URL}${route.path}`;
  const enUrl = route.path === "" ? `${SITE_URL}/en` : `${SITE_URL}/en${route.path}`;
  const lastModified = route.lastModified ? new Date(route.lastModified) : fallbackDate;

  const languages = {
    de: deUrl,
    en: enUrl,
    "x-default": deUrl,
  };

  return [
    {
      url: deUrl,
      lastModified,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
      alternates: { languages },
    },
    {
      url: enUrl,
      lastModified,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
      alternates: { languages },
    },
  ];
}

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllBlogPosts();
  const latestBlogDate = posts[0]?.date ? new Date(posts[0].date) : new Date();

  const staticEntries = STATIC_ROUTES.flatMap((route) =>
    localizedEntries(route, latestBlogDate)
  );

  const blogEntries = posts.flatMap((post) =>
    localizedEntries(
      {
        path: `/blog/${post.slug}`,
        changeFrequency: "monthly",
        priority: 0.8,
        lastModified: post.date,
      },
      latestBlogDate
    )
  );

  return [...staticEntries, ...blogEntries];
}
