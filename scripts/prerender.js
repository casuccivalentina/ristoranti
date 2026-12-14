import { mkdir, readFile, writeFile } from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"
import restaurants from "../src/data/restaurants.js"
import { getRestaurantStructuredData, SITE_URL, websiteStructuredData } from "../src/data/structuredData.js"
import { iubendaPolicies } from "../src/data/iubendaPolicies.js"

const rootDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..")
const distDir = path.join(rootDir, "dist")
const template = await readFile(path.join(distDir, "index.html"), "utf8")
const homeTitle = "Scaligera Food | Ristoranti a Verona e Villafranca"

function escapeHtml(value) {
  return value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;")
}

function validateTitle(html, expectedTitle, label) {
  const titles = [...html.matchAll(/<title\b([^>]*)>([^<]*)<\/title>/g)]

  if (titles.length !== 1) {
    throw new Error(`${label}: expected exactly one title, found ${titles.length}`)
  }

  const [, attributes, title] = titles[0]

  if (!/\bdata-seo-static\b/.test(attributes)) {
    throw new Error(`${label}: title is missing data-seo-static`)
  }

  if (title !== escapeHtml(expectedTitle)) {
    throw new Error(`${label}: expected title "${expectedTitle}", found "${title}"`)
  }
}

function validateSeoDocument(html, { label, title, description, canonical, robots, h1 }) {
  validateTitle(html, title, label)

  const descriptions = [...html.matchAll(/<meta\b[^>]*name="description"[^>]*content="([^"]*)"[^>]*>/g)]
  const canonicals = [...html.matchAll(/<link\b[^>]*rel="canonical"[^>]*href="([^"]*)"[^>]*>/g)]
  const robotsTags = [...html.matchAll(/<meta\b[^>]*name="robots"[^>]*content="([^"]*)"[^>]*>/g)]
  const headings = [...html.matchAll(/<h1\b[^>]*>([^<]*)<\/h1>/g)]

  if (descriptions.length !== 1 || descriptions[0][1] !== escapeHtml(description)) {
    throw new Error(`${label}: invalid or duplicated meta description`)
  }
  if (canonicals.length !== 1 || canonicals[0][1] !== canonical) {
    throw new Error(`${label}: invalid or duplicated canonical`)
  }
  if (robotsTags.length !== 1 || robotsTags[0][1] !== robots) {
    throw new Error(`${label}: invalid or duplicated robots meta tag`)
  }
  if (headings.length !== 1 || headings[0][1] !== escapeHtml(h1)) {
    throw new Error(`${label}: invalid or duplicated H1`)
  }
}

function validateRestaurantStructuredData(html, restaurant) {
  const scripts = [...html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)]
  if (scripts.length !== 1) throw new Error(`${restaurant.slug}: expected one JSON-LD block, found ${scripts.length}`)

  const data = JSON.parse(scripts[0][1])
  const graph = data["@graph"] ?? []
  const pageUrl = `${SITE_URL}/${restaurant.slug}`
  const webpage = graph.find((item) => item["@type"] === "WebPage")
  const entity = graph.find((item) => item["@type"] === "Restaurant")

  if (webpage?.url !== pageUrl || webpage?.mainEntity?.["@id"] !== `${pageUrl}#restaurant`) {
    throw new Error(`${restaurant.slug}: WebPage JSON-LD is not linked to the restaurant page`)
  }
  if (entity?.url !== pageUrl || entity?.mainEntityOfPage?.["@id"] !== `${pageUrl}#webpage`) {
    throw new Error(`${restaurant.slug}: Restaurant JSON-LD is not linked to its WebPage`)
  }
}

function renderHome() {
  const structuredData = JSON.stringify(websiteStructuredData).replaceAll("<", "\\u003c")
  const links = restaurants.map((restaurant) => (
    `<a href="/${restaurant.slug}">${escapeHtml(restaurant.seo.linkLabel)}</a>`
  )).join(" ")
  const content = `<main><img data-lcp-poster src="${restaurants[0].cardPoster}" alt="" width="1086" height="1448" fetchpriority="high"><h1>I nostri ristoranti</h1><p>Scaligera Food: ristoranti a Verona e Villafranca di Verona.</p><nav aria-label="Ristoranti">${links}</nav></main>`

  return template
    .replace("</head>", `    <script data-seo-static data-seo-home type="application/ld+json">${structuredData}</script>\n  </head>`)
    .replace(/<div id="root">[\s\S]*?<\/div>/, `<div id="root">${content}</div>`)
}

