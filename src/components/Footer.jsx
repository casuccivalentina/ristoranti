import restaurants from "../data/restaurants";
import DeferredMap from "./DeferredMap";
import { Link } from "react-router-dom";
import { trackEvent } from "../analytics/ga4";
import { showCookiePreferences } from "../privacy/cookieConsent";

export default function Footer() {
  return (
    <footer id="footer" className="border-t border-white/5 mt-16 relative overflow-hidden bg-black/95">
      <div className="absolute bottom-[-25%] left-[-10%] w-[35%] h-[50%] bg-amber-600/5 rounded-full blur-[60px] pointer-events-none" />
      <div className="max-w-4xl mx-auto px-4 md:px-6 py-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h2 className="font-display text-2xl font-bold mb-4 text-gradient inline-block">Scaligera Food</h2>
            <p className="text-gray-400 font-light leading-relaxed max-w-sm text-sm">Due ristoranti e pizzerie a Villafranca di Verona e San Massimo, Verona.</p>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[3px] text-amber-500 mb-4">I nostri ristoranti</h3>
            <div className="flex flex-col gap-3">
              {restaurants.map((restaurant) => (
                <Link key={restaurant.id} to={`/${restaurant.slug}`} className="text-gray-400 hover:text-white hover:translate-x-1 transition-all duration-300 w-fit text-sm">
                  {restaurant.name}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[3px] text-amber-500 mb-4">Contatti</h3>
            <div className="space-y-4 text-gray-400 font-light text-sm">
              <p>Verona, Italia</p>
              <a href="mailto:info@pizzerialagreca.it" onClick={() => trackEvent("email_click", { restaurant: "La Greca" })} className="block hover:text-white transition-colors w-fit">info@pizzerialagreca.it</a>
              <div className="flex flex-col gap-2">
                <a href="tel:+390456304499" onClick={() => trackEvent("phone_click", { restaurant: "La Greca" })} className="hover:text-white transition-colors w-fit"><span className="font-display">La Greca</span> · +39 045 6304499</a>
                <a href="tel:+390458901188" onClick={() => trackEvent("phone_click", { restaurant: "La Vecchia Lira" })} className="hover:text-white transition-colors w-fit"><span className="font-display">La Vecchia Lira</span> · +39 045 8901188</a>
              </div>
            </div>
          </div>
        </div>

        <DeferredMap />

        <div className="border-t border-white/5 mt-8 pt-6 grid grid-cols-1 md:grid-cols-5 gap-4 text-center text-xs text-gray-400 font-light">
          <Link to="/privacy-policy" className="hover:text-white">
            Bozza Privacy Policy
          </Link>

          <Link to="/cookie-policy" className="hover:text-white">
            Bozza Cookie Policy
          </Link>
          <button type="button" onClick={showCookiePreferences} className="hover:text-white">
            Gestisci preferenze cookie
          </button>
          <p>© 2026 La Greca</p>
          <p>VALFIORITA S.R.L. Viale Postumia, 73 - 37069 Villafranca di Verona P.IVA 04975150238 </p>
          <p className="md:col-span-5">Designed By Casucci Valentina</p>
        </div>
      </div>
    </footer>
  );
}
