/**
 * @jest-environment node
 */
import { getAllPosts } from "@/lib/blog";
import { GET } from "../feed.xml/route";

describe("feed.xml", () => {
    it("serves an RSS feed with one item per post", async () => {
        const res = GET();
        expect(res.headers.get("Content-Type")).toContain("application/rss+xml");
        const xml = await res.text();
        const posts = getAllPosts();
        expect(xml.match(/<item>/g)).toHaveLength(posts.length);
        expect(xml).toContain(`<link>https://heinesch.com/blog/${posts[0]!.slug}</link>`);
        expect(xml).toContain('<atom:link href="https://heinesch.com/feed.xml"');
    });
});
