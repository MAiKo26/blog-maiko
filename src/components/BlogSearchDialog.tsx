"use client";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { FrontMatter } from "@/interfaces/posts-interface";
import { useCallback, useEffect, useState } from "react";
import SearchButton from "./SearchButton";
import Link from "next/link";

interface BlogSearchDialogProps {
  allFrontMatters: FrontMatter[];
}

export default function BlogSearchDialog({
  allFrontMatters,
}: BlogSearchDialogProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredBlogs, setFilteredBlogs] = useState<FrontMatter[]>([]);

  const openSearchDialog = useCallback(() => {
    setIsOpen(true);
  }, []);

  // Keyboard shortcut handler
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key === "k") {
        event.preventDefault();
        openSearchDialog();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [openSearchDialog]);

  // Search filtering
  useEffect(() => {
    const lowercasedQuery = searchQuery.toLowerCase();
    const filtered = allFrontMatters.filter(
      (blog) =>
        blog.title.toLowerCase().includes(lowercasedQuery) ||
        blog.summary.toLowerCase().includes(lowercasedQuery),
    );
    setFilteredBlogs(filtered);
  }, [searchQuery, allFrontMatters]);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <SearchButton onClick={openSearchDialog} />
      </DialogTrigger>
      <DialogContent className="border-border bg-panel gap-0 p-0 sm:max-w-2xl">
        <DialogHeader className="border-border border-b px-5 py-4">
          <DialogTitle className="text-primary-500 font-mono text-[11px] font-medium tracking-[0.08em] uppercase">
            // search
          </DialogTitle>
          <DialogDescription className="text-muted-foreground font-mono text-[11px]">
            type to filter posts · esc to close
          </DialogDescription>
        </DialogHeader>
        <div className="border-border border-b px-5 py-4">
          <label htmlFor="search" className="sr-only">
            Search posts
          </label>
          <div className="relative">
            <span
              aria-hidden="true"
              className="text-primary-500 pointer-events-none absolute top-1/2 left-0 -translate-y-1/2 font-mono text-xs"
            >
              $
            </span>
            <Input
              id="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="text-foreground placeholder:text-muted-foreground h-9 border-0 bg-transparent pr-0 pl-4 font-mono text-sm focus-visible:border-0 focus-visible:ring-0"
              placeholder="grep posts..."
              autoFocus
            />
          </div>
        </div>
        <div className="max-h-[320px] overflow-y-auto p-2">
          {filteredBlogs.length > 0 ? (
            <ul className="flex flex-col">
              {filteredBlogs.map((blog) => (
                <li
                  key={blog.slug}
                  className="border-border border-b last:border-b-0"
                >
                  <Link
                    href={`/${blog.slug}`}
                    onClick={() => setIsOpen(false)}
                    className="hover:bg-field block px-3 py-3 transition-colors"
                  >
                    <h3 className="text-foreground font-sans text-sm font-medium">
                      {blog.title}
                    </h3>
                    <p className="text-muted-foreground mt-1 truncate font-mono text-[11px]">
                      {blog.summary}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-muted-foreground px-3 py-6 text-center font-mono text-xs">
              no matching posts found.
            </p>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
