import { useEffect } from "react"
import "vanilla-cookieconsent/dist/cookieconsent.css"
import { initializeCookieConsent } from "../privacy/cookieConsent"

export default function PrivacyManager() {
  useEffect(() => {
    initializeCookieConsent()
  }, [])

  return null
}
