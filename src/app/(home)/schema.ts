import type { Metadata } from "next";

export const homeMetadata: Metadata = {
  title: "Home Page | MBA Wizards",
  description: "Official Home Page by MBA Wizards. IIT alumni mentorship, small batch sizes, and proven top results.",
  alternates: {
    canonical: "https://www.mbawizards.co.in",
  },
  openGraph: {
    title: "Home Page | MBA Wizards",
    description: "Official Home Page by MBA Wizards. IIT alumni mentorship, small batch sizes, and proven top results.",
    url: "https://www.mbawizards.co.in",
    siteName: "MBA Wizards",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "https://www.mbawizards.co.in/images/common/mba-wizards-og-banner.png",
        width: 1200,
        height: 630,
        alt: "MBA Wizards — Elite GMAT, CAT, GRE Coaching & Global MBA Admissions Mentorship",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Home Page | MBA Wizards",
    description: "Official Home Page by MBA Wizards. IIT alumni mentorship, small batch sizes, and proven top results.",
    images: ["https://www.mbawizards.co.in/images/common/mba-wizards-og-banner.png"],
  },
};

export const homeJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EducationalOrganization",
      "@id": "https://www.mbawizards.co.in/#organization",
      name: "MBA Wizards",
      url: "https://www.mbawizards.co.in",
      logo: "https://www.mbawizards.co.in/images/common/mbawizards-logo.png",
      description: "Official Home Page by MBA Wizards. IIT alumni mentorship, small batch sizes, and proven top results.",
      telephone: "+91-9958041888",
      email: "info@mbawizards.co.in",
      address: [
        {
          "@type": "PostalAddress",
          streetAddress: "F-45, South City 2, Sector-50",
          addressLocality: "Gurgaon",
          addressRegion: "Haryana",
          postalCode: "122018",
          addressCountry: "IN",
        },
        {
          "@type": "PostalAddress",
          streetAddress: "Office No. 1212 and 1212A, Galleria Boulevard, DLF Phase 4, Sector 28",
          addressLocality: "Gurugram",
          addressRegion: "Haryana",
          postalCode: "122001",
          addressCountry: "IN",
        },
      ],
      sameAs: [
        "https://www.facebook.com/mbawizardsgurgaon/",
        "https://www.youtube.com/@gmatcoachingcatcoachingmba8637",
        "https://in.linkedin.com/company/mba-wizards",
        "https://www.instagram.com/mbawizards/?hl=en",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://www.mbawizards.co.in/#website",
      url: "https://www.mbawizards.co.in",
      name: "MBA Wizards",
      publisher: {
        "@id": "https://www.mbawizards.co.in/#organization",
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://www.mbawizards.co.in",
        },
      ],
    },
  ],
};
