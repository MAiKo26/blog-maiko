import { Search } from "lucide-react";

const SearchButton = ({ onClick }: { onClick: () => void }) => {
  return (
    <button
      onClick={onClick}
      aria-label="Search"
      className="border-border bg-field/60 text-muted-foreground hover:border-primary-500 hover:text-foreground focus-visible:ring-ring relative inline-flex h-8 w-8 items-center justify-center gap-2 border font-mono text-xs transition-colors focus-visible:ring-1 focus-visible:outline-none sm:w-64 sm:justify-start sm:px-3 sm:pr-12 lg:w-72"
    >
      <Search className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span className="hidden truncate sm:inline">search articles...</span>
      <span className="sr-only sm:hidden">Search articles</span>
      <kbd className="border-border bg-panel text-muted-foreground pointer-events-none absolute top-1/2 right-2 hidden h-5 -translate-y-1/2 items-center gap-1 border px-1.5 font-mono text-[10px] font-medium select-none sm:inline-flex">
        <span className="text-xs">⌘</span>K
      </kbd>
    </button>
  );
};

export default SearchButton;
