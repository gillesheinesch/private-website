import { SITE_URL } from "@/lib/site";
import type { MetadataRoute } from "next";

/** Base URL for sitemap reference */
const BASE_URL = SITE_URL;

/**
 * Generate robots.txt — allow all crawlers, reference sitemap
 * @see https://nextjs.org/docs/app/api-reference/file-conventions/metadata/robots
 */
export default function robots(): MetadataRoute.Robots {
    return {
        rules: { userAgent: "*", allow: "/" },
        sitemap: `${BASE_URL}/sitemap.xml`,
        host: BASE_URL,
    };
}
