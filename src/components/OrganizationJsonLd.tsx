import { CONTACT, OFFICES, SITE } from "@/data/site";

export default function OrganizationJsonLd() {
  const [streetLine, cityLine, regionLine] = OFFICES[0].lines;
  const [addressRegion, postalCode] = regionLine.split("–").map((part) => part.trim());
  const addressLocality = cityLine.split(",").pop()?.trim();
  const streetAddress = `${streetLine}, ${cityLine.split(",")[0].trim()}`;

  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE.url}/#organization`,
    name: SITE.legalName,
    alternateName: SITE.name,
    url: SITE.url,
    description: SITE.description,
    email: CONTACT.email,
    telephone: CONTACT.phone,
    logo: `${SITE.url}/logo.jpg`,
    address: {
      "@type": "PostalAddress",
      streetAddress,
      addressLocality,
      addressRegion,
      postalCode,
      addressCountry: "IN",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
