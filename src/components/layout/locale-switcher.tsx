"use client";

import { useLocale } from "next-intl";
import { useRouter, usePathname } from "@/i18n/navigation";
import { locales } from "@/i18n/routing";
import { LOCALE_NAMES } from "@/lib/constants";
import { Globe } from "lucide-react";
import { useState } from "react";

export function LocaleSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const handleLocaleChange = (newLocale: string) => {
    router.replace(pathname, { locale: newLocale });
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-md hover:bg-accent text-sm text-muted-foreground hover:text-foreground transition-colors"
        aria-label="Switch language"
      >
        <Globe className="h-4 w-4" />
        <span className="uppercase">{locale}</span>
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute end-0 z-20 mt-1 w-40 rounded-md border bg-popover shadow-lg">
            {locales.map((loc) => (
              <button
                key={loc}
                onClick={() => handleLocaleChange(loc)}
                className={`w-full text-start px-3 py-2 text-sm hover:bg-accent transition-colors ${
                  loc === locale ? "font-medium text-primary" : "text-foreground"
                }`}
              >
                {LOCALE_NAMES[loc]}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
