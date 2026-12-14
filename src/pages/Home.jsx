import { Link } from "react-router-dom"
import restaurants from "../data/restaurants"
import { websiteStructuredData } from "../data/structuredData"
import SEO from "../components/SEO"
import DeferredMap from "../components/DeferredMap"
import SectionHeading from "../components/SectionHeading"
import { trackEvent } from "../analytics/ga4"

export default function Home() {
  return (
    <main className="home-page">
      <SEO title="Scaligera Food | Ristoranti a Verona e Villafranca" description="Scopri La Greca a Villafranca di Verona e La Vecchia Lira a San Massimo: due ristoranti e pizzerie nel Veronese. Consulta i menu e prenota." path="/" image="/og/scaligera-food.jpg" imageAlt="Specialità di Scaligera Food a Verona e Villafranca di Verona" structuredData={websiteStructuredData} />
      <section className="home-intro">
        <SectionHeading as="h1">I nostri ristoranti</SectionHeading>
      </section>
      <section id="ristoranti" className="restaurant-cards" aria-label="I nostri ristoranti">
        {restaurants.map((restaurant) => (
          <article key={restaurant.id} className={`restaurant-card restaurant-card--${restaurant.theme}`}>
            <div className="restaurant-card__visual"><img src={restaurant.homeCardImage ?? restaurant.cardPoster} alt="" decoding="async" /></div>
            <div className="restaurant-card__content">
              <h2 className="restaurant-card__logo"><img src={restaurant.logo} alt={restaurant.name} width={restaurant.theme === "greca" ? 1112 : 726} height={restaurant.theme === "greca" ? 485 : 385} decoding="async" /></h2>
              <p className="eyebrow">{restaurant.locationLabel}</p>
              <span className="restaurant-card__divider" aria-hidden="true" />
              <p className="restaurant-card__category">{restaurant.categoryLabel}</p>
              <p className="restaurant-card__description restaurant-card__description--desktop">{restaurant.homeDescription}</p>
              <p className="restaurant-card__description restaurant-card__description--mobile">{restaurant.mobileDescription}</p>
              <Link to={`/${restaurant.slug}`} aria-label={`Scopri ${restaurant.seo.linkLabel}`} onClick={() => trackEvent("restaurant_select", { restaurant: restaurant.name })} className="button button--primary">Scopri il ristorante <span aria-hidden="true">→</span></Link>
            </div>
          </article>
        ))}
      </section>
      <section className="locations-section">
        <header><SectionHeading>La buona cucina, vicino a te.</SectionHeading><p>Ti aspettiamo a Verona e Villafranca.</p></header>
        <div className="maps-grid">{restaurants.map((restaurant) => <DeferredMap key={restaurant.id} restaurant={restaurant} />)}</div>
      </section>
    </main>
  )
}
