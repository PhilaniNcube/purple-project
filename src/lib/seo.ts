import type { Metadata } from "next";

/**
 * Purple Project — search, answer and generative engine configuration.
 *
 * Everything that describes the organisation to search engines and AI answer
 * engines lives here: the canonical origin, the shared copy, the entity graph
 * (`Organization`, `WebSite`, `Person`) and the helpers that build page-level
 * metadata and JSON-LD. Keeping it in one module means the site name, social
 * profiles, registration numbers and canonical URL can never drift between the
 * `<head>`, the sitemap, `robots.txt` and `llms.txt`.
 *
 * Set `NEXT_PUBLIC_SITE_URL` when deploying to a preview host; production
 * defaults to the live domain.
 */

const FALLBACK_SITE_URL = "https://www.purpleproject.co.za";

function resolveSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!configured) return FALLBACK_SITE_URL;

  try {
    return new URL(configured).origin;
  } catch {
    console.warn(
      `[seo] NEXT_PUBLIC_SITE_URL is not a valid URL and was ignored: ${configured}`,
    );
    return FALLBACK_SITE_URL;
  }
}

export const SITE_URL = resolveSiteUrl();
export const SITE_NAME = "Purple Project";
export const SITE_LOCALE = "en_ZA";
export const SITE_LANGUAGE = "en-ZA";
export const SITE_TAGLINE = "No shame. Just support.";
export const SITE_DESCRIPTION =
  "Purple Project is a South African non-profit breaking the silence around gynaecological cancer through education, early detection and practical support.";

export const SITE_KEYWORDS = [
  "gynaecological cancer South Africa",
  "gynaecological cancer awareness",
  "cervical cancer",
  "ovarian cancer",
  "uterine cancer",
  "vaginal cancer",
  "vulval cancer",
  "HPV vaccine South Africa",
  "cervical cancer screening",
  "women's health South Africa",
  "Purple Project",
];

export const CONTACT_EMAIL = "desk@purpleproject.co.za";
export const CONTACT_PHONE = "+27787268786";
export const CONTACT_PHONE_DISPLAY = "+27 78 726 8786";
export const WHATSAPP_URL = "https://wa.me/27787268786";

export const SOCIAL_PROFILES = [
  "https://www.facebook.com/purpleprojectcancerawareness",
  "https://www.instagram.com/purpleproject_za/",
  "https://www.tiktok.com/@purpleproject_za",
  "https://www.linkedin.com/in/purple-project-npo-399782420/",
];

export const REGISTRATIONS = {
  npc: "2025/337525/08",
  npo: "326-102",
  pbo: "930089773",
} as const;

export const FOUNDER = {
  name: "Dr Melissa Pietersen",
  jobTitle: "Radiation oncologist",
  award:
    "The Herald/Nelson Mandela University Citizen of the Year Award, Health category (2026)",
  alumniOf: "Stellenbosch University",
} as const;

export const DEFAULT_OG_IMAGE = {
  url: "/images/og-default.png",
  width: 1200,
  height: 630,
  alt: "Purple Project — silence has cost us enough. Let's talk.",
} as const;

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const FOUNDER_ID = `${SITE_URL}/our-story#founder`;

export const SITE_LAST_REVIEWED = "2026-10-28";

type JsonLdNode = Record<string, unknown>;

/** Resolves a site path to a canonical absolute URL. */
export function absoluteUrl(path = "/"): string {
  if (/^https?:\/\//i.test(path)) return path;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

/**
 * `JSON.stringify` is not safe inside a `<script>` tag: a `</script>` sequence
 * in user-entered content would close the tag early. Escaping `<` keeps the
 * payload inert while remaining valid JSON.
 */
export function serializeJsonLd(data: JsonLdNode): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/**
 * The organisation node. Registration identifiers, the founder, the service
 * area and the topics we are authoritative about are all signal for knowledge
 * panels and generative engines trying to resolve "Purple Project" as an entity.
 */
export function organizationSchema(): JsonLdNode {
  return {
    "@type": ["NGO", "Organization"],
    "@id": ORGANIZATION_ID,
    name: SITE_NAME,
    legalName: "Purple Project",
    alternateName: "Purple Project NPO",
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl("/images/logo-purple.png"),
      width: 2435,
      height: 337,
    },
    image: absoluteUrl(DEFAULT_OG_IMAGE.url),
    description: SITE_DESCRIPTION,
    foundingDate: "2022",
    foundingLocation: {
      "@type": "Place",
      name: "South Africa",
    },
    founder: { "@id": FOUNDER_ID },
    email: CONTACT_EMAIL,
    telephone: CONTACT_PHONE,
    sameAs: SOCIAL_PROFILES,
    address: {
      "@type": "PostalAddress",
      addressCountry: "ZA",
    },
    areaServed: {
      "@type": "Country",
      name: "South Africa",
    },
    identifier: [
      {
        "@type": "PropertyValue",
        name: "NPO number",
        value: REGISTRATIONS.npo,
      },
      {
        "@type": "PropertyValue",
        name: "PBO number",
        value: REGISTRATIONS.pbo,
      },
      {
        "@type": "PropertyValue",
        name: "NPC registration number",
        value: REGISTRATIONS.npc,
      },
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      email: CONTACT_EMAIL,
      telephone: CONTACT_PHONE,
      availableLanguage: "English",
    },
    knowsAbout: [
      "Gynaecological cancer",
      "Cervical cancer",
      "Ovarian cancer",
      "Uterine cancer",
      "Vaginal cancer",
      "Vulval cancer",
      "HPV vaccination",
      "Cancer screening",
      "Women's health",
      "Cancer awareness in South Africa",
    ],
    slogan: SITE_TAGLINE,
  };
}

export function websiteSchema(): JsonLdNode {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: SITE_URL,
    name: SITE_NAME,
    description: SITE_DESCRIPTION,
    publisher: { "@id": ORGANIZATION_ID },
    inLanguage: SITE_LANGUAGE,
  };
}

