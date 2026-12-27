import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { ThemeProviders } from "@/components/theme-providers";
import siteMetadata from "@/constants/siteMetadata";
import "@/styles/globals.css";
import { GoogleAnalytics, GoogleTagManager } from "@next/third-parties/google";
import { Metadata } from "next";
import localFont from "next/font/local";
import "remark-github-blockquote-alert/alert.css";

const switzer = localFont({
  src: [
    {
      path: "../styles/fonts/switzer-400.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../styles/fonts/switzer-500.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../styles/fonts/switzer-600.woff2",
      weight: "600",
      style: "normal",
    },
  ],
  variable: "--font-switzer",
  display: "swap",
});

const plexMono = localFont({
  src: [
    {
      path: "../styles/fonts/plex-mono-400.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../styles/fonts/plex-mono-500.woff2",
      weight: "500",
      style: "normal",
    },
  ],
  variable: "--font-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteMetadata.siteUrl),
  title: {
    default: siteMetadata.title,
    template: `%s | ${siteMetadata.title}`,
  },
  description: siteMetadata.description,
  openGraph: {
    title: siteMetadata.title,
    description: siteMetadata.description,
    url: "./",
    siteName: siteMetadata.title,
    images: [siteMetadata.socialBanner],
    locale: "en_US",
    type: "website",
  },
  alternates: {
    canonical: "./",
    types: {
      "application/rss+xml": `${siteMetadata.siteUrl}/rss.xml`,
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  twitter: {
    title: siteMetadata.title,
    card: "summary_large_image",
    images: [siteMetadata.socialBanner],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang={siteMetadata.language}
      className={`${switzer.variable} ${plexMono.variable} scroll-smooth`}
      suppressHydrationWarning
    >
      <link rel="icon" type="image/svg+xml" href="/favicons/M.svg" />
      <link
        rel="apple-touch-icon"
        sizes="76x76"
        href={`${siteMetadata.siteUrl}/favicons/apple-touch-icon.png`}
      />
      <link
        rel="icon"
        type="image/png"
        sizes="32x32"
        href={`${siteMetadata.siteUrl}/favicons/favicon-32x32.png`}
      />
      <link
        rel="icon"
        type="image/png"
        sizes="16x16"
        href={`${siteMetadata.siteUrl}/favicons/favicon-16x16.png`}
      />
      <link
        rel="manifest"
        href={`${siteMetadata.siteUrl}/favicons/site.webmanifest`}
      />
      <link
        rel="mask-icon"
        href={`${siteMetadata.siteUrl}/favicons/safari-pinned-tab.svg`}
        color="#0c7a44"
      />
      <meta name="msapplication-TileColor" content="#11130f" />
      <meta
        name="theme-color"
        media="(prefers-color-scheme: light)"
        content="#ecece7"
      />
      <meta
        name="theme-color"
        media="(prefers-color-scheme: dark)"
        content="#11130f"
      />
      <body className="bg-background text-foreground font-sans antialiased">
        <ThemeProviders>
          <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID!} />
          <GoogleTagManager gtmId={process.env.NEXT_PUBLIC_GTM_ID!} />
          <div className="flex min-h-screen flex-col">
            <Header />
            <main className="mx-auto w-full max-w-6xl flex-1 px-4 sm:px-6 lg:px-8">
              {children}
            </main>
            <Footer />
          </div>
        </ThemeProviders>
      </body>
    </html>
  );
}
