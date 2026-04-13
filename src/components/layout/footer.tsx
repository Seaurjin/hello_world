import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Layers } from "lucide-react";
import { LocaleSwitcher } from "./locale-switcher";

export function Footer() {
  const t = useTranslations("footer");
  const tc = useTranslations("common");

  return (
    <footer className="border-t bg-background mt-auto">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 font-bold text-lg text-primary mb-3">
              <Layers className="h-5 w-5" />
              <span>{tc("appName")}</span>
            </Link>
            <p className="text-sm text-muted-foreground">{tc("tagline")}</p>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-3">{t("product")}</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/pricing" className="hover:text-foreground transition-colors">{tc("pricing")}</Link></li>
              <li><Link href="/blog" className="hover:text-foreground transition-colors">{tc("blog")}</Link></li>
              <li><Link href="/app/dashboard" className="hover:text-foreground transition-colors">{tc("dashboard")}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-3">{t("company")}</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/" className="hover:text-foreground transition-colors">{t("about")}</Link></li>
              <li><Link href="/" className="hover:text-foreground transition-colors">{t("contact")}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-3">{t("legal")}</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/" className="hover:text-foreground transition-colors">{t("privacy")}</Link></li>
              <li><Link href="/" className="hover:text-foreground transition-colors">{t("terms")}</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} {tc("appName")}. {t("copyright")}
          </p>
          <LocaleSwitcher />
        </div>
      </div>
    </footer>
  );
}
