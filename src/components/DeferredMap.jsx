import { useEffect, useState } from "react"
import { trackEvent } from "../analytics/ga4"
import { CONSENT_CHANGED_EVENT, hasExternalConsent, showCookiePreferences } from "../privacy/cookieConsent"

export default function DeferredMap({ restaurant }) {
  const [isVisible, setIsVisible] = useState(false)
  const [consentRequired, setConsentRequired] = useState(false)
  useEffect(() => {
    const syncConsent = (event) => {
      const external = event?.detail?.external ?? hasExternalConsent()
      if (!external) {
        setIsVisible(false)
        return
      }
      setConsentRequired(false)
      setIsVisible(true)
    }
    syncConsent()
    window.addEventListener(CONSENT_CHANGED_EVENT, syncConsent)
    return () => window.removeEventListener(CONSENT_CHANGED_EVENT, syncConsent)
  }, [])
  const handleMapOpen = () => {
    trackEvent("map_open", { restaurant: restaurant.name })
    if (hasExternalConsent()) return setIsVisible(true)
    setConsentRequired(true)
    showCookiePreferences()
  }
  return (
    <article className="map-card">
      <div className="map-card__heading"><p>{restaurant.locationLabel}</p><h3>{restaurant.name}</h3></div>
      {isVisible ? <iframe src={restaurant.mapEmbedUrl} title={`Mappa di ${restaurant.name}`} width="640" height="360" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /> : (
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
