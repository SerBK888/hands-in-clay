const GOOGLE_MAPS_URL =
  "https://www.google.com/maps/place/Ruke+u+glini/@43.0310701,17.0273155,17z/data=!3m1!4b1!4m6!3m5!1s0x134a5bd8b1147fd9:0x64b94a7abd85da46!8m2!3d43.0310701!4d17.0273155!16s%2Fg%2F11zbnkf31y";

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Hands in Clay",
  alternateName: "Ruke u glini",
  description:
    "Pottery studio and workshops in Lovište on Pelješac, southern Dalmatia, Croatia.",
  url: "https://www.handsinclay.eu",
  image: "https://www.handsinclay.eu/gallery/wheel-teaching.png",
  address: {
    "@type": "PostalAddress",
    streetAddress: "338 Mirce",
    addressLocality: "Lovište",
    postalCode: "20269",
    addressRegion: "Pelješac, southern Dalmatia",
    addressCountry: "HR",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 43.03107,
    longitude: 17.02732,
  },
  sameAs: [
    "https://www.instagram.com/suki_ceramics00/",
    GOOGLE_MAPS_URL,
  ],
};

export function LocalBusinessJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(localBusinessSchema),
      }}
    />
  );
}