function renderRestaurant(restaurant) {
  const url = `${SITE_URL}/${restaurant.slug}`
  const image = `${SITE_URL}${restaurant.seo.image}`
  const poster = restaurant.cardPoster ?? restaurant.gallery?.[0]
  const structuredData = JSON.stringify(getRestaurantStructuredData(restaurant)).replaceAll("<", "\\u003c")
  const head = `
    <link data-seo-static rel="canonical" href="${url}">
    <meta data-seo-static property="og:title" content="${escapeHtml(restaurant.seo.title)}">
    <meta data-seo-static property="og:description" content="${escapeHtml(restaurant.seo.description)}">
    <meta data-seo-static property="og:url" content="${url}">
    <meta data-seo-static property="og:type" content="restaurant">
    <meta data-seo-static property="og:site_name" content="Scaligera Food">
    <meta data-seo-static property="og:locale" content="it_IT">
    <meta data-seo-static property="og:image" content="${image}">
    <meta data-seo-static property="og:image:alt" content="${escapeHtml(restaurant.seo.imageAlt)}">
    <meta data-seo-static property="og:image:type" content="image/jpeg">
    <meta data-seo-static property="og:image:width" content="1200">
    <meta data-seo-static property="og:image:height" content="630">
    <meta data-seo-static name="twitter:card" content="summary_large_image">
    <meta data-seo-static name="twitter:title" content="${escapeHtml(restaurant.seo.title)}">
    <meta data-seo-static name="twitter:description" content="${escapeHtml(restaurant.seo.description)}">
    <meta data-seo-static name="twitter:image" content="${image}">
    <meta data-seo-static name="twitter:image:alt" content="${escapeHtml(restaurant.seo.imageAlt)}">
    <script data-seo-static type="application/ld+json">${structuredData}</script>`
  const otherRestaurant = restaurants.find((item) => item.slug !== restaurant.slug)
  const content = `<main><img data-lcp-poster src="${poster}" alt="" width="1086" height="1448" fetchpriority="high"><article><h1>${escapeHtml(restaurant.seo.h1)}</h1><h2>${escapeHtml(restaurant.localHeading)}</h2><p>${escapeHtml(restaurant.localDescription)}</p><address>${escapeHtml(restaurant.address)}</address><p><a href="tel:${restaurant.phone.replaceAll(" ", "")}">${escapeHtml(restaurant.phone)}</a></p><p><a href="${restaurant.menuPdf}">Consulta il menu di ${escapeHtml(restaurant.name)}</a></p><p><a href="/${otherRestaurant.slug}">${escapeHtml(otherRestaurant.seo.linkLabel)}</a></p></article></main>`

  return template
    .replace(/<title\b[^>]*>.*?<\/title>/, `<title data-seo-static>${escapeHtml(restaurant.seo.title)}</title>`)
    .replace(/<meta data-seo-static name="description" content="[^"]*"\s*\/>/, `<meta data-seo-static name="description" content="${escapeHtml(restaurant.seo.description)}" />`)
    .replace(/<link rel="preload" href="\/optimized\/lagreca\/pesce\.webp" as="image" type="image\/webp" fetchpriority="high" \/>/, `<link rel="preload" href="${poster}" as="image" type="image/webp" fetchpriority="high" />`)
    .replace(/\s*<link data-seo-static rel="canonical"[\s\S]*?<meta data-seo-static name="twitter:image:alt"[^>]*\/?>/, "")
    .replace("</head>", `${head}\n  </head>`)
    .replace(/<div id="root">[\s\S]*?<\/div>/, `<div id="root">${content}</div>`)
}

function renderLegal(document) {
  const url = `${SITE_URL}/${document.slug}`
  const title = `${document.title} | Scaligera Food`
  const content = `<main><article><h1>${escapeHtml(document.title)}</h1><p>L’informativa ufficiale è gestita e aggiornata tramite iubenda.</p><p><a href="${document.url}">Apri ${escapeHtml(document.title)}</a></p></article></main>`
  const head = `
    <link data-seo-static rel="canonical" href="${url}">
    <meta data-seo-static property="og:title" content="${escapeHtml(title)}">
    <meta data-seo-static property="og:description" content="${escapeHtml(document.description)}">
    <meta data-seo-static property="og:url" content="${url}">
    <meta data-seo-static property="og:type" content="website">
    <meta data-seo-static property="og:site_name" content="Scaligera Food">
    <meta data-seo-static property="og:locale" content="it_IT">`

  return template
    .replace(/<title\b[^>]*>.*?<\/title>/, `<title data-seo-static>${escapeHtml(title)}</title>`)
    .replace(/<meta data-seo-static name="description" content="[^"]*"\s*\/>/, `<meta data-seo-static name="description" content="${escapeHtml(document.description)}" />`)
    .replace(/<meta data-seo-static name="robots" content="[^"]*"\s*\/>/, '<meta data-seo-static name="robots" content="noindex, follow" />')
    .replace(/\s*<link data-seo-static rel="canonical"[\s\S]*?<meta data-seo-static name="twitter:image:alt"[^>]*\/?>/, "")
    .replace("</head>", `${head}\n  </head>`)
    .replace(/<div id="root">[\s\S]*?<\/div>/, `<div id="root">${content}</div>`)
}

const homeHtml = renderHome()
validateSeoDocument(homeHtml, {
  label: "home",
  title: homeTitle,
  description: "Scopri La Greca a Villafranca di Verona e La Vecchia Lira a San Massimo: due ristoranti e pizzerie nel Veronese. Consulta i menu e prenota.",
  canonical: `${SITE_URL}/`,
  robots: "index, follow",
  h1: "I nostri ristoranti",
})
await writeFile(path.join(distDir, "index.html"), homeHtml)

for (const restaurant of restaurants) {
  const outputDir = path.join(distDir, restaurant.slug)
  const html = renderRestaurant(restaurant)

  validateSeoDocument(html, {
    label: restaurant.slug,
    title: restaurant.seo.title,
    description: restaurant.seo.description,
    canonical: `${SITE_URL}/${restaurant.slug}`,
    robots: "index, follow",
    h1: restaurant.seo.h1,
  })
  validateRestaurantStructuredData(html, restaurant)
  await mkdir(outputDir, { recursive: true })
  await writeFile(path.join(outputDir, "index.html"), html)
}

for (const document of Object.values(iubendaPolicies)) {
  const outputDir = path.join(distDir, document.slug)
  const html = renderLegal(document)

  validateSeoDocument(html, {
    label: document.slug,
    title: `${document.title} | Scaligera Food`,
    description: document.description,
    canonical: `${SITE_URL}/${document.slug}`,
    robots: "noindex, follow",
    h1: document.title,
  })
  await mkdir(outputDir, { recursive: true })
  await writeFile(path.join(outputDir, "index.html"), html)
}

console.log(`Prerendered homepage, ${restaurants.length} restaurant pages and ${Object.keys(iubendaPolicies).length} legal pages`)
