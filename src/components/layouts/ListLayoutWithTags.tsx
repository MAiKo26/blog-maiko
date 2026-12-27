/* eslint-disable jsx-a11y/anchor-is-valid */
"use client";

import Link from "@/components/Link";
import Tag from "@/components/Tag";
import siteMetadata from "@/constants/siteMetadata";
import { Post } from "@/interfaces/posts-interface";
import { DateFilteringHelper } from "@/lib/DateFilteringHelper";
import { formatDate } from "@/lib/utils";
import { slug } from "github-slugger";
import { usePathname } from "next/navigation";

interface PaginationProps {
  totalPages: number;
  currentPage: number;
}
interface ListLayoutProps {
  posts: Post[];
  title: string;
  initialDisplayPosts?: Post[];
  pagination?: PaginationProps;
  tagData: Record<string, number>;
}

function Pagination({ totalPages, currentPage }: PaginationProps) {
  const pathname = usePathname();
  const basePath = pathname.split("/")[1];
  const prevPage = currentPage - 1 > 0;
  const nextPage = currentPage + 1 <= totalPages;

  return (
    <div className="border-border border-t pt-6 pb-8">
      <nav className="text-muted-foreground flex items-center justify-between font-mono text-xs">
        {!prevPage && (
          <button className="cursor-auto opacity-40" disabled={!prevPage}>
            ← previous
          </button>
        )}
        {prevPage && (
          <Link
            href={
              currentPage - 1 === 1
                ? `/${basePath}/`
                : `/${basePath}/page/${currentPage - 1}`
            }
            rel="prev"
            className="text-primary-500 hover:text-primary-600 transition-colors"
          >
            ← previous
          </Link>
        )}
        <span>
          {currentPage} of {totalPages}
        </span>
        {!nextPage && (
          <button className="cursor-auto opacity-40" disabled={!nextPage}>
            next →
          </button>
        )}
        {nextPage && (
          <Link
            href={`/${basePath}/page/${currentPage + 1}`}
            rel="next"
            className="text-primary-500 hover:text-primary-600 transition-colors"
          >
            next →
          </Link>
        )}
      </nav>
    </div>
  );
}

export default function ListLayoutWithTags({
  posts,
  title,
  initialDisplayPosts = [],
  pagination,
  tagData,
}: ListLayoutProps) {
  const pathname = usePathname();
  const activeTag = decodeURI(pathname.split("/tags/")[1] ?? "");

  const tagKeys = Object.keys(tagData);
  const sortedTags = tagKeys.sort((a, b) => tagData[b] - tagData[a]);

  const displayPosts =
    initialDisplayPosts.length > 0
      ? DateFilteringHelper(initialDisplayPosts)
      : DateFilteringHelper(posts);

  return (
    <div className="pt-10">
      <header className="border-border border-b pb-6">
        <p className="text-primary-500 font-mono text-[11px] tracking-[0.08em] uppercase">
          // topic
        </p>
        <h1 className="text-foreground mt-3 font-sans text-3xl leading-tight font-semibold tracking-[-0.025em] sm:text-4xl">
          {title}
        </h1>
      </header>
      <div className="flex flex-col gap-10 py-8 sm:flex-row sm:gap-12">
        <aside className="hidden w-[220px] flex-none sm:block">
          <div className="border-border bg-panel border p-5">
            <Link
              href="/"
              className="text-muted-foreground hover:text-primary-500 font-mono text-[11px] tracking-[0.08em] uppercase transition-colors"
            >
              all posts
            </Link>
            <ul className="border-border mt-4 space-y-3 border-t pt-4">
              {sortedTags.map((t) => {
                const isActive = activeTag === slug(t);
                return (
                  <li key={t}>
                    {isActive ? (
                      <h3 className="text-primary-500 font-mono text-xs lowercase">
                        #{t}{" "}
                        <span className="text-muted-foreground">
                          ({tagData[t]})
                        </span>
                      </h3>
                    ) : (
                      <Link
                        href={`/tags/${slug(t)}`}
                        className="text-foreground hover:text-primary-500 font-mono text-xs lowercase transition-colors"
                        aria-label={`View posts tagged ${t}`}
                      >
                        #{t}{" "}
                        <span className="text-muted-foreground">
                          ({tagData[t]})
                        </span>
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        </aside>
        <div className="min-w-0 flex-1">
          <ul className="divide-border divide-y">
            {displayPosts.map((post) => {
              const { date, title, summary, tags, slug: postSlug } = post;
              return (
                <li key={postSlug} className="py-8 first:pt-0">
                  <article className="grid gap-2 sm:grid-cols-[8.5rem_minmax(0,1fr)] sm:gap-6">
                    <dl>
                      <dt className="sr-only">Published on</dt>
                      <dd className="text-muted-foreground font-mono text-xs leading-6">
                        <time dateTime={date} suppressHydrationWarning>
                          {formatDate(date, siteMetadata.locale)}
                        </time>
                      </dd>
                    </dl>
                    <div className="min-w-0">
                      <h2 className="text-foreground font-sans text-2xl leading-tight font-semibold tracking-[-0.02em]">
                        <Link
                          href={`/${postSlug.split("/").slice(1).join("/")}`}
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
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
          {pagination && pagination.totalPages > 1 && (
            <Pagination
              currentPage={pagination.currentPage}
              totalPages={pagination.totalPages}
            />
          )}
        </div>
      </div>
    </div>
  );
}
