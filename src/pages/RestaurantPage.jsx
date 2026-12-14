import { useRef } from "react"
import { useParams, Link } from "react-router-dom"
import { FaInstagram, FaFacebookF, FaClock, FaPhone, FaMapMarkerAlt, FaChevronLeft, FaChevronRight } from "react-icons/fa"
import restaurants from "../data/restaurants"
import { getRestaurantStructuredData } from "../data/structuredData"
import SEO from "../components/SEO"
import ViewportVideo from "../components/ViewportVideo"
import DeferredMap from "../components/DeferredMap"
import SectionHeading from "../components/SectionHeading"
import { trackEvent } from "../analytics/ga4"

function HeartDoodle({ className = "", pair = false }) {
  return (
    <svg className={`lira-heart-doodle ${className}`.trim()} viewBox="0 0 92 64" aria-hidden="true" focusable="false">
      <path d="M25 51C18 43 6 34 8 21C10 12 20 10 26 18C31 9 43 11 45 21C47 33 35 43 25 51Z" />
      <path className="lira-heart-doodle__echo" d="M25 46C19 39 12 32 13 23C14 17 20 16 25 22C29 16 38 17 39 23C41 32 33 40 25 46Z" />
      {pair && <path className="lira-heart-doodle__small" d="M68 47C64 42 57 37 59 30C60 25 66 24 69 28C72 23 79 25 80 30C81 37 75 43 68 47Z" />}
    </svg>
  )
}

