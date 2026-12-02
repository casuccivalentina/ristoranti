const MEASUREMENT_ID = "G-3TKJ7B6TTP"
const CONSENT_PURPOSE = "4"
const SCRIPT_ID = "scaligera-ga4"

let analyticsAllowed = false
let analyticsReady = false
let loadPromise
let currentPage
let lastPageViewKey

function gtag(...args) {
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push(args)
}

function hasAnalyticsConsent() {
  const purposes = window._iub?.cs?.api?.getPurposesState?.()
  return purposes?.[CONSENT_PURPOSE] === true
}

function deleteAnalyticsCookies() {
  const names = document.cookie
    .split(";")
    .map((cookie) => cookie.split("=")[0].trim())
    .filter((name) => name === "_ga" || name.startsWith("_ga_"))

  const domains = ["", `.${window.location.hostname}`, window.location.hostname]
  for (const name of names) {
    for (const domain of domains) {
      const domainPart = domain ? `; domain=${domain}` : ""
      document.cookie = `${name}=; Max-Age=0; path=/${domainPart}; SameSite=Lax`
    }
  }
}

function loadAnalytics() {
  if (analyticsReady) return Promise.resolve()
  if (loadPromise) return loadPromise

  loadPromise = new Promise((resolve, reject) => {
    window.dataLayer = window.dataLayer || []
    window.gtag = gtag
    gtag("js", new Date())
    gtag("config", MEASUREMENT_ID, {
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
    })

    const script = document.createElement("script")
    script.id = SCRIPT_ID
    script.async = true
    script.src = `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`
    script.addEventListener("load", () => {
      analyticsReady = true
      resolve()
    }, { once: true })
    script.addEventListener("error", () => {
      loadPromise = undefined
      reject(new Error("Impossibile caricare Google Analytics"))
    }, { once: true })
    document.head.append(script)
  })

  return loadPromise
}

function sendCurrentPageView() {
  if (!analyticsAllowed || !analyticsReady || !currentPage) return
  if (lastPageViewKey === currentPage.key) return

  gtag("event", "page_view", {
    page_title: document.title,
    page_location: `${window.location.origin}${currentPage.path}`,
    page_path: currentPage.path,
  })
  lastPageViewKey = currentPage.key
}

async function applyConsent(allowed) {
  if (allowed === analyticsAllowed) return
  analyticsAllowed = allowed
  window[`ga-disable-${MEASUREMENT_ID}`] = !allowed

  if (!allowed) {
    deleteAnalyticsCookies()
    return
  }

  try {
    await loadAnalytics()
    if (analyticsAllowed) sendCurrentPageView()
  } catch {
    // A network or content-blocker failure must not affect the website.
  }
}

export function startConsentAwareAnalytics() {
  const syncConsent = () => applyConsent(hasAnalyticsConsent())
  syncConsent()

  const intervalId = window.setInterval(syncConsent, 750)
  window.addEventListener("focus", syncConsent)
  document.addEventListener("visibilitychange", syncConsent)

  return () => {
    window.clearInterval(intervalId)
    window.removeEventListener("focus", syncConsent)
    document.removeEventListener("visibilitychange", syncConsent)
  }
}

export function setAnalyticsPage({ key, pathname }) {
  const path = pathname || "/"
  currentPage = { key, path }
  sendCurrentPageView()
}

export function trackEvent(eventName, parameters = {}) {
  if (!analyticsAllowed || !analyticsReady) return
  gtag("event", eventName, parameters)
}
