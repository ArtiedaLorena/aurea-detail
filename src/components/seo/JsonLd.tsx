import { businessJsonLd } from "@/lib/schema";

export function JsonLd() {
  const json = JSON.stringify(businessJsonLd());

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
