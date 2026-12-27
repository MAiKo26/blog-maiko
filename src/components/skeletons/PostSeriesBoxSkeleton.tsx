"use client";
import { Series } from "@/interfaces/posts-interface";

export type PostSeriesSkeletonProps = {
  currentSerie: Series;
  itemCount?: number;
};

import { Card, CardContent, CardHeader, CardTitle } from "../SeriesCard";

export function PostSeriesBoxSkeleton({
  currentSerie,
  itemCount = 4,
}: PostSeriesSkeletonProps) {
  return (
    <Card className="mb-4">
      <CardHeader>
        <CardTitle>
          <div className="h-4">Series: {currentSerie.title}</div>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="bg-field mb-4 h-4 w-1/3 animate-pulse" />
        <ul>
          {[...Array(itemCount)].map((_, index) => (
            <li
              key={index}
              className="relative my-3 flex list-none items-center pl-7"
            >
              <div className="bg-field absolute top-[9px] left-1 h-1.5 w-1.5 animate-pulse rounded-full" />
              <div className="bg-field h-4 w-full animate-pulse" />
            </li>
          ))}
        </ul>
      </CardContent>
    </Card>
  );
}
