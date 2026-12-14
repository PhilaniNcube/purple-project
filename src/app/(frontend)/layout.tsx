import type { Metadata, Viewport } from "next";
import { Archivo, Geist_Mono, Inter, Playfair_Display } from "next/font/google";

import { Footer } from "@/components/footer";
import { Navigation } from "@/components/navigation";
import { JsonLd } from "@/components/seo/json-ld";
import { SmoothScroll } from "@/components/smooth-scroll";
import {
  DEFAULT_OG_IMAGE,
  founderSchema,
  organizationSchema,
  SITE_DESCRIPTION,
  SITE_KEYWORDS,
  SITE_LOCALE,
  SITE_NAME,
  SITE_URL,
  websiteSchema,
} from "@/lib/seo";

import "./globals.css";

// TODO: Cache Components adoption. Refactor this route so this opt-out can be removed.
// See: https://nextjs.org/docs/app/guides/migrating-to-cache-components
export const instant = false;

/**
 * Type roles for Purple Project.
 * - Inter    -> body copy (`font-sans`)
 * - Archivo  -> heavy uppercase display (`font-heading`)
 * - Playfair -> italic serif accents (`font-display`)
 */
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

/**
 * Search Console ownership token.
 *
 * Hard-coded because the property is fixed to the production domain and the
 * verification tag must survive any environment that deploys the marketing
 * site. Bing remains optional through `NEXT_PUBLIC_BING_SITE_VERIFICATION`.
 */
const verification: Metadata["verification"] = {
  google: "SwDZ_Tw0-9gqIhe4uS1Q8gjpbm32XBDdLBvaD6Ho8uA",
};

if (process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION) {
  verification.other = {
    "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION,
  };
}

const defaultTitle =
  "Purple Project | Gynaecological Cancer Awareness in South Africa";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: {
    default: defaultTitle,
    template: `%s · ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: SITE_KEYWORDS,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "health",
  classification: "Non-profit health awareness",
  referrer: "origin-when-cross-origin",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    title: defaultTitle,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: SITE_LOCALE,
    images: [DEFAULT_OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: SITE_DESCRIPTION,
    images: [{ url: DEFAULT_OG_IMAGE.url, alt: DEFAULT_OG_IMAGE.alt }],
  },
  robots: {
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
  verification,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light",
  themeColor: "#6e25d9",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-ZA"
      className={`${inter.variable} ${archivo.variable} ${playfair.variable} ${geistMono.variable} h-full`}
    >
      <body className="flex min-h-full flex-col">
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [
              organizationSchema(),
              websiteSchema(),
              founderSchema(),
            ],
          }}
        />
        <SmoothScroll>
          <Navigation />
          {children}
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
