export const SITE_URL = "https://www.scaligerafood.it"

export const websiteStructuredData = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Scaligera Food",
  alternateName: "ScaligeraFood",
  url: `${SITE_URL}/`,
}

export function getRestaurantStructuredData(restaurant) {
  const pageUrl = `${SITE_URL}/${restaurant.slug}`

  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    "@id": `${pageUrl}#restaurant`,
    name: restaurant.name,
    description: restaurant.localDescription,
    url: pageUrl,
    image: new URL(restaurant.seo.image, SITE_URL).href,
    telephone: restaurant.phone,
    address: {
      "@type": "PostalAddress",
      ...restaurant.seo.address,
    },
    openingHours: restaurant.seo.openingHours,
    hasMenu: new URL(restaurant.menuPdf, SITE_URL).href,
    sameAs: [restaurant.facebook, restaurant.instagram].filter(Boolean),
    servesCuisine: restaurant.servesCuisine,
    priceRange: restaurant.priceRange,
  }
}
