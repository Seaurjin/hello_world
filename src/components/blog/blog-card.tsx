import { Link } from "@/i18n/navigation";
import type { BlogPostMeta } from "@/types";
import { Badge } from "@/components/ui/badge";
import { formatDate } from "@/lib/utils";
import { ArrowRight } from "lucide-react";

interface BlogCardProps {
  post: BlogPostMeta;
}

export function BlogCard({ post }: BlogCardProps) {
  return (
    <Link href={`/blog/${post.slug}`} className="group block">
      <article className="border rounded-xl p-6 hover:shadow-md transition-shadow bg-card">
        <div className="flex flex-wrap gap-2 mb-3">
          {post.tags.map((tag) => (
            <Badge key={tag} variant="secondary" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>
        <h2 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
          {post.title}
        </h2>
        <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
          {post.description}
        </p>
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>{post.author} · {formatDate(post.date)}</span>
          <span className="flex items-center gap-1 text-primary font-medium opacity-0 group-hover:opacity-100 transition-opacity">
            Read more <ArrowRight className="h-3 w-3" />
          </span>
        </div>
      </article>
    </Link>
  );
}
