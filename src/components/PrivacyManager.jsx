import { useEffect } from "react"
import { initializeIubendaConsent } from "../privacy/iubendaConsent"

export default function PrivacyManager() {
  useEffect(() => {
    return initializeIubendaConsent()
  }, [])

  return null
}
