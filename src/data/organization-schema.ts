import { siteConfig } from "./site-config";

export const organizationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "EducationalOrganization",
      "@id": `${siteConfig.url}/#organization`,
      name: siteConfig.name,
      url: siteConfig.url,
      logo: `${siteConfig.url}/images/common/mbawizards-logo.png`,
      description:
        "Achieve your dream MBA with MBA Wizards. Expert coaching for GMAT, GRE, CAT, and admissions counseling. Personalized study plans, AI-based analytics, and proven success for Indian aspirants.",
      telephone: siteConfig.phone,
      email: siteConfig.email,
      address: siteConfig.addresses.map((addr) => {
        const postalMatch = addr.address.match(/\b(\d{6})\b/);
        const locality = addr.address.includes("Gurugram") ? "Gurugram" : "Gurgaon";
        return {
          "@type": "PostalAddress",
          streetAddress: addr.address,
          addressLocality: locality,
          addressRegion: "Haryana",
          ...(postalMatch ? { postalCode: postalMatch[1] } : {}),
          addressCountry: "IN",
        };
      }),
      sameAs: siteConfig.socialLinks.map((link) => link.url),
    },
    {
      "@type": "WebSite",
      "@id": `${siteConfig.url}/#website`,
      url: siteConfig.url,
      name: siteConfig.name,
      publisher: {
        "@id": `${siteConfig.url}/#organization`,
      },
    },
  ],
};
