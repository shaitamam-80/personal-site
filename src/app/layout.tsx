import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getMessages, getTranslations } from "next-intl/server";
import { Heebo } from "next/font/google";
import { isRTL, type Locale } from "@/i18n/config";
import { alternatesFor } from "@/lib/seo";
import Script from "next/script";
import "./globals.css";
import { SITE_URL } from "@/lib/constants";

// One family for the whole site, Hebrew and English, headings and text.
const heebo = Heebo({
  subsets: ["hebrew", "latin"],
  weight: ["400", "500", "700", "800"],
  variable: "--font-heebo",
  display: "swap",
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
  const fontVariables = heebo.variable;
  const fontStack = "var(--font-heebo), system-ui, sans-serif";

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
