import { NextIntlClientProvider, hasLocale } from "next-intl";
import { notFound } from "next/navigation";
import { getMessages } from "next-intl/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { routing } from "@/i18n/routing";
import { RTL_LOCALES } from "@/lib/constants";
import { Toaster } from "@/components/ui/toaster";
import { ConsentBanner } from "@/components/analytics/consent-banner";
import { AnalyticsProvider } from "@/components/analytics/analytics-provider";
import { SessionProvider } from "@/components/auth/session-provider";
import type { Locale } from "@/i18n/routing";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const messages = await getMessages();
  const session = await getServerSession(authOptions);
  const dir = RTL_LOCALES.includes(locale as Locale) ? "rtl" : "ltr";

  return (
    <html lang={locale} dir={dir} suppressHydrationWarning>
      <body className="antialiased min-h-screen flex flex-col">
        <SessionProvider session={session}>
          <NextIntlClientProvider messages={messages}>
            <AnalyticsProvider>
              {children}
              <Toaster />
              <ConsentBanner />
            </AnalyticsProvider>
          </NextIntlClientProvider>
        </SessionProvider>
      </body>
    </html>
  );
}
