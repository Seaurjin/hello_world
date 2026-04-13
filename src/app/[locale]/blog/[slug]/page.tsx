import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { getPostBySlug, getAllSlugs } from "@/lib/blog";
import { MDXRemote } from "next-mdx-remote/rsc";
import { JsonLd } from "@/components/seo/json-ld";
import { siteConfig } from "@/config/site";
import { formatDate } from "@/lib/utils";
import { Link } from "@/i18n/navigation";
import { ArrowLeft } from "lucide-react";

export async function generateStaticParams() {
  const slugs = getAllSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; locale: string }>;
}) {
  const { slug, locale } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  return {
    title: `${post.title} | ${siteConfig.name}`,
    description: post.description,
    openGraph: {
      title: post.title,
      description: post.description,
      type: "article",
      publishedTime: post.date,
      authors: [post.author],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string; locale: string }>;
}) {
  const { slug, locale } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const t = await getTranslations({ locale, namespace: "blog" });
  const postUrl = `${siteConfig.url}/${locale}/blog/${slug}`;

  return (
    <>
      <JsonLd
        type="BlogPosting"
        title={post.title}
        description={post.description}
        datePublished={post.date}
        authorName={post.author}
        url={postUrl}
        image={post.image}
      />
      <Header />
      <main className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-8 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            {t("backToBlog")}
          </Link>

          <article>
            <header className="mb-10">
              <h1 className="text-4xl font-bold mb-4">{post.title}</h1>
              <p className="text-lg text-muted-foreground mb-4">{post.description}</p>
              <div className="flex items-center gap-3 text-sm text-muted-foreground">
                <span>{post.author}</span>
                <span>·</span>
                <time dateTime={post.date}>
                  {t("publishedOn")} {formatDate(post.date)}
                </time>
              </div>
            </header>

            <div className="prose prose-gray max-w-none dark:prose-invert">
              <MDXRemote source={post.content} />
            </div>
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}
