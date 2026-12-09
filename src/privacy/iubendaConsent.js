import { setAnalyticsConsent } from "../analytics/ga4"

export const CONSENT_CHANGED_EVENT = "scaligera:consent-change"
const IUBENDA_CHANGED_EVENT = "scaligera:iubenda-change"

let consentState = { analytics: false, external: false }

function getIubendaApi() {
  return window._iub?.cs?.api
}

function readConsentState() {
  const api = getIubendaApi()
  if (!api?.isPreferenceExpressed?.()) return { analytics: false, external: false }

  const purposes = api.getPreferences?.()?.purposes ?? api.getPurposesState?.() ?? {}
  return {
    analytics: purposes[4] === true || purposes["4"] === true,
    external: purposes[3] === true || purposes["3"] === true,
  }
}

function removeLegacyConsentCookie() {
  document.cookie = "sf_cookie_consent=; Max-Age=0; path=/; SameSite=Lax"
}

function syncConsent({ force = false } = {}) {
  const nextState = readConsentState()
  const changed = nextState.analytics !== consentState.analytics || nextState.external !== consentState.external
  consentState = nextState
  setAnalyticsConsent(nextState.analytics)

  if (changed || force) {
    window.dispatchEvent(new CustomEvent(CONSENT_CHANGED_EVENT, { detail: nextState }))
  }
}

export function initializeIubendaConsent() {
  removeLegacyConsentCookie()
  const handlePreferenceChange = () => syncConsent()
  window.addEventListener(IUBENDA_CHANGED_EVENT, handlePreferenceChange)
  syncConsent({ force: true })

  let attempts = 0
  const readinessTimer = window.setInterval(() => {
    attempts += 1
    syncConsent()
    if (getIubendaApi() || attempts >= 50) window.clearInterval(readinessTimer)
  }, 200)

  return () => {
    window.clearInterval(readinessTimer)
    window.removeEventListener(IUBENDA_CHANGED_EVENT, handlePreferenceChange)
  }
}

export function hasExternalConsent() {
  return consentState.external
}

export function showCookiePreferences() {
  getIubendaApi()?.openPreferences?.()
}
