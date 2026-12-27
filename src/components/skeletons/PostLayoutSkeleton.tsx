import { MarkdownSkeleton } from "./MarkdownSkeleton";

export default function PostLayoutSkeleton() {
  return (
    <div className="animate-pulse pt-10 lg:pt-14">
      <div className="border-border border-b pb-8">
        <div className="bg-field h-3 w-40" />
        <div className="bg-field mt-5 h-10 w-2/3" />
      </div>
      <div className="grid gap-10 py-10 xl:grid-cols-[13rem_minmax(0,1fr)] xl:gap-14">
        <div>
          <div className="flex items-center gap-3">
            <div className="border-border bg-field h-12 w-12 border" />
            <div className="space-y-2">
              <div className="bg-field h-4 w-32" />
              <div className="bg-field h-3 w-20" />
            </div>
          </div>
          <div className="border-border mt-6 border-t pt-5">
            <div className="bg-field h-3 w-16" />
            <div className="mt-3 flex gap-3">
              <div className="bg-field h-4 w-12" />
              <div className="bg-field h-4 w-16" />
              <div className="bg-field h-4 w-10" />
            </div>
          </div>
        </div>
        <div>
          <MarkdownSkeleton />
        </div>
      </div>
    </div>
  );
}
