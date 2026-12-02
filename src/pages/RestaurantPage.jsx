import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import restaurants from "../data/restaurants";
import { getRestaurantStructuredData } from "../data/structuredData";
import { FaInstagram, FaFacebookF, FaTiktok } from "react-icons/fa";
import SEO from "../components/SEO";
import ViewportVideo from "../components/ViewportVideo";
import { trackEvent } from "../analytics/ga4";

export default function RestaurantPage() {
  const { slug } = useParams();
  const [accepted, setAccepted] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  const restaurant = restaurants.find((r) => r.slug === slug);

  const getWhatsAppUrl = () =>
    `https://wa.me/${restaurant.whatsapp}?text=${encodeURIComponent(
      `Ciao, vorrei prenotare un tavolo da ${restaurant.name}`
    )}`

  const handleWhatsAppClick = async () => {

    if (!accepted) {
      alert("Devi accettare il consenso privacy.")
      return
    }

    trackEvent("booking_click", { restaurant: restaurant.name })
    trackEvent("whatsapp_click", { restaurant: restaurant.name })
    window.open(getWhatsAppUrl(), "_blank")
  }

  if (!restaurant) {
    return (
      <main className="min-h-screen bg-black/95 text-white flex flex-col gap-5 items-center justify-center px-6 text-center">
        <SEO
          title="Pagina non trovata | Scaligera Food"
          description="La pagina richiesta non è disponibile. Torna alla homepage di Scaligera Food."
          path={`/${slug ?? "404"}`}
          robots="noindex, nofollow"
        />
        <h1 className="font-display text-4xl font-semibold">Pagina non trovata</h1>
        <Link to="/" className="rounded-full bg-white px-5 py-3 text-sm font-medium text-black">Torna alla home</Link>
      </main>
    );
  }

  const structuredData = getRestaurantStructuredData(restaurant);

  return (
    <main className="bg-black/95 text-white overflow-hidden">
      <SEO
        title={restaurant.seo.title}
        description={restaurant.seo.description}
        path={`/${restaurant.slug}`}
        image={restaurant.seo.image}
        imageAlt={restaurant.seo.imageAlt}
        type="restaurant"
        structuredData={structuredData}
      />
      {/* Hero */}
      <section className="relative h-[65vh] md:h-[75vh] flex items-end animate-fade-in rounded-b-2xl overflow-hidden mx-2 md:mx-4 mt-2">
        <ViewportVideo
          key={restaurant.video}
          src={restaurant.video}
          mobileSrc={restaurant.videoMobile}
          eager
          posterPriority
          primary
          autoPlay
          muted
          loop
          playsInline
          poster={restaurant.cardPoster ?? restaurant.gallery?.[0]}
          preload="metadata"
          className="absolute inset-0 w-full h-full object-cover bg-black"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        <Link to="/" className="glass-panel absolute top-4 left-4 z-20 px-4 py-2 rounded-full text-xs font-medium hover:bg-white/10 transition-colors">
          ← Home
        </Link>
        <div className="relative z-10 flex w-full animate-slide-up items-end justify-between gap-4 p-4 md:p-6">
          <div>
            <p className="uppercase tracking-[3px] text-amber-500 font-medium text-xs mb-2">
              {restaurant.locationLabel}
            </p>
            <h1 className="text-hero-mobile text-hero-desktop font-semibold leading-tight tracking-tight mb-2">
              {restaurant.name}
            </h1>
            <p className="font-display text-sm md:text-lg text-gray-300 font-light leading-relaxed max-w-md">
              {restaurant.categoryLabel}
            </p>
          </div>

          {(restaurant.instagram || restaurant.facebook || restaurant.tiktok) && (
            <div className="mb-7 flex shrink-0 items-center gap-4 text-xl md:mb-9 md:text-2xl">
              {restaurant.instagram && <a href={restaurant.instagram} onClick={() => trackEvent("social_click", { restaurant: restaurant.name, social_platform: "instagram" })} target="_blank" rel="noopener noreferrer" aria-label={`${restaurant.name} su Instagram`} className="text-white/75 transition-colors hover:text-amber-400"><FaInstagram /></a>}
              {restaurant.facebook && <a href={restaurant.facebook} onClick={() => trackEvent("social_click", { restaurant: restaurant.name, social_platform: "facebook" })} target="_blank" rel="noopener noreferrer" aria-label={`${restaurant.name} su Facebook`} className="text-white/75 transition-colors hover:text-amber-400"><FaFacebookF /></a>}
              {restaurant.tiktok && <a href={restaurant.tiktok} onClick={() => trackEvent("social_click", { restaurant: restaurant.name, social_platform: "tiktok" })} target="_blank" rel="noopener noreferrer" aria-label={`${restaurant.name} su TikTok`} className="text-white/75 transition-colors hover:text-amber-400"><FaTiktok /></a>}
            </div>
          )}
        </div>
      </section>

      {/* Quick Info */}
      <section className="px-4 md:px-6 py-8 max-w-4xl mx-auto">
        <div className="flex flex-col gap-6">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-semibold leading-tight md:text-3xl">
              {restaurant.localHeading}
            </h2>
            <p className="mt-3 text-sm font-light leading-relaxed text-gray-300 md:text-base">
              {restaurant.localDescription}
            </p>
          </div>
          <div>
            <p className="uppercase tracking-[3px] text-amber-400 font-medium text-xs mb-2">Contatti</p>
            <a href={`tel:${restaurant.phone}`} onClick={() => trackEvent("phone_click", { restaurant: restaurant.name })} className="text-xl md:text-2xl font-medium leading-tight hover:text-amber-400 transition-colors">
              {restaurant.phone}
            </a>
          </div>
          <div>
            <p className="uppercase tracking-[3px] text-amber-400 font-medium text-xs mb-2">Orari</p>
            {restaurant.temporaryClosure && (
              <p className="rounded-xl border border-red-500/50 bg-red-600 px-4 py-4 text-sm font-semibold text-white shadow-lg shadow-red-950/30">
                {restaurant.temporaryClosure}
              </p>
            )}
            {!restaurant.temporaryClosure && (
              <p className="text-sm whitespace-pre-line leading-relaxed font-light text-gray-300">{restaurant.hours}</p>
            )}
          </div>
          <div className="flex flex-col gap-4">
            {restaurant.whatsapp ? (
              <div className="bg-black/20 p-4 rounded-2xl border border-white/5">

              <label className="flex items-start gap-3 text-xs text-gray-400 leading-relaxed cursor-pointer mb-5">

                <input
                  type="checkbox"
                  checked={accepted}
                  onChange={() => setAccepted(!accepted)}
                  className="mt-1 accent-green-500"
                />

                <span>
                  Accetto di essere ricontattato tramite WhatsApp
                  per promozioni, eventi e comunicazioni commerciali.
                </span>

              </label>

              <button
                onClick={handleWhatsAppClick}
                className={`block w-full text-center py-4 rounded-full font-semibold text-base transition-all duration-300 ${
                  accepted
                    ? "bg-green-500 text-white hover:bg-green-400"
                    : "bg-green-500/40 text-white/70"
                }`}
              >
                Prenota su WhatsApp
              </button>

            </div>
            ) : (
              <a href={`tel:${restaurant.phone}`} onClick={() => { trackEvent("booking_click", { restaurant: restaurant.name }); trackEvent("phone_click", { restaurant: restaurant.name }); }} className="bg-white text-black text-center py-3 rounded-full font-medium text-sm transition-all duration-300 hover:scale-105">
                Chiama ora
              </a>
            )}
            <a
              href={restaurant.menuPdf}
              onClick={() => trackEvent("menu_click", { restaurant: restaurant.name })}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center py-3 rounded-full text-xl border border-amber-500 text-white transition-all duration-300 hover:bg-white hover:text-black font-medium"
            >
              Guarda il menu
            </a>
          </div>
        </div>
      </section>

      {/* Location */}

{/* Location */}

<section className="px-4 md:px-6 py-8 max-w-4xl mx-auto">

  <div className="bg-black/20 rounded-2xl overflow-hidden border border-white/5">

    <div className="flex">

      {/* TESTO */}

      <div className="w-[60%] p-5 flex flex-col justify-center">

        <p className="uppercase tracking-[3px] text-amber-500 font-medium text-xs mb-2">
          Location
        </p>

        <h2 className="text-sm md:text-lg font-medium mb-4">
          {restaurant.address}
        </h2>

        <a
          href={restaurant.mapsUrl}
          onClick={() => trackEvent("directions_click", { restaurant: restaurant.name })}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-white text-black py-2 px-4 rounded-full font-medium text-xs md:text-sm w-fit"
        >
          Apri Google Maps
        </a>

      </div>

      {/* FOTO */}

      <div className="w-[40%]">

        <img
          src={restaurant.locationImage}
          alt={`Sede del ristorante ${restaurant.name} a ${restaurant.locationLabel}`}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover brightness-50"
        />

      </div>

    </div>

  </div>

</section>

      {/* STORY VIDEO */}

      {restaurant.storyVideo && (

        <section className="py-6">

          <div className="relative h-[70vh] overflow-hidden">

            {/* VIDEO */}

          <ViewportVideo
            key={restaurant.storyVideo}
            src={restaurant.storyVideo}
            mobileSrc={restaurant.storyVideoMobile}
            autoPlay
            muted
            loop
            playsInline
            poster={restaurant.cardPoster ?? restaurant.gallery?.[0]}
            preload="metadata"
            className="absolute inset-0 w-full h-full object-cover bg-black brightness-50"
            aria-hidden="true"
          />

          {/* OVERLAY */}

          <div className="absolute inset-0 bg-black/45" />

          {/* CONTENT */}

          <div className="relative z-10 h-full flex items-end px-6 pb-10">

            <div className="max-w-md">

              <p className="uppercase tracking-[3px] text-amber-400 text-xs mb-4">
                Experience
              </p>

              <h2 className="font-display text-3xl md:text-5xl font-semibold leading-tight text-white">
                {restaurant.storyText}
              </h2>

            </div>

          </div>

        </div>

      </section>

    )}

     {/* Specialità */}
      <section className="px-4 md:px-6 pt-8 pb-3 max-w-4xl mx-auto">
        <div className="mb-3">
          <p className="uppercase tracking-[3px] text-amber-500 font-medium text-xs mb-2">Signature</p>
          <h2 className="font-display text-center text-title-mobile text-title-desktop font-semibold">Specialità</h2>
        </div>
        <div className="flex flex-col items-center gap-1">
          {restaurant.menu.map((item, index) => (
            <div key={index} className="flex items-center gap-2 px-1 py-0.5">
              <span className="text-amber-400 font-medium text-[8px]">0{index + 1}</span>
              <span className="text-[8px] font-medium uppercase tracking-[1.5px] text-white/80">{item}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery */}
      {restaurant.gallery && (
        <section className="px-4 md:px-6 pt-3 pb-8 max-w-4xl mx-auto">
          <p className="uppercase tracking-[3px] text-amber-500 font-medium text-xs mb-4">Galleria</p>
          <div className="grid auto-rows-[72px] grid-cols-6 grid-flow-dense overflow-hidden sm:auto-rows-[100px] md:auto-rows-[120px]">
            {restaurant.gallery.map((img, index) => (
              <img
                key={index}
                src={img}
                alt={restaurant.galleryAlt?.[index] ?? `Specialità di ${restaurant.name} a ${restaurant.locationLabel}`}
                loading={index === 0 ? "eager" : "lazy"}
                decoding="async"
                className={`h-full w-full object-cover brightness-50 ${
                  restaurant.gallery.length === 2
                    ? index === 0
                      ? "col-span-4 row-span-3"
                      : "col-span-2 row-span-3"
                    : [
                        "col-span-4 row-span-4",
                        "col-span-2 row-span-2",
                        "col-span-2 row-span-2",
                        "col-span-6 row-span-2",
                      ][index % 4]
                }`}
              />
            ))}
          </div>
        </section>
      )}

      {/* Other Restaurants */}
      <section className="py-12 px-4 md:px-6 max-w-4xl mx-auto">
        <div className="mb-6 text-center">
          <p className="uppercase tracking-[3px] text-amber-500 font-medium text-xs mb-2">Discover</p>
          <h2 className="font-display text-title-mobile text-title-desktop font-semibold">Esplora anche</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {restaurants.filter((r) => r.slug !== slug).map((r) => (
            <Link key={r.id} to={`/${r.slug}`} className="group relative h-40 md:h-48 rounded-xl overflow-hidden block">
              <ViewportVideo
                key={r.video}
                src={r.video}
                mobileSrc={r.videoMobile}
                autoPlay
                muted
                loop
                playsInline
                poster={r.cardPoster ?? r.gallery?.[0]}
                preload="metadata"
                className="absolute inset-0 w-full h-full object-cover bg-black brightness-50"
                aria-hidden="true"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
              <div className="relative z-10 h-full flex items-end p-4">
                <div>
                  <p className="font-display uppercase tracking-[3px] text-amber-400 font-medium text-xs mb-1">{r.description}</p>
                  <h3 className="text-lg md:text-xl font-semibold">{r.name}</h3>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
