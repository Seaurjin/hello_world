import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

export function Hero() {
  const t = useTranslations("home.hero");
  const tc = useTranslations("common");

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 to-background">
      <div className="container mx-auto px-4 py-24 text-center">
        <div className="inline-flex items-center gap-2 rounded-full border bg-background px-4 py-1.5 text-sm text-muted-foreground mb-8 shadow-sm">
          <Sparkles className="h-3.5 w-3.5 text-primary" />
          AI-Powered Background Removal
        </div>

        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-foreground max-w-4xl mx-auto leading-tight mb-6">
          {t("title")}
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10">
          {t("subtitle")}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="xl" asChild>
            <Link href="/app/dashboard">
              {t("cta")}
              <ArrowRight className="h-5 w-5" />
            </Link>
          </Button>
          <Button size="xl" variant="outline" asChild>
            <Link href="/pricing">{t("secondaryCta")}</Link>
          </Button>
        </div>

        <div className="mt-16 relative">
          <div className="bg-gradient-to-r from-primary/20 via-primary/10 to-primary/20 rounded-2xl p-1 max-w-4xl mx-auto shadow-2xl">
            <div className="bg-card rounded-xl p-6 md:p-10 flex flex-col md:flex-row gap-4 items-center justify-center min-h-[200px]">
              <div className="flex-1 flex flex-col items-center gap-3">
                <div className="text-sm font-medium text-muted-foreground">Before</div>
                <div className="w-40 h-40 bg-gradient-to-br from-gray-200 to-gray-300 rounded-lg flex items-center justify-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-gray-400 to-gray-500 rounded-full" />
                </div>
              </div>
              <div className="text-3xl font-bold text-primary px-4">→</div>
              <div className="flex-1 flex flex-col items-center gap-3">
                <div className="text-sm font-medium text-muted-foreground">After</div>
                <div className="w-40 h-40 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjEwIiBoZWlnaHQ9IjEwIiBmaWxsPSIjZTVlN2ViIi8+PHJlY3QgeD0iMTAiIHk9IjEwIiB3aWR0aD0iMTAiIGhlaWdodD0iMTAiIGZpbGw9IiNlNWU3ZWIiLz48cmVjdCB4PSIxMCIgd2lkdGg9IjEwIiBoZWlnaHQ9IjEwIiBmaWxsPSIjZjNmNGY2Ii8+PHJlY3QgeT0iMTAiIHdpZHRoPSIxMCIgaGVpZ2h0PSIxMCIgZmlsbD0iI2YzZjRmNiIvPjwvc3ZnPg==')] rounded-lg flex items-center justify-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-violet-400 to-violet-600 rounded-full shadow-lg" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
