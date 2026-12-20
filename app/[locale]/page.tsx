import { notFound } from "next/navigation";
import Header from "@/components/Header";
import ScrollProgress from "@/components/ScrollProgress";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Work from "@/components/Work";
import Services from "@/components/Services";
import Process from "@/components/Process";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { getDictionary, isLocale, locales } from "@/lib/i18n";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = getDictionary(locale);

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://49-digitals.vercel.app";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "49 Digital",
    url: `${siteUrl}/${locale}`,
    email: site.email,
    telephone: site.phone,
    description: dict.meta.description,
    founder: { "@type": "Person", name: "Yeabsira Fasil" },
    areaServed: "Worldwide",
    knowsLanguage: ["en", "de", "ar", "zh", "ja"],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: site.email,
      telephone: site.phone,
      availableLanguage: ["English", "German", "Arabic", "Chinese", "Japanese"],
      areaServed: "Worldwide",
    },
    sameAs: [site.telegram],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ScrollProgress />
      <a href="#main" className="skip-link">Skip to content</a>
      <Header dict={dict} locale={locale} />
      <main id="main">
        <Hero dict={dict} />
        <Marquee words={dict.marquee} />
        <Work dict={dict} />
        <Services dict={dict} />
        <Process dict={dict} />
        <About dict={dict} />
        <Contact dict={dict} />
      </main>
     <Footer dict="{dict}" locale="{locale}"/>
    </>
  );
}
