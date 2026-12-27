"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import { formatDate } from "@/lib/utils";
import Link from "@/components/Link";
import Tag from "@/components/Tag";
import siteMetadata from "@/constants/siteMetadata";
import { DateFilteringHelper } from "@/lib/DateFilteringHelper";
import { Post } from "@/interfaces/posts-interface";

interface PaginationProps {
  totalPages: number;
  currentPage: number;
}
interface ListLayoutProps {
  posts: Post[];
  title: string;
  initialDisplayPosts?: Post[];
  pagination?: PaginationProps;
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

export default function ListLayout({
  posts,
  title,
  initialDisplayPosts = [],
  pagination,
}: ListLayoutProps) {
  const [searchValue, setSearchValue] = useState("");
  const filteredBlogPosts = DateFilteringHelper(posts).filter((post) => {
    const searchContent = post.title + post.summary + post.tags?.join(" ");
    return searchContent.toLowerCase().includes(searchValue.toLowerCase());
  });

  // If initialDisplayPosts exist, display it if no searchValue is specified
  const displayPosts =
    initialDisplayPosts.length > 0 && !searchValue
      ? DateFilteringHelper(initialDisplayPosts)
      : DateFilteringHelper(filteredBlogPosts);

  return (
    <>
      <div className="pt-10">
        <header className="border-border border-b pb-6">
          <p className="text-primary-500 font-mono text-[11px] tracking-[0.08em] uppercase">
            // archive
          </p>
          <h1 className="text-foreground mt-3 font-sans text-3xl leading-tight font-semibold tracking-[-0.025em] sm:text-4xl md:text-5xl">
            {title}
          </h1>
          <div className="relative mt-6 max-w-lg">
            <label>
              <span className="sr-only">Search articles</span>
              <span
                aria-hidden="true"
                className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 font-mono text-xs"
              >
                $
              </span>
              <input
                aria-label="Search articles"
                type="text"
                onChange={(e) => setSearchValue(e.target.value)}
                placeholder="filter articles..."
                className="border-border bg-field/60 text-foreground placeholder:text-muted-foreground focus:border-primary-500 block w-full border py-2 pr-4 pl-8 font-mono text-xs focus:ring-0"
              />
            </label>
          </div>
        </header>
        <ul className="divide-border divide-y">
          {!filteredBlogPosts.length && (
            <li className="text-muted-foreground py-8 font-mono text-sm">
              No posts found.
            </li>
          )}
          {displayPosts.map((post) => {
            const { date, title, summary, tags, slug } = post;
            return (
              <li key={slug} className="py-8">
                <article className="grid gap-2 sm:grid-cols-[8.5rem_minmax(0,1fr)] sm:gap-6">
                  <dl>
                    <dt className="sr-only">Published on</dt>
                    <dd className="text-muted-foreground font-mono text-xs leading-6">
                      <time dateTime={date}>
                        {formatDate(date, siteMetadata.locale)}
                      </time>
                    </dd>
                  </dl>
                  <div className="min-w-0">
                    <h3 className="text-foreground font-sans text-2xl leading-tight font-semibold tracking-[-0.02em]">
                      <Link
                        href={`/${slug}`}
                        className="hover:text-primary-500 transition-colors"
                      >
                        {title}
                      </Link>
                    </h3>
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
        {pagination && pagination.totalPages > 1 && !searchValue && (
          <Pagination
            currentPage={pagination.currentPage}
            totalPages={pagination.totalPages}
          />
        )}
      </div>
    </>
  );
}
