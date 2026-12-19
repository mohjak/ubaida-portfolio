import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { profile } from "@/content/profile";
import { themeInitScript } from "@/lib/theme";
import "./globals.css";

export const metadata: Metadata = {
  title: `${profile.basics.name} | ${profile.basics.headline}`,
  description: profile.basics.pitch,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // The inline script sets the theme class on <html> before React hydrates.
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="flex min-h-full flex-col bg-white text-zinc-900 dark:bg-zinc-950 dark:text-zinc-100">
        <SiteHeader />
        <div className="mx-auto w-full max-w-3xl flex-1 px-6">{children}</div>
        <SiteFooter />
      </body>
    </html>
  );
}
