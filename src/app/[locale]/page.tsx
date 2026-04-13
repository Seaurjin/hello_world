import { getTranslations } from "next-intl/server";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/marketing/hero";
import { Features } from "@/components/marketing/features";
import { Testimonials } from "@/components/marketing/testimonials";
import { CtaSection } from "@/components/marketing/cta-section";
import { PricingTable } from "@/components/marketing/pricing-table";
import { JsonLd } from "@/components/seo/json-ld";
import { generatePageMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home.hero" });
  return generatePageMetadata({
    title: t("title"),
    description: t("subtitle"),
    locale,
  });
}

export default function HomePage() {
  return (
    <>
      <JsonLd type="WebApplication" />
      <Header />
      <main>
        <Hero />
        <Features />
        <PricingTable />
        <Testimonials />
        <CtaSection />
      </main>
      <Footer />
    </>
  );
}
