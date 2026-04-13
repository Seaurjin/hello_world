import { siteConfig } from "@/config/site";

interface WebApplicationSchemaProps {
  type: "WebApplication" | "SoftwareApplication";
}

interface BlogPostingSchemaProps {
  type: "BlogPosting";
  title: string;
  description: string;
  datePublished: string;
  authorName: string;
  url: string;
  image?: string;
}

type JsonLdProps = WebApplicationSchemaProps | BlogPostingSchemaProps;

export function JsonLd(props: JsonLdProps) {
  let schema: Record<string, unknown>;

  if (props.type === "WebApplication" || props.type === "SoftwareApplication") {
    schema = {
      "@context": "https://schema.org",
      "@type": props.type,
      name: siteConfig.name,
      description: siteConfig.description,
      url: siteConfig.url,
      applicationCategory: "MultimediaApplication",
      operatingSystem: "Web Browser",
      offers: {
        "@type": "AggregateOffer",
        lowPrice: "0",
        highPrice: "29.99",
        priceCurrency: "USD",
        offerCount: 3,
      },
    };
  } else {
    const blogProps = props as BlogPostingSchemaProps;
    schema = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: blogProps.title,
      description: blogProps.description,
      datePublished: blogProps.datePublished,
      author: {
        "@type": "Person",
        name: blogProps.authorName,
      },
      publisher: {
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.url,
      },
      url: blogProps.url,
      ...(blogProps.image ? { image: blogProps.image } : {}),
    };
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
