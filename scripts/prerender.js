import { mkdir, readFile, writeFile } from "node:fs/promises"
import path from "node:path"
import { fileURLToPath } from "node:url"
import restaurants from "../src/data/restaurants.js"
import { getRestaurantStructuredData, SITE_URL, websiteStructuredData } from "../src/data/structuredData.js"
import { legalDocuments } from "../src/data/legalContent.js"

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

function renderHome() {
  const structuredData = JSON.stringify(websiteStructuredData).replaceAll("<", "\\u003c")
  const links = restaurants.map((restaurant) => (
    `<a href="/${restaurant.slug}"><span>Portami a...</span> <span>${escapeHtml(restaurant.description)}</span> <span>${escapeHtml(restaurant.name)}</span></a>`
  )).join(" ")
  const content = `<main><img data-lcp-poster src="${restaurants[0].cardPoster}" alt="" width="1086" height="1448" fetchpriority="high"><h1>Scaligera Food</h1><p>Ristoranti a Verona e Villafranca di Verona.</p><nav aria-label="Ristoranti">${links}</nav></main>`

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
  const content = `<main><img data-lcp-poster src="${poster}" alt="" width="1086" height="1448" fetchpriority="high"><article><h1>${escapeHtml(restaurant.name)}</h1><h2>${escapeHtml(restaurant.localHeading)}</h2><p>${escapeHtml(restaurant.localDescription)}</p><address>${escapeHtml(restaurant.address)}</address><p><a href="tel:${restaurant.phone.replaceAll(" ", "")}">${escapeHtml(restaurant.phone)}</a></p><p><a href="${restaurant.menuPdf}">Consulta il menu</a></p></article></main>`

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
  const sections = document.sections.map((section) => {
    const paragraphs = section.paragraphs.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")
    const items = section.items?.length
      ? `<ul>${section.items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`
      : ""
    return `<section><h2>${escapeHtml(section.title)}</h2>${paragraphs}${items}</section>`
  }).join("")
  const content = `<main><article><h1>${escapeHtml(document.title)}</h1><p>Ultimo aggiornamento: ${escapeHtml(document.updatedAt)}</p>${sections}</article></main>`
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
validateTitle(homeHtml, homeTitle, "home")
await writeFile(path.join(distDir, "index.html"), homeHtml)

for (const restaurant of restaurants) {
  const outputDir = path.join(distDir, restaurant.slug)
  const html = renderRestaurant(restaurant)

  validateTitle(html, restaurant.seo.title, restaurant.slug)
  await mkdir(outputDir, { recursive: true })
  await writeFile(path.join(outputDir, "index.html"), html)
}

for (const document of Object.values(legalDocuments)) {
  const outputDir = path.join(distDir, document.slug)
  const html = renderLegal(document)

  validateTitle(html, `${document.title} | Scaligera Food`, document.slug)
  await mkdir(outputDir, { recursive: true })
  await writeFile(path.join(outputDir, "index.html"), html)
}

console.log(`Prerendered homepage, ${restaurants.length} restaurant pages and ${Object.keys(legalDocuments).length} legal pages`)
