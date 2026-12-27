"use client";
import Link from "@/components/Link";
import Tag from "@/components/Tag";
import siteMetadata from "@/constants/siteMetadata";
import { FrontMatter } from "@/interfaces/posts-interface";
import { DateFilteringHelper } from "@/lib/DateFilteringHelper";
import { formatDate } from "@/lib/utils";
import { useState } from "react";

const MAX_DISPLAY = 20;

export default function Home({ posts }: { posts: FrontMatter[] }) {
  const [maxPosts, setMaxPosts] = useState(MAX_DISPLAY);
  const postsFiltered = DateFilteringHelper(posts);
  return (
    <>
      <div>
        <div className="border-border flex items-baseline justify-between border-b pt-10 pb-3 font-mono text-[11px] tracking-[0.08em] uppercase">
          <span className="text-primary-500">// latest</span>
          <span className="text-muted-foreground">
            {postsFiltered.length}{" "}
            {postsFiltered.length === 1 ? "post" : "posts"}
          </span>
        </div>
        <ul className="divide-border divide-y">
          {!postsFiltered.length && (
            <li className="text-muted-foreground py-10 font-mono text-sm">
              No posts found.
            </li>
          )}
          {postsFiltered.slice(0, maxPosts).map((post) => {
            const { slug, date, title, summary, tags } = post;
            return (
              <li key={slug} className="py-10">
                <article className="grid gap-3 xl:grid-cols-[10rem_minmax(0,1fr)] xl:gap-10">
                  <dl>
                    <dt className="sr-only">Published on</dt>
                    <dd className="text-muted-foreground font-mono text-xs leading-6">
                      <time dateTime={date}>
                        {formatDate(date, siteMetadata.locale)}
                      </time>
                    </dd>
                  </dl>
                  <div className="min-w-0">
                    <h2 className="text-foreground font-sans text-2xl leading-tight font-semibold tracking-[-0.02em]">
                      <Link
                        href={`/${slug}`}
                        className="hover:text-primary-500 transition-colors"
                      >
                        {title}
                      </Link>
                    </h2>
                    {tags?.length ? (
                      <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1">
                        {tags.map((tag) => (
                          <Tag key={tag} text={tag} />
                        ))}
                      </div>
                    ) : null}
                    <p className="text-muted-foreground mt-3 max-w-2xl text-[15px] leading-relaxed">
                      {summary}
                    </p>
                    <Link
                      href={`/${slug}`}
                      className="text-primary-500 hover:text-primary-600 mt-4 inline-flex font-mono text-xs transition-colors"
                      aria-label={`Read more: "${title}"`}
                    >
                      read more <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
        {postsFiltered.length > maxPosts && (
          <div className="border-border flex justify-end border-t py-6">
            <button
              type="button"
              onClick={() => setMaxPosts(maxPosts + 20)}
              className="border-border bg-panel text-foreground hover:border-primary-500 hover:text-primary-500 inline-flex items-center gap-2 border px-4 py-2 font-mono text-xs transition-colors"
            >
              $ load more <span aria-hidden="true">↓</span>
            </button>
          </div>
        )}
      </div>
    </>
  );
}
