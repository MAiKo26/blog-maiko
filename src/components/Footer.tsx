import Link from "./Link";
import siteMetadata from "@/constants/siteMetadata";

const socialLinks = [
  { label: "github", href: siteMetadata.github },
  { label: "linkedin", href: siteMetadata.linkedin },
  { label: "x", href: siteMetadata.x },
  { label: "youtube", href: siteMetadata.youtube },
  { label: "email", href: `mailto:${siteMetadata.email}` },
];

export default function Footer() {
  return (
    <footer className="border-footer-rule bg-footer text-footer-foreground mt-20 border-t">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-footer-accent font-mono text-[11px] leading-none">
              // elsewhere
            </p>
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs">
              {socialLinks.map((social) => {
                const isMail = social.href.startsWith("mailto:");
                return (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target={isMail ? undefined : "_blank"}
                      rel={isMail ? undefined : "noopener noreferrer"}
                      className="text-footer-foreground hover:text-footer-accent transition-colors"
                    >
                      {social.label}
                      <span aria-hidden="true"> ↗</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
          <p className="text-footer-muted font-mono text-[11px]">
            aziz@karoui:~/blog
          </p>
        </div>
        <div className="border-footer-rule text-footer-muted flex flex-col gap-3 border-t pt-4 font-mono text-[11px] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteMetadata.author}
          </p>
          <div className="flex items-center gap-5">
            <Link
              href="/privacy-policy"
              className="hover:text-footer-accent transition-colors"
            >
              privacy policy
            </Link>
            <a
              href="https://portfolio.maiko26.tn"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-footer-accent transition-colors"
            >
              portfolio <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
