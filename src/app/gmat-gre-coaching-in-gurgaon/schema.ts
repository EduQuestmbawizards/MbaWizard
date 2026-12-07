import type { Metadata } from "next";
import { gmatGreCitiesData } from "@/data/gmatgre-city-copy";

const data = gmatGreCitiesData.gurgaon;

export const cityMetadata: Metadata = {
  title: "GMAT GRE Coaching in Gurgaon | Best Test Prep — MBA Wizards",
  description:
    "Master both GMAT and GRE with MBA Wizards' comprehensive coaching in Gurgaon. Expert faculty and personalized coaching for top MBA admissions.",
  alternates: {
    canonical: `https://www.mbawizards.co.in/${data.slug}`,
  },
  openGraph: {
    title: "GMAT GRE Coaching in Gurgaon | Best Test Prep — MBA Wizards",
    description:
      "Master both GMAT and GRE with MBA Wizards' comprehensive coaching in Gurgaon. Expert faculty and personalized coaching for top MBA admissions.",
    url: `https://www.mbawizards.co.in/${data.slug}`,
    siteName: "MBA Wizards",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "GMAT GRE Coaching in Gurgaon | Best Test Prep — MBA Wizards",
    description:
      "Master both GMAT and GRE with MBA Wizards' comprehensive coaching in Gurgaon. Expert faculty and personalized coaching for top MBA admissions.",
  },
};

export const cityJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EducationalOrganization",
      name: `MBA Wizards - GMAT+GRE Coaching in ${data.city}`,
      description:
        "Master both GMAT and GRE with MBA Wizards' comprehensive coaching in Gurgaon. Expert faculty and personalized coaching for top MBA admissions.",
      url: `https://www.mbawizards.co.in/${data.slug}`,
      telephone: data.phone,
      address: {
        "@type": "PostalAddress",
        streetAddress: "Office 1212 & 1212A, Galleria Boulevard, DLF Phase 4",
        addressLocality: "Gurgaon",
        addressRegion: "Haryana",
        postalCode: "122001",
        addressCountry: "IN",
      },
    },
    {
      "@type": "Course",
      name: `GMAT & GRE Dual Coaching in ${data.city}`,
      description:
        "Master both GMAT and GRE with MBA Wizards' comprehensive coaching in Gurgaon. Expert faculty and personalized coaching for top MBA admissions.",
      url: `https://www.mbawizards.co.in/${data.slug}`,
      provider: {
        "@type": "Organization",
        name: "MBA Wizards",
        sameAs: "https://www.mbawizards.co.in",
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://www.mbawizards.co.in" },
        { "@type": "ListItem", position: 2, name: "GMAT+GRE Coaching", item: "https://www.mbawizards.co.in/gmat-gre-coaching" },
        { "@type": "ListItem", position: 3, name: data.city, item: `https://www.mbawizards.co.in/${data.slug}` },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: data.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ],
};
