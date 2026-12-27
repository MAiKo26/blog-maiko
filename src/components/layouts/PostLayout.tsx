import Image from "@/components/Image";
import Link from "@/components/Link";
import PageTitle from "@/components/PageTitle";
import ScrollTopAndComment from "@/components/ScrollTopAndComment";
import Tag from "@/components/Tag";
import siteMetadata from "@/constants/siteMetadata";
import { FrontMatter } from "@/interfaces/posts-interface";
import { author } from "@/lib/author";
import { ReactNode, Suspense } from "react";
import SeriesCardWrapper from "../SeriesCardWrapper";
import { PostSeriesBoxSkeleton } from "../skeletons/PostSeriesBoxSkeleton";

const editUrl = (path: string) =>
  `${siteMetadata.siteRepoContent}/blob/main/posts/${path}.mdx`;
const discussUrl = (path: string) =>
  `https://x.com/intent/tweet?url=${encodeURIComponent(`${siteMetadata.siteUrl}/${path}`)}`;

interface LayoutProps {
  FrontMatter: FrontMatter;
  children: ReactNode;
}

export default async function PostLayout({
  FrontMatter,
  children,
}: LayoutProps) {
  return (
    <div>
      <ScrollTopAndComment />
      <article className="pt-10 lg:pt-14">
        <header className="border-border border-b pb-8">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-[11px] tracking-[0.08em] uppercase">
            <span className="text-primary-500">// post</span>
            <span className="text-muted-foreground" aria-hidden="true">
              ·
            </span>
            <time dateTime={FrontMatter.date} className="text-muted-foreground">
              {new Date(FrontMatter.date).toLocaleDateString(
                siteMetadata.locale,
                {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                },
              )}
            </time>
          </div>
          <div className="mt-4">
            <PageTitle>{FrontMatter.title}</PageTitle>
          </div>
        </header>
        <div className="grid gap-10 py-10 xl:grid-cols-[13rem_minmax(0,1fr)] xl:gap-14">
          <aside aria-label="About the author">
            <div className="flex items-center gap-3 xl:flex-col xl:items-start xl:gap-4">
              {author.avatar && (
                <span className="border-foreground bg-panel block h-12 w-12 flex-none border p-[3px]">
                  <Image
                    src={author.avatar}
                    width={38}
                    height={38}
                    alt=""
                    className="h-full w-full object-cover grayscale transition-[filter] duration-200 hover:grayscale-0"
                  />
                </span>
              )}
              <dl className="text-sm leading-5">
                <dt className="sr-only">Name</dt>
                <dd className="text-foreground font-medium">{author.name}</dd>
                <dt className="sr-only">Role</dt>
                <dd className="text-muted-foreground mt-1 font-mono text-[10.5px] tracking-[0.08em] uppercase">
                  {author.occupation}
                </dd>
                {author.twitter && (
                  <>
                    <dt className="sr-only">Twitter</dt>
                    <dd className="mt-1.5 font-mono text-[11px]">
                      <Link
                        href={author.twitter}
                        className="text-primary-500 hover:text-primary-600 transition-colors"
                      >
                        {author.twitter
                          .replace("https://twitter.com/", "@")
                          .replace("https://x.com/", "@")}
                      </Link>
                    </dd>
                  </>
                )}
              </dl>
            </div>
            {FrontMatter.tags && (
              <div className="border-border mt-6 border-t pt-5">
                <h2 className="text-muted-foreground font-mono text-[10.5px] tracking-[0.08em] uppercase">
                  // tags
                </h2>
                <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1.5">
                  {FrontMatter.tags.map((tag) => (
                    <Tag key={tag} text={tag} />
                  ))}
                </div>
              </div>
            )}
            <div className="border-border mt-6 border-t pt-5">
              <Link
                href="/"
                className="text-primary-500 hover:text-primary-600 inline-flex font-mono text-xs transition-colors"
              >
                <span aria-hidden="true">←</span> back to index
              </Link>
            </div>
          </aside>
          <div className="min-w-0">
            {FrontMatter.series && FrontMatter.series.title && (
              <div className="not-prose mb-8">
                <Suspense
                  fallback={
                    <PostSeriesBoxSkeleton currentSerie={FrontMatter.series} />
                  }
                >
                  <SeriesCardWrapper currentSerie={FrontMatter.series} />
                </Suspense>
              </div>
            )}
            {children}
            <div className="border-border text-muted-foreground mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 border-t pt-5 font-mono text-xs">
              <Link
                href={discussUrl(FrontMatter.slug)}
                rel="nofollow noopener noreferrer"
                className="text-primary-500 hover:text-primary-600 transition-colors"
              >
                discuss on X <span aria-hidden="true">↗</span>
              </Link>
              <span aria-hidden="true">·</span>
              <Link
                href={editUrl(FrontMatter.slug)}
                className="text-primary-500 hover:text-primary-600 transition-colors"
              >
                view on GitHub <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
