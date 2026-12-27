import Link from "@/components/Link";

export default function NotFound() {
  return (
    <div className="flex min-h-[52vh] flex-col items-start justify-center py-16">
      <p className="text-primary-500 font-mono text-[11px] tracking-[0.08em] uppercase">
        // error 404
      </p>
      <h1 className="text-foreground mt-4 font-mono text-6xl font-medium tracking-tight sm:text-8xl">
        404
      </h1>
      <p className="text-muted-foreground mt-6 max-w-md text-lg leading-relaxed">
        That page doesn&apos;t exist. You can find plenty of other things back
        on the index.
      </p>
      <Link
        href="/"
        className="border-foreground text-foreground hover:border-primary-500 hover:text-primary-500 mt-8 inline-flex items-center gap-2 border px-4 py-2 font-mono text-xs transition-colors"
      >
        <span aria-hidden="true">←</span> back to index
      </Link>
    </div>
  );
}
