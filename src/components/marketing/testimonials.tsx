import { useTranslations } from "next-intl";
import { Star } from "lucide-react";

export function Testimonials() {
  const t = useTranslations("home.testimonials");

  const items = [
    {
      quote: "BgRemove saves me hours every week. The quality is incredible for product photos.",
      author: "Sarah Chen",
      role: "E-commerce Owner",
    },
    {
      quote: "The fastest background removal tool I've ever used. And it works right in the browser!",
      author: "Marcus Rodriguez",
      role: "Graphic Designer",
    },
    {
      quote: "We switched our entire team to BgRemove. The batch processing is a game-changer.",
      author: "Emily Watson",
      role: "Marketing Director",
    },
  ];

  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">{t("title")}</h2>
          <p className="text-lg text-muted-foreground">{t("subtitle")}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {items.map((item, i) => (
            <div key={i} className="bg-card border rounded-xl p-6 shadow-sm">
              <div className="flex mb-4">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <blockquote className="text-foreground mb-4 leading-relaxed">
                &ldquo;{item.quote}&rdquo;
              </blockquote>
              <div>
                <div className="font-semibold text-sm">{item.author}</div>
                <div className="text-sm text-muted-foreground">{item.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
