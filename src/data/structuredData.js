export const SITE_URL = "https://www.scaligerafood.it"

export const websiteStructuredData = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  name: "Scaligera Food",
  alternateName: "ScaligeraFood",
  url: `${SITE_URL}/`,
}

export function getRestaurantStructuredData(restaurant) {
  const pageUrl = `${SITE_URL}/${restaurant.slug}`
  const webpageId = `${pageUrl}#webpage`
  const restaurantId = `${pageUrl}#restaurant`
  const imageUrl = new URL(restaurant.seo.image, SITE_URL).href

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": webpageId,
        url: pageUrl,
        name: restaurant.seo.title,
        description: restaurant.seo.description,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: { "@id": restaurantId },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: imageUrl,
        },
      },
      {
        "@type": "Restaurant",
        "@id": restaurantId,
        name: restaurant.name,
        description: restaurant.localDescription,
        url: pageUrl,
        mainEntityOfPage: { "@id": webpageId },
        image: imageUrl,
        logo: new URL(restaurant.logo, SITE_URL).href,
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
      },
    ],
  }
}
