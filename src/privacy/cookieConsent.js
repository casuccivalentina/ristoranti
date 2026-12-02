import * as CookieConsent from "vanilla-cookieconsent"
import { setAnalyticsConsent } from "../analytics/ga4"

export const CONSENT_CHANGED_EVENT = "scaligera:consent-change"
let initializationPromise

function removeLegacyIubendaCookies() {
  const legacyNames = document.cookie
    .split(";")
    .map((cookie) => cookie.split("=")[0].trim())
    .filter((name) => name.startsWith("_iub") || name.toLowerCase().includes("iubenda"))

  for (const name of legacyNames) {
    document.cookie = `${name}=; Max-Age=0; path=/; SameSite=Lax`
    document.cookie = `${name}=; Max-Age=0; path=/; domain=.${window.location.hostname}; SameSite=Lax`
  }
}

function categoryAccepted(category) {
  return CookieConsent.validConsent() && CookieConsent.acceptedCategory(category)
}

function notifyConsentChange() {
  const analytics = categoryAccepted("analytics")
  const external = categoryAccepted("external")

  setAnalyticsConsent(analytics)
  window.dispatchEvent(new CustomEvent(CONSENT_CHANGED_EVENT, {
    detail: { analytics, external },
  }))
}

export function initializeCookieConsent() {
  if (initializationPromise) return initializationPromise

  removeLegacyIubendaCookies()
  initializationPromise = CookieConsent.run({
    mode: "opt-in",
    revision: 2,
    autoClearCookies: true,
    hideFromBots: true,
    respectGpc: true,
    cookie: {
      name: "sf_cookie_consent",
      expiresAfterDays: 182,
      sameSite: "Lax",
    },
    guiOptions: {
      consentModal: {
        layout: "box wide",
        position: "bottom center",
        equalWeightButtons: true,
      },
      preferencesModal: {
        layout: "box",
        equalWeightButtons: true,
      },
    },
    categories: {
      necessary: {
        enabled: true,
        readOnly: true,
      },
      analytics: {
        autoClear: [{ name: /^_ga/ }],
        services: {
          ga4: {
            label: "Google Analytics 4",
          },
        },
      },
      external: {
        services: {
          google_maps: {
            label: "Google Maps",
          },
        },
      },
    },
    onConsent: notifyConsentChange,
    onChange: notifyConsentChange,
    language: {
      default: "it",
      translations: {
        it: {
          consentModal: {
            title: "Le tue preferenze sulla privacy",
            description: "Usiamo solo cookie tecnici necessari. Con il tuo consenso possiamo attivare statistiche di utilizzo e contenuti esterni come Google Maps. Puoi cambiare scelta in qualsiasi momento.",
            acceptAllBtn: "Accetta tutti",
            acceptNecessaryBtn: "Rifiuta tutti",
            showPreferencesBtn: "Personalizza",
            footer: '<a href="/privacy-policy">Bozza Privacy Policy</a><a href="/cookie-policy">Bozza Cookie Policy</a>',
          },
          preferencesModal: {
            title: "Preferenze cookie",
            acceptAllBtn: "Accetta tutti",
            acceptNecessaryBtn: "Rifiuta tutti",
            savePreferencesBtn: "Salva preferenze",
            closeIconLabel: "Chiudi",
            serviceCounterLabel: "Servizio|Servizi",
            sections: [
              {
                title: "Scelte di consenso",
                description: "Le categorie facoltative sono disattivate per impostazione predefinita. Il sito continua a funzionare anche se le rifiuti.",
              },
              {
                title: "Cookie necessari",
                description: "Memorizzano esclusivamente le preferenze espresse nel banner e sono indispensabili per ricordare la tua scelta.",
                linkedCategory: "necessary",
              },
              {
                title: "Statistiche",
                description: "Google Analytics 4 misura l’utilizzo delle pagine solo dopo il consenso. Non inviamo intenzionalmente dati identificativi nei parametri degli eventi.",
                linkedCategory: "analytics",
              },
              {
                title: "Servizi esterni",
                description: "Google Maps viene caricato solo dopo il consenso e può ricevere dati tecnici dal browser, come l’indirizzo IP.",
                linkedCategory: "external",
              },
              {
                title: "Ulteriori informazioni",
                description: 'Consulta la <a href="/privacy-policy">bozza Privacy Policy</a> e la <a href="/cookie-policy">bozza Cookie Policy</a>.',
              },
            ],
          },
        },
      },
    },
  })

  return initializationPromise
}

export function hasExternalConsent() {
  return categoryAccepted("external")
}

export function showCookiePreferences() {
  CookieConsent.showPreferences()
}
