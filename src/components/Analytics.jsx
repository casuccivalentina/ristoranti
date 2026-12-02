import { useEffect } from "react"
import { useLocation } from "react-router-dom"
import {
  setAnalyticsPage,
  startConsentAwareAnalytics,
} from "../analytics/ga4"

export default function Analytics() {
  const location = useLocation()

  useEffect(() => startConsentAwareAnalytics(), [])

  useEffect(() => {
    setAnalyticsPage({
      key: location.key,
      pathname: location.pathname,
    })
  }, [location.key, location.pathname])

  return null
}
