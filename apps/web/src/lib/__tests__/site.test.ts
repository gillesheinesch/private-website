import { breadcrumbSchema, graph, personSchema, websiteSchema } from "../site";

describe("site structured data", () => {
    it("describes the person without naming an aircraft type", () => {
        expect(personSchema.name).toBe("Gilles Heinesch");
        expect(personSchema.jobTitle).toBe("Airline pilot");
        expect(JSON.stringify(personSchema)).not.toMatch(/737|Boeing/);
    });

    it("links the website to the person", () => {
        expect(websiteSchema.publisher["@id"]).toBe(personSchema["@id"]);
    });

    it("builds breadcrumbs with absolute URLs in order", () => {
        const crumbs = breadcrumbSchema([
            ["Home", "/"],
            ["Blog", "/blog"],
        ]);
        expect(crumbs.itemListElement.map((i) => [i.position, i.item])).toEqual([
            [1, "https://heinesch.com/"],
            [2, "https://heinesch.com/blog"],
        ]);
    });

    it("wraps nodes in a schema.org graph", () => {
        expect(graph(personSchema)).toEqual({ "@context": "https://schema.org", "@graph": [personSchema] });
    });
});
