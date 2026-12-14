import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { notFound } from "next/navigation";

import { Footer } from "@/components/layout/footer";
import { Header } from "@/components/layout/header";
import { getSiteContent, resolveLocale } from "@/content/i18n";
import { isLocale, locales, type Locale } from "@/lib/i18n";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin", "latin-ext"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin", "latin-ext"],
});

const openGraphLocale: Record<Locale, string> = {
  en: "en_US",
  pl: "pl_PL",
};

type LocaleLayoutProps = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: localeParam } = await params;
  const locale = resolveLocale(localeParam);
  const site = getSiteContent(locale);

  return {
    title: {
      default: site.company.name,
      template: `%s | ${site.company.name}`,
    },
    description: site.company.description,
    metadataBase: new URL("https://patryk-iwasieczko.vercel.app"),
    verification: {
      google: "hYwBEyu_lG-x4TAdADPlaFMQfNf9zkEKaIPX8fMP_ys",
    },
    openGraph: {
      title: site.company.name,
      description: site.company.tagline,
      type: "website",
      locale: openGraphLocale[locale],
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale: localeParam } = await params;

  if (!isLocale(localeParam)) {
    notFound();
  }

  const locale = localeParam;

  return (
    <html
      lang={locale}
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <Header locale={locale} />
        <main className="flex-1">{children}</main>
        <Footer locale={locale} />
      </body>
    </html>
  );
}
