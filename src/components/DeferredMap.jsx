import { useEffect, useRef, useState } from "react"
import { trackEvent } from "../analytics/ga4"
import { CONSENT_CHANGED_EVENT, hasExternalConsent, showCookiePreferences } from "../privacy/iubendaConsent"

const MAP_PRECONNECT_ORIGINS = ["https://www.google.com", "https://maps.gstatic.com"]
const MAP_PRECONNECT_ATTRIBUTE = "data-scaligera-map-preconnect"

function syncMapPreconnect(enabled) {
  if (!enabled) {
    document.head.querySelectorAll(`link[${MAP_PRECONNECT_ATTRIBUTE}]`).forEach((link) => link.remove())
    return
  }

  for (const origin of MAP_PRECONNECT_ORIGINS) {
    if (document.head.querySelector(`link[${MAP_PRECONNECT_ATTRIBUTE}][href="${origin}"]`)) continue
    const link = document.createElement("link")
    link.rel = "preconnect"
    link.href = origin
    link.crossOrigin = "anonymous"
    link.setAttribute(MAP_PRECONNECT_ATTRIBUTE, "")
    document.head.append(link)
  }
}

export default function DeferredMap({ restaurant }) {
  const [isVisible, setIsVisible] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [consentRequired, setConsentRequired] = useState(false)
  const hasLoadedRef = useRef(false)

  useEffect(() => {
    const syncConsent = (event) => {
      const external = event?.detail?.external ?? hasExternalConsent()
      syncMapPreconnect(external)
      if (!external) {
        hasLoadedRef.current = false
        setIsLoading(false)
        setIsVisible(false)
        return
      }
      setConsentRequired(false)
      setIsLoading(!hasLoadedRef.current)
      setIsVisible(true)
    }
    syncConsent()
    window.addEventListener(CONSENT_CHANGED_EVENT, syncConsent)
    return () => window.removeEventListener(CONSENT_CHANGED_EVENT, syncConsent)
  }, [])
  const handleMapOpen = () => {
    trackEvent("map_open", { restaurant: restaurant.name })
    if (hasExternalConsent()) {
      syncMapPreconnect(true)
      setIsLoading(!hasLoadedRef.current)
      return setIsVisible(true)
    }
    setConsentRequired(true)
    showCookiePreferences()
  }
  const handleMapLoad = () => {
    hasLoadedRef.current = true
    setIsLoading(false)
  }

  return (
    <article className="map-card">
      <div className="map-card__heading"><p>{restaurant.locationLabel}</p><h3>{restaurant.name}</h3></div>
      {isVisible ? <div className={`map-card__embed${isLoading ? " is-loading" : " is-ready"}`}>
        {isLoading && <div className="map-card__loading" role="status" aria-live="polite"><span className="map-card__spinner" aria-hidden="true" />Caricamento mappa…</div>}
        <iframe src={restaurant.mapEmbedUrl} title={`Mappa di ${restaurant.name}`} width="640" height="360" loading="lazy" referrerPolicy="no-referrer-when-downgrade" onLoad={handleMapLoad} />
      </div> : (
        <div className="map-placeholder">
          <p>La mappa è disponibile dopo il consenso ai servizi esterni.</p>
          <button type="button" className="button button--primary" onClick={handleMapOpen}>Abilita la mappa</button>
          {consentRequired && <p>Abilita “Servizi esterni” e salva le preferenze.</p>}
          <a href={restaurant.mapsUrl} onClick={() => trackEvent("directions_click", { restaurant: restaurant.name })} target="_blank" rel="noopener noreferrer">Apri Google Maps</a>
        </div>
      )}
    </article>
  )
}
