import type { Metadata, Viewport } from "next";
import { Aref_Ruqaa, Cairo, Kaushan_Script } from "next/font/google";
import { notFound } from "next/navigation";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";
import { alternates, siteUrl, social } from "@/lib/site";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { homeTestimonials } from "@/content/testimonials";
import { getLanding } from "@/lib/content/landing";
import JsonLd from "@/components/JsonLd";
import SiteIntro from "@/components/SiteIntro";
import "../globals.css";

const cairo = Cairo({ subsets: ["arabic", "latin"], variable: "--font-cairo", display: "swap" });
// Accent fonts that echo the hand-lettered logo: Kaushan for Latin, Aref Ruqaa for Arabic.
// No generated fallback for Kaushan: its fallback (Arial) has Arabic letters and would hide Aref Ruqaa.
const kaushan = Kaushan_Script({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-kaushan",
  display: "swap",
  adjustFontFallback: false,
  fallback: [],
});
const ruqaa = Aref_Ruqaa({ subsets: ["arabic"], weight: ["400", "700"], variable: "--font-ruqaa", display: "swap" });

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = { themeColor: "#dd6200" };

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "meta" });
  return {
    metadataBase: new URL(siteUrl),
    title: { default: t("title"), template: `%s | ${t("siteName")}` },
    description: t("description"),
    applicationName: t("siteName"),
    authors: [{ name: "Basant Mohamed" }],
    alternates: alternates(locale),
    openGraph: {
      type: "website",
      siteName: t("siteName"),
      locale: locale === "ar" ? "ar_EG" : "en_US",
      images: [{ url: "/brand/og-tips-coffee.png", width: 1507, height: 848, alt: t("siteName") }],
    },
    twitter: { card: "summary_large_image" },
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: "meta" });
  const landing = await getLanding();
  const tagline = landing.hero.tagline[locale] || t("tagline");

  return (
    <html suppressHydrationWarning lang={locale} dir={locale === "ar" ? "rtl" : "ltr"} className={`${cairo.variable} ${kaushan.variable} ${ruqaa.variable}`}>
      <body className="flex min-h-screen flex-col font-sans antialiased">
        <SiteIntro slogan={tagline} />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Organization",
                "@id": `${siteUrl}/#org`,
                name: "Basant's Tips",
                url: siteUrl,
                logo: `${siteUrl}/brand/logo-orange-on-white.jpg`,
                slogan: t("tagline"),
                sameAs: [social.youtube, social.linkedin, social.facebook],
                founder: { "@id": `${siteUrl}/#basant` },
              },
              {
                "@type": "Person",
                "@id": `${siteUrl}/#basant`,
                name: "Basant Mohamed",
                jobTitle: "Tech Lead",
                image: `${siteUrl}/brand/basant-portrait.jpg`,
                sameAs: [social.linkedin, social.youtube],
              },
              {
                "@type": "WebSite",
                "@id": `${siteUrl}/#website`,
                url: siteUrl,
                name: "Basant's Tips",
                inLanguage: ["ar", "en"],
                publisher: { "@id": `${siteUrl}/#org` },
              },
            ],
          }}
        />
        <NextIntlClientProvider>
          <Header showTestimonials={homeTestimonials(landing.testimonials).quotes.length > 0} />
          <main id="main" className="flex-1 pt-20">
            {children}
          </main>
          <Footer tagline={tagline} />
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