export function founderSchema(): JsonLdNode {
  return {
    "@type": "Person",
    "@id": FOUNDER_ID,
    name: FOUNDER.name,
    jobTitle: FOUNDER.jobTitle,
    description:
      "A doctor in radiation oncology and the founder of Purple Project, a South African movement breaking the silence around gynaecological cancer.",
    url: absoluteUrl("/our-story#founder"),
    worksFor: { "@id": ORGANIZATION_ID },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: FOUNDER.alumniOf,
    },
    award: FOUNDER.award,
  };
}

export type BreadcrumbItem = {
  name: string;
  path: string;
};

export type SocialImage = {
  url: string;
  alt: string;
  width?: number;
  height?: number;
};

type PageMetadataOptions = {
  title: string;
  description: string;
  path: string;
  /** Replaces the layout's `%s · Purple Project` template. */
  absoluteTitle?: string;
  type?: "website" | "article";
  noIndex?: boolean;
  keywords?: string[];
  publishedTime?: string;
  modifiedTime?: string;
  authors?: string[];
  images?: SocialImage[];
};

/**
 * Builds the complete page metadata: canonical URL, Open Graph, Twitter card
 * and robots directives. Every public page uses this so the canonical and the
 * social title are never forgotten.
 */
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle,
  type = "website",
  noIndex = false,
  keywords,
  publishedTime,
  modifiedTime,
  authors,
  images,
}: PageMetadataOptions): Metadata {
  const canonical = absoluteUrl(path);
  const socialTitle = absoluteTitle ?? `${title} · ${SITE_NAME}`;
  const imageSet: SocialImage[] =
    images && images.length > 0 ? images : [DEFAULT_OG_IMAGE];

  return {
    title: absoluteTitle ? { absolute: absoluteTitle } : title,
    description,
    keywords,
    alternates: {
      canonical,
    },
    openGraph: {
      type,
      title: socialTitle,
      description,
      url: canonical,
      siteName: SITE_NAME,
      locale: SITE_LOCALE,
      images: imageSet,
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
      ...(authors?.length ? { authors } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: imageSet.map(({ url, alt }) => ({ url, alt })),
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
          nocache: true,
          googleBot: {
            index: false,
            follow: false,
            noimageindex: true,
          },
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
  };
}

type WebPageOptions = {
  path: string;
  name: string;
  description: string;
  type?: string;
  datePublished?: string;
  dateModified?: string;
  additional?: JsonLdNode;
};

export function webPageSchema({
  path,
  name,
  description,
  type = "WebPage",
  datePublished,
  dateModified,
  additional,
}: WebPageOptions): JsonLdNode {
  const url = absoluteUrl(path);

  return {
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    isPartOf: { "@id": WEBSITE_ID },
    about: { "@id": ORGANIZATION_ID },
    inLanguage: SITE_LANGUAGE,
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", "[data-speakable]"],
    },
    ...(datePublished ? { datePublished } : {}),
    ...(dateModified ? { dateModified } : {}),
    ...additional,
  };
}

export function breadcrumbSchema(items: BreadcrumbItem[]): JsonLdNode {
  const current = items[items.length - 1];

  return {
    "@type": "BreadcrumbList",
    "@id": `${absoluteUrl(current?.path ?? "/")}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

type ArticleOptions = {
  path: string;
  headline: string;
  description: string;
  image?: string;
  datePublished?: string;
  dateModified?: string;
  section?: string;
  keywords?: string[];
};

export function articleSchema({
  path,
  headline,
  description,
  image,
  datePublished,
  dateModified,
  section,
  keywords,
}: ArticleOptions): JsonLdNode {
  const url = absoluteUrl(path);

  return {
    "@type": "Article",
    "@id": `${url}#article`,
    headline,
    description,
    url,
    mainEntityOfPage: { "@id": `${url}#webpage` },
    isPartOf: { "@id": WEBSITE_ID },
    author: { "@id": ORGANIZATION_ID },
    publisher: { "@id": ORGANIZATION_ID },
    inLanguage: SITE_LANGUAGE,
    ...(image ? { image: [image] } : {}),
    ...(datePublished ? { datePublished } : {}),
    ...(dateModified ? { dateModified } : {}),
    ...(section ? { articleSection: section } : {}),
    ...(keywords?.length ? { keywords: keywords.join(", ") } : {}),
  };
}

export type FaqEntry = {
  question: string;
  answer: string;
};

export function faqMainEntity(faqs: FaqEntry[]): JsonLdNode[] {
  return faqs.map(({ question, answer }) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: {
      "@type": "Answer",
      text: answer,
    },
  }));
}

type ItemListOptions = {
  path: string;
  name: string;
  items: Array<{ name: string; url?: string }>;
};

export function itemListSchema({
  path,
  name,
  items,
}: ItemListOptions): JsonLdNode {
  return {
    "@type": "ItemList",
    "@id": `${absoluteUrl(path)}#item-list`,
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      ...(item.url ? { url: absoluteUrl(item.url) } : {}),
    })),
  };
}
