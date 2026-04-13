import { useTranslations } from "next-intl";
import { Zap, Target, Shield, FileImage, Layers, Code } from "lucide-react";

const featureIcons = {
  speed: Zap,
  quality: Target,
  privacy: Shield,
  formats: FileImage,
  batch: Layers,
  api: Code,
};

export function Features() {
  const t = useTranslations("home.features");

  const featureKeys = ["speed", "quality", "privacy", "formats", "batch", "api"] as const;

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{t("title")}</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{t("subtitle")}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featureKeys.map((key) => {
            const Icon = featureIcons[key];
            return (
              <div key={key} className="group p-6 rounded-xl border bg-card hover:shadow-md transition-shadow">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <Icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">{t(`${key}.title`)}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{t(`${key}.description`)}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
