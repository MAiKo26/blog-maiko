"use client";
import { FrontMatter, Series } from "@/interfaces/posts-interface";
import Link from "next/link";

export type PostSeriesProps = {
  currentSerie: Series;
  allFrontMatters: FrontMatter[];
};

export function PostSeriesBox({
  currentSerie,
  allFrontMatters,
}: PostSeriesProps) {
  const currentPosts = allFrontMatters.filter(
    (post) => post.series && post.series.title === currentSerie.title,
  );

  return (
    <Card className="mb-4">
      <CardHeader>
        <CardTitle>Series: {currentSerie.title}</CardTitle>
      </CardHeader>
      <CardContent className="text-muted-foreground font-mono text-xs">
        Episode: ({currentSerie.order}/{currentPosts.length})
        <ul>
          {currentPosts
            .sort((a, b) => a.series.order - b.series.order)
            .map((p) => (
              <li
                key={p.slug}
                className={`relative my-3 list-none pl-7 text-sm before:absolute before:top-[9px] before:left-1 before:h-1.5 before:w-1.5 before:rounded-full ${
                  currentSerie.order === p.series?.order
                    ? "text-foreground before:bg-primary-500 before:ring-primary-500/20 font-medium before:ring-[3px]"
                    : "before:bg-border hover:before:bg-primary-500"
                }`}
              >
                {currentSerie.order === p.series?.order ? (
                  <span>{p.title}</span>
                ) : (
                  <Link
                    className="hover:text-primary-500 transition-colors duration-200 ease-in-out"
                    href={`/${p.slug}`}
                  >
                    {p.title}
                  </Link>
                )}
              </li>
            ))}
        </ul>
      </CardContent>
    </Card>
  );
}

import * as React from "react";

export const Card = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={`bg-card text-card-foreground border-border border lg:w-auto ${className}`}
    {...props}
  />
));
Card.displayName = "Card";

export const CardHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={`flex flex-col space-y-1.5 p-6 ${className}`}
    {...props}
  />
));
CardHeader.displayName = "CardHeader";

export const CardTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <div
    ref={ref}
    className={`text-muted-foreground font-mono text-[11px] leading-none font-medium tracking-[0.08em] uppercase ${className}`}
    {...props}
  />
));
CardTitle.displayName = "CardTitle";

export const CardContent = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={`p-6 pt-0 ${className}`} {...props} />
));
CardContent.displayName = "CardContent";
