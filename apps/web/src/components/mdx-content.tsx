import type { Components } from "react-markdown";
import ReactMarkdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import rehypeSlug from "rehype-slug";
import remarkGfm from "remark-gfm";

/** Custom markdown components for publication-style blog rendering */
const blogComponents: Components = {
    a: ({ href, children }) => (
        <a
            href={href}
            className="text-link"
            target={href?.startsWith("http") ? "_blank" : undefined}
            rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
        >
            {children}
        </a>
    ),
    h2: ({ node: _node, children, ...props }) => (
        <h2
            {...props}
            className="display mt-14 mb-4 text-3xl sm:text-4xl"
        >
            {children}
        </h2>
    ),
    h3: ({ node: _node, children, ...props }) => (
        <h3 {...props} className="mt-10 mb-3 text-xl font-semibold sm:text-2xl">
            {children}
        </h3>
    ),
    blockquote: ({ node: _node, children, ...props }) => (
        <blockquote
            {...props}
            className="my-8 border-l-[3px] border-route py-1 pl-5 text-xl italic leading-relaxed text-ink"
        >
            {children}
        </blockquote>
    ),
    ul: ({ node: _node, children, ...props }) => (
        <ul {...props} className="my-4 space-y-2 pl-6 [&>li]:marker:text-chart">
            {children}
        </ul>
    ),
    ol: ({ node: _node, children, ...props }) => (
        <ol
            {...props}
            className="my-4 list-decimal space-y-2 pl-6 [&>li]:marker:font-semibold [&>li]:marker:text-chart"
        >
            {children}
        </ol>
    ),
    hr: () => <hr className="my-10 border-0 border-t border-ink" aria-hidden />,
    strong: ({ node: _node, children, ...props }) => (
        <strong {...props} className="font-semibold text-ink">
            {children}
        </strong>
    ),
    img: ({ src, alt, ...props }) => (
        <span className="block my-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
                src={src}
                alt={alt ?? ""}
                loading="lazy"
                decoding="async"
                className="w-full border border-ink"
                {...props}
            />
            {alt && <span className="mt-2 block text-sm text-ink-soft">{alt}</span>}
        </span>
    ),
};

/** Renders markdown with GFM, syntax highlighting, heading anchors, custom blog styling */
export function MDXContent({ content }: { content: string }) {
    return (
        <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            rehypePlugins={[rehypeHighlight, rehypeSlug]}
            components={blogComponents}
        >
            {content}
        </ReactMarkdown>
    );
}