export default function RestaurantPage() {
  const { slug } = useParams()
  const galleryRef = useRef(null)
  const restaurant = restaurants.find((item) => item.slug === slug)
  if (!restaurant) return (
    <main className="not-found"><SEO title="Pagina non trovata | Scaligera Food" description="La pagina richiesta non è disponibile. Torna alla homepage di Scaligera Food." path={`/${slug ?? "404"}`} robots="noindex, nofollow" /><h1>Pagina non trovata</h1><Link to="/" className="button button--primary">Torna alla home</Link></main>
  )
  const isGreca = restaurant.theme === "greca"
  const notes = isGreca
    ? ["Il sapore della brace", "Dal 1997", "Il piacere di stare insieme"]
    : ["Il sapore di casa", "Come una volta", "Da condividere"]
  const bookingHref = `tel:${restaurant.phone.replaceAll(" ", "")}`
  const otherRestaurant = restaurants.find((item) => item.slug !== slug)
  const otherRestaurantImage = otherRestaurant.theme === "greca"
    ? otherRestaurant.gallery[1]
    : (otherRestaurant.homeCardImage ?? otherRestaurant.cardPoster)
  const scrollGallery = (direction) => galleryRef.current?.scrollBy({ left: direction * galleryRef.current.clientWidth * .78, behavior: "smooth" })

  return (
    <main className={`restaurant-page restaurant-page--editorial restaurant-page--${restaurant.theme}`}>
      <SEO title={restaurant.seo.title} description={restaurant.seo.description} path={`/${restaurant.slug}`} image={restaurant.seo.image} imageAlt={restaurant.seo.imageAlt} type="restaurant" structuredData={getRestaurantStructuredData(restaurant)} />
      <section className="restaurant-hero restaurant-hero--editorial">
        <ViewportVideo key={restaurant.video} src={restaurant.video} mobileSrc={restaurant.videoMobile} eager posterPriority primary autoPlay muted loop playsInline poster={restaurant.cardPoster} preload="metadata" aria-hidden="true" />
        <div className="restaurant-hero__shade" />
        <div className="restaurant-hero__content restaurant-hero__content--editorial">
          <h1 className="sr-only">{restaurant.seo.h1}</h1>
          <div className="restaurant-hero__identity">
            <img src={restaurant.logo} alt={restaurant.name} width={isGreca ? 1112 : 726} height={isGreca ? 485 : 385} className="restaurant-hero__logo" />
            <p className="restaurant-hero__category">{restaurant.categoryLabel}</p>
            <p className="restaurant-hero__location">{restaurant.locationLabel}</p>
          </div>
          <div className="restaurant-hero__actions">
            <a href={restaurant.menuPdf} onClick={() => trackEvent("menu_click", { restaurant: restaurant.name })} target="_blank" rel="noopener noreferrer" className="button button--primary">Guarda il menù</a>
            <a href={bookingHref} onClick={() => { trackEvent("booking_click", { restaurant: restaurant.name }); trackEvent("phone_click", { restaurant: restaurant.name }) }} className="button button--outline">Prenota un tavolo</a>
          </div>
          <span className="restaurant-hand-note">{notes[0]}</span>
          {!isGreca && <HeartDoodle className="lira-heart-doodle--hero" pair />}
        </div>
      </section>

      <section className="restaurant-info-section" aria-labelledby="info-title">
        <SectionHeading id="info-title" className="restaurant-section-heading">Orari e contatti</SectionHeading>
        <div className="restaurant-details restaurant-details--editorial">
          <div><FaClock aria-hidden="true" /><div><h3>Orari di apertura</h3><p className="preline">{restaurant.hours}</p></div></div>
          <div><FaPhone aria-hidden="true" /><div><h3>Contatti</h3><div className="restaurant-contact-row"><a href={bookingHref} onClick={() => trackEvent("phone_click", { restaurant: restaurant.name })}>{restaurant.phone}</a><div className="socials">{restaurant.instagram && <a href={restaurant.instagram} onClick={() => trackEvent("social_click", { restaurant: restaurant.name, platform: "instagram" })} target="_blank" rel="noopener noreferrer" aria-label={`${restaurant.name} su Instagram`}><FaInstagram /></a>}{restaurant.facebook && <a href={restaurant.facebook} onClick={() => trackEvent("social_click", { restaurant: restaurant.name, platform: "facebook" })} target="_blank" rel="noopener noreferrer" aria-label={`${restaurant.name} su Facebook`}><FaFacebookF /></a>}</div></div></div></div>
          <div><FaMapMarkerAlt aria-hidden="true" /><div><h3>Dove siamo</h3><address>{restaurant.address}</address><a href={restaurant.mapsUrl} onClick={() => trackEvent("directions_click", { restaurant: restaurant.name })} target="_blank" rel="noopener noreferrer">Indicazioni stradali</a></div></div>
        </div>
      </section>

      <section className="restaurant-story restaurant-story--editorial" aria-labelledby="story-title">
        <div className="story-copy story-copy--editorial">
          <SectionHeading id="story-title" className="restaurant-section-heading">La nostra storia</SectionHeading>
          <h3>{restaurant.localHeading}</h3>
          <p>{restaurant.homeDescription}</p>
          <span className="editorial-underline" aria-hidden="true" />
          {!isGreca && <HeartDoodle className="lira-heart-doodle--story" pair />}
        </div>
        <div className="editorial-collage">
          <figure className="editorial-collage__main"><img src={restaurant.locationImage} alt={`Ambiente di ${restaurant.name}`} loading="lazy" decoding="async" /></figure>
          <figure className="editorial-collage__accent"><img src={restaurant.gallery[0]} alt={restaurant.galleryAlt[0]} loading="lazy" decoding="async" /></figure>
          <span className="editorial-collage__note">{notes[1]} <b aria-hidden="true">↘</b></span>
          {!isGreca && <HeartDoodle className="lira-heart-doodle--collage" pair />}
        </div>
      </section>

      {restaurant.storyVideo && <section className="story-film story-film--editorial"><ViewportVideo src={restaurant.storyVideo} mobileSrc={restaurant.storyVideoMobile} autoPlay muted loop playsInline poster={restaurant.cardPoster} preload="metadata" aria-hidden="true" /><div><p>{restaurant.storyText}</p><span>{notes[2]}</span></div>{!isGreca && <HeartDoodle className="lira-heart-doodle--film" />}</section>}

      <section className="media-gallery media-gallery--editorial" aria-labelledby="gallery-title">
        <header><SectionHeading id="gallery-title" className="restaurant-section-heading">Momenti da gustare</SectionHeading><div className="gallery-controls"><button type="button" onClick={() => scrollGallery(-1)} aria-label="Foto precedente"><FaChevronLeft /></button><button type="button" onClick={() => scrollGallery(1)} aria-label="Foto successiva"><FaChevronRight /></button></div></header>
        <div className="media-gallery__track" ref={galleryRef}>{restaurant.gallery.map((image, index) => <figure key={image}><img src={image} alt={restaurant.galleryAlt[index]} loading="lazy" decoding="async" /></figure>)}</div>
      </section>

      <section className="restaurant-map-section" aria-labelledby="map-title"><SectionHeading id="map-title" className="restaurant-section-heading">Come raggiungerci</SectionHeading><DeferredMap restaurant={restaurant} /></section>
      <section className="other-restaurant-section" aria-labelledby="other-restaurant-title">
        <SectionHeading id="other-restaurant-title" className="restaurant-section-heading">Scopri anche</SectionHeading>
        <article className={`other-restaurant-card other-restaurant-card--${otherRestaurant.theme}`} aria-label={`Scopri ${otherRestaurant.name}`}>
          <div className="other-restaurant-card__visual"><img className="other-restaurant-card__photo" src={otherRestaurantImage} alt="" loading="lazy" decoding="async" /></div>
          <div className="other-restaurant-card__content">
            <h2 className="other-restaurant-card__logo"><img src={otherRestaurant.logo} alt={otherRestaurant.name} width={otherRestaurant.theme === "greca" ? 1112 : 726} height={otherRestaurant.theme === "greca" ? 485 : 385} /></h2>
            <p className="other-restaurant-card__location">{otherRestaurant.locationLabel}</p>
            <span className="other-restaurant-card__divider" aria-hidden="true" />
            <Link to={`/${otherRestaurant.slug}`} aria-label={`Scopri ${otherRestaurant.seo.linkLabel}`} onClick={() => trackEvent("restaurant_select", { restaurant: otherRestaurant.name, source: "discover_also" })} className="button button--primary">Scopri il ristorante <span aria-hidden="true">→</span></Link>
          </div>
        </article>
      </section>
    </main>
  )
}
