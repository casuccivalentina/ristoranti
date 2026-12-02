import { useEffect, useRef, useState } from "react"
import { trackEvent } from "../analytics/ga4"
import {
  CONSENT_CHANGED_EVENT,
  hasExternalConsent,
  showCookiePreferences,
} from "../privacy/cookieConsent"

const MAP_URL = "https://www.google.com/maps/d/u/0/embed?mid=16-b_onaBNV8lBaG4iIuMXFroR4wTD5g&ehbc=2E312F"
const DIRECTIONS_URL = "https://www.google.com/maps/search/?api=1&query=Scaligera+Food+Verona"

export default function DeferredMap() {
  const [isVisible, setIsVisible] = useState(false)
  const [consentRequired, setConsentRequired] = useState(false)
  const requestedMap = useRef(false)

  useEffect(() => {
    const syncConsent = (event) => {
      const external = event?.detail?.external ?? hasExternalConsent()

      if (!external) setIsVisible(false)
      if (external && requestedMap.current) {
        setConsentRequired(false)
        setIsVisible(true)
      }
    }

    syncConsent()
    window.addEventListener(CONSENT_CHANGED_EVENT, syncConsent)
    return () => window.removeEventListener(CONSENT_CHANGED_EVENT, syncConsent)
  }, [])

  const handleMapOpen = () => {
    trackEvent("map_open")
    requestedMap.current = true

    if (hasExternalConsent()) {
      setIsVisible(true)
      return
    }

    setConsentRequired(true)
    showCookiePreferences()
  }

  return (
    <div className="mt-10 h-[320px] overflow-hidden rounded-2xl bg-zinc-950 md:h-[420px]">
      {isVisible ? (
        <iframe
          src={MAP_URL}
          title="Mappa dei ristoranti Scaligera Food"
          width="640"
          height="480"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-full w-full border-0"
        />
      ) : (
        <div className="flex h-full flex-col items-center justify-center gap-4 px-6 text-center">
          <p className="max-w-md text-sm leading-relaxed text-gray-300">
            La mappa interattiva viene caricata solo quando serve.
          </p>
          <button
            type="button"
            onClick={handleMapOpen}
            className="rounded-full bg-white px-5 py-3 text-sm font-medium text-black transition-colors hover:bg-amber-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-300"
          >
            Mostra la mappa
          </button>
          {consentRequired && (
            <p className="max-w-md text-xs leading-relaxed text-amber-200">
              Per mostrare la mappa abilita “Servizi esterni” e salva le preferenze.
            </p>
          )}
          <a
            href={DIRECTIONS_URL}
            onClick={() => trackEvent("directions_click")}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-amber-300 underline decoration-amber-300/60 underline-offset-4 hover:text-amber-200"
          >
            Apri direttamente Google Maps
          </a>
        </div>
      )}
    </div>
  )
}
