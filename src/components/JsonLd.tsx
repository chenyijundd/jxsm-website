import { site } from "@/data/site";

/** 网站级别结构化数据（Organization Schema） */
export function OrganizationJsonLd() {
  const json = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: site.url,
    legalName: site.company.fullName,
    description: site.description,
    address: {
      "@type": "PostalAddress",
      addressLocality: "邵阳市",
      addressRegion: "湖南省",
      addressCountry: "CN",
    },
    contactPoint: {
      "@type": "ContactPoint",
      telephone: site.company.phone,
      contactType: "customer service",
    },
    sameAs: [site.platforms.douyin.url],
  };

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }} />;
}
