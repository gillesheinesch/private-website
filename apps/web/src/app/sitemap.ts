import { projects } from "@/data/projects";
import { getAllPosts } from "@/lib/blog";
import { SITE_URL } from "@/lib/site";
import type { MetadataRoute } from "next";

/** Base URL for sitemap — use env or fallback to production */
const BASE_URL = SITE_URL;

/**
 * Generate sitemap.xml for SEO — static pages, project pages and blog posts
 * @see https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap
 */
export default function sitemap(): MetadataRoute.Sitemap {
    const posts = getAllPosts();
    const blogUrls: MetadataRoute.Sitemap = posts.map((post) => ({
        url: `${BASE_URL}/blog/${post.slug}`,
        lastModified: new Date(post.date),
        changeFrequency: "monthly" as const,
        priority: 0.7,
    }));

    // Home and the blog index change when a post is published, so they carry the newest post's date
    const latestPost = posts[0] ? new Date(posts[0].date) : new Date();

    const staticUrls: MetadataRoute.Sitemap = [
        { url: BASE_URL, lastModified: latestPost, changeFrequency: "monthly", priority: 1 },
        { url: `${BASE_URL}/about`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
        { url: `${BASE_URL}/projects`, lastModified: new Date(), changeFrequency: "monthly", priority: 0.8 },
        { url: `${BASE_URL}/blog`, lastModified: latestPost, changeFrequency: "weekly", priority: 0.9 },
    ];

    const projectUrls: MetadataRoute.Sitemap = projects.map((project) => ({
        url: `${BASE_URL}/projects/${project.slug}`,
        lastModified: new Date(),
        changeFrequency: "monthly" as const,
        priority: 0.7,
    }));

    return [...staticUrls, ...projectUrls, ...blogUrls];
}
