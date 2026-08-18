import { useEffect } from "react";

export interface SeoHeadProps {
  title: string;
  description: string;
  canonicalPath?: string;
  robots?: string;
  ogType?: string;
  ogImage?: string;
  schema?: Record<string, any> | null | (Record<string, any> | null)[];
}

const SITE_URL = "https://elektrotechnik-rueschenbaum.de";
const DEFAULT_IMAGE = `${SITE_URL}/logo.png`;

function setMetaTag(selector: string, attribute: string, attrValue: string, content: string) {
  let element = document.head.querySelector(selector) as HTMLMetaElement | null;
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, attrValue);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
}

function setCanonicalLink(url: string) {
  let link = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", url);
}

export function SeoHead({
  title,
  description,
  canonicalPath = "",
  robots = "index, follow",
  ogType = "website",
  ogImage = DEFAULT_IMAGE,
  schema
}: SeoHeadProps) {
  useEffect(() => {
    // 1. Set document title
    document.title = title;

    // 2. Set canonical URL
    const canonicalUrl = canonicalPath.startsWith("http")
      ? canonicalPath
      : `${SITE_URL}${canonicalPath.startsWith("/") ? canonicalPath : `/${canonicalPath}`}`;
    setCanonicalLink(canonicalUrl);

    // 3. Set standard meta tags
    setMetaTag('meta[name="description"]', "name", "description", description);
    setMetaTag('meta[name="robots"]', "name", "robots", robots);

    // 4. Set OpenGraph tags
    setMetaTag('meta[property="og:title"]', "property", "og:title", title);
    setMetaTag('meta[property="og:description"]', "property", "og:description", description);
    setMetaTag('meta[property="og:url"]', "property", "og:url", canonicalUrl);
    setMetaTag('meta[property="og:type"]', "property", "og:type", ogType);
    setMetaTag('meta[property="og:image"]', "property", "og:image", ogImage.startsWith("http") ? ogImage : `${SITE_URL}${ogImage}`);
    setMetaTag('meta[property="og:locale"]', "property", "og:locale", "de_DE");
    setMetaTag('meta[property="og:site_name"]', "property", "og:site_name", "Elektrotechnik Rüschenbaum");

    // 5. Set Twitter Card tags
    setMetaTag('meta[name="twitter:card"]', "name", "twitter:card", "summary_large_image");
    setMetaTag('meta[name="twitter:title"]', "name", "twitter:title", title);
    setMetaTag('meta[name="twitter:description"]', "name", "twitter:description", description);
    setMetaTag('meta[name="twitter:image"]', "name", "twitter:image", ogImage.startsWith("http") ? ogImage : `${SITE_URL}${ogImage}`);

    // 6. Handle Schema.org JSON-LD scripts
    const SCRIPT_ID = "seo-json-ld-dynamic";
    const existingScript = document.getElementById(SCRIPT_ID);
    if (existingScript) {
      existingScript.remove();
    }

    if (schema) {
      const schemasToInject = Array.isArray(schema)
        ? schema.filter((s): s is Record<string, any> => Boolean(s))
        : [schema];

      if (schemasToInject.length > 0) {
        const script = document.createElement("script");
        script.id = SCRIPT_ID;
        script.type = "application/ld+json";
        script.textContent = JSON.stringify(
          schemasToInject.length === 1 ? schemasToInject[0] : { "@context": "https://schema.org", "@graph": schemasToInject }
        );
        document.head.appendChild(script);
      }
    }

    return () => {
      // Cleanup dynamically injected schema script on unmount
      const script = document.getElementById(SCRIPT_ID);
      if (script) {
        script.remove();
      }
    };
  }, [title, description, canonicalPath, robots, ogType, ogImage, schema]);

  return null;
}
