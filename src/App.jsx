import { lazy, Suspense } from "react"
import { BrowserRouter, Routes, Route } from "react-router-dom"

import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import Analytics from "./components/Analytics"
import PrivacyManager from "./components/PrivacyManager"

const Home = lazy(() => import("./pages/Home"))
const RestaurantPage = lazy(() => import("./pages/RestaurantPage"))
const LegalPage = lazy(() => import("./pages/LegalPage"))

export default function App() {
  return (
    <BrowserRouter>

      <Analytics />
      <PrivacyManager />

      <div className="bg-black text-white min-h-screen">

        <Navbar />

        <Suspense fallback={<main className="min-h-screen bg-black" />}>
          <Routes>

            <Route
              path="/"
              element={<Home />}
            />

            <Route
              path="/privacy-policy"
              element={<LegalPage type="privacy" />}
            />

            <Route
              path="/cookie-policy"
              element={<LegalPage type="cookie" />}
            />

            <Route
              path="/:slug"
              element={<RestaurantPage />}
            />

          </Routes>
        </Suspense>

        <Footer />

      </div>

    </BrowserRouter>
  )
}
