import restaurants from "../data/restaurants";
import { Link, useLocation } from "react-router-dom";
import { trackEvent } from "../analytics/ga4";
import { showCookiePreferences } from "../privacy/iubendaConsent";

export default function Footer() {
  const { pathname } = useLocation();
  const legal = pathname === "/privacy-policy" || pathname === "/cookie-policy";
  return (
    <footer id="footer" className={`site-footer ${legal ? "site-footer--legal" : ""}`}>
      <div className="footer-inner">
        <div className="footer-grid">
          <div>
            <h2>Scaligera Food</h2>
            <p>Due ristoranti e pizzerie a Villafranca di Verona e San Massimo, Verona.</p>
          </div>
          <div>
            <h3>I nostri ristoranti</h3><div className="footer-links">
              {restaurants.map((restaurant) => (
                <Link key={restaurant.id} to={`/${restaurant.slug}`} aria-label={restaurant.seo.linkLabel}>
                  {restaurant.name}
                </Link>
              ))}
            </div>
          </div>
          <div>
            <h3>Contatti</h3><div className="footer-links">
              <p>Verona, Italia</p>
              <a href="mailto:lagreca@scaligerafood.it" onClick={() => trackEvent("email_click", { restaurant: "La Greca" })}>lagreca@scaligerafood.it</a>
              <a href="tel:+390456304499" onClick={() => trackEvent("phone_click", { restaurant: "La Greca" })}>La Greca · +39 045 6304499</a>
              <a href="tel:+390458901188" onClick={() => trackEvent("phone_click", { restaurant: "La Vecchia Lira" })}>La Vecchia Lira · +39 045 8901188</a>
            </div>
          </div>
        </div>

        <div className="footer-legal">
          <Link to="/privacy-policy" className="hover:text-white">
            Privacy Policy
          </Link>

          <Link to="/cookie-policy" className="hover:text-white">
            Cookie Policy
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
