import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages, getTranslations } from "next-intl/server";
import localFont from "next/font/local";
import { isRTL, type Locale } from "@/i18n/config";
import { alternatesFor } from "@/lib/seo";
import Script from "next/script";
import "./globals.css";
import { SITE_URL } from "@/lib/constants";

// Heebo (SIL OFL, see ./fonts/Heebo-OFL.txt), stored in the repo so builds
// never depend on downloading fonts from Google. Variable weight 100-900.
const heeboLatin = localFont({
  src: "./fonts/heebo-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-heebo-latin",
  display: "swap",
  // No fallback inside this family: Hebrew glyphs must fall through to
  // heeboHebrew below, not to a system fallback font.
  adjustFontFallback: false,
  fallback: [],
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
});

const heeboHebrew = localFont({
  src: "./fonts/heebo-hebrew-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-heebo-hebrew",
  display: "swap",
  declarations: [
    {
      prop: "unicode-range",
      value: "U+0307-0308, U+0590-05FF, U+200C-2010, U+20AA, U+25CC, U+FB1D-FB4F",
    },
  ],
});

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("metadata");
  const locale = (await getLocale()) as Locale;
  return {
    metadataBase: new URL(SITE_URL),
    title: t("title"),
    description: t("description"),
    alternates: alternatesFor(locale, "/"),
    openGraph: {
      title: t("title"),
      description: t("description"),
      type: "profile",
      url: locale === "en" ? "/en" : "/",
      locale: locale === "en" ? "en_US" : "he_IL",
    },
  };
}

// Static inline script for dark mode - no user input involved, safe to inline
const DARK_MODE_SCRIPT = `(function(){var t=localStorage.getItem('theme');var d=t==='dark'||(!t&&matchMedia('(prefers-color-scheme:dark)').matches);if(d)document.documentElement.classList.add('dark')})()`;

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = (await getLocale()) as Locale;
  const messages = await getMessages();
  const tA11y = await getTranslations("a11y");
  const direction = isRTL(locale) ? "rtl" : "ltr";
  const fontVariables = `${heeboLatin.variable} ${heeboHebrew.variable}`;
  const fontStack = "var(--font-heebo-latin), var(--font-heebo-hebrew), system-ui, sans-serif";

  return (
    <html lang={locale} dir={direction} className={fontVariables} suppressHydrationWarning>
      <head>
        <Script id="dark-mode" strategy="beforeInteractive">
          {DARK_MODE_SCRIPT}
        </Script>
        <style>{`:root{--font-display:${fontStack};--font-body:${fontStack}}`}</style>
      </head>
      <body className="antialiased">
        <NextIntlClientProvider messages={messages} locale={locale}>
          <a href="#main" className="skip-link">
            {tA11y("skipToContent")}
          </a>
          {children}
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
