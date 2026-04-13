import { getTranslations } from "next-intl/server";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { PricingTable } from "@/components/marketing/pricing-table";
import { generatePageMetadata } from "@/lib/metadata";
import { SessionProvider } from "@/components/auth/session-provider";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "pricing" });
  return generatePageMetadata({
    title: t("title"),
    description: t("subtitle"),
    locale,
    path: "/pricing",
  });
}

export default async function PricingPage() {
  const session = await getServerSession(authOptions);

  return (
    <SessionProvider session={session}>
      <Header />
      <main>
        <PricingTable />
      </main>
      <Footer />
    </SessionProvider>
  );
}
