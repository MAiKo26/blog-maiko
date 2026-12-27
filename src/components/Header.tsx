import headerNavLinks from "@/constants/headerNavLinks";
import { ArrowUpRight } from "lucide-react";
import BlogSearchDialogWrapper from "./BlogSearchDialogWrapper";
import Link from "./Link";
import MobileNav from "./MobileNav";
import ThemeSwitch from "./ThemeSwitch";

const Header = () => {
  return (
    <header className="border-foreground/80 bg-background/90 sticky top-0 z-50 border-b backdrop-blur-md">
      <div className="mx-auto flex h-[46px] w-full max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-6 lg:gap-8">
          <Link
            href="/"
            className="inline-flex min-w-0 items-center gap-[9px]"
            aria-label="Mohamed Aziz Karoui — blog home"
          >
            <span
              aria-hidden="true"
              className="bg-foreground text-background grid h-[22px] w-[22px] flex-none place-items-center font-mono text-[11px] leading-none font-medium"
            >
              M
            </span>
            <span className="truncate font-mono text-xs leading-none font-medium">
              <span className="text-foreground">aziz@karoui</span>
              <span className="text-muted-foreground font-normal">:~/blog</span>
            </span>
          </Link>
          <nav
            aria-label="Primary"
            className="hidden items-center gap-5 md:flex lg:gap-6"
          >
            {headerNavLinks.map((link) => {
              const isExternal = link.href.startsWith("http");
              return (
                <Link
                  key={link.title}
                  href={link.href}
                  className="group text-foreground hover:border-primary-500 hover:text-primary-500 inline-flex items-center gap-0.5 border-b border-transparent pt-1 pb-0.5 font-mono text-[11px] font-medium tracking-[0.05em] uppercase transition-colors"
                >
                  {link.title}
                  {isExternal ? (
                    <ArrowUpRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  ) : null}
                </Link>
              );
            })}
          </nav>
        </div>
        <div className="flex flex-none items-center gap-3 sm:gap-4">
          <BlogSearchDialogWrapper />
          <ThemeSwitch />
          <MobileNav />
        </div>
      </div>
    </header>
  );
};

export default Header;
