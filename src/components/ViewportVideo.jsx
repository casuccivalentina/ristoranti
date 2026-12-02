import { useEffect, useRef, useState } from "react"

export default function ViewportVideo({
  src,
  eager = false,
  posterPriority = false,
  className,
  poster,
  ...props
}) {
  const videoRef = useRef(null)
  const [isNearViewport, setIsNearViewport] = useState(eager)
  const [posterLoaded, setPosterLoaded] = useState(false)
  const [canPlay, setCanPlay] = useState(false)
  const [reduceMotion, setReduceMotion] = useState(false)
  const shouldLoad = posterLoaded && isNearViewport && !reduceMotion

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)")
    const updatePreference = () => setReduceMotion(mediaQuery.matches)

    updatePreference()
    if (mediaQuery.addEventListener) {
      mediaQuery.addEventListener("change", updatePreference)
      return () => mediaQuery.removeEventListener("change", updatePreference)
    }

    mediaQuery.addListener(updatePreference)
    return () => mediaQuery.removeListener(updatePreference)
  }, [])

  useEffect(() => {
    if (eager) return undefined

    const video = videoRef.current
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsNearViewport(entry.isIntersecting)
      },
      { rootMargin: "200px 0px", threshold: 0.01 },
    )

    observer.observe(video)
    return () => observer.disconnect()
  }, [eager])

  useEffect(() => {
    const video = videoRef.current

    if (shouldLoad) {
      video.load()
      video.play().catch(() => {})
    } else {
      video.pause()
    }
  }, [shouldLoad])

  return (
    <>
      <img
        src={poster}
        alt=""
        aria-hidden="true"
        loading={posterPriority ? "eager" : "lazy"}
        fetchPriority={posterPriority ? "high" : "auto"}
        decoding={posterPriority ? "sync" : "async"}
        className={className}
        onLoad={() => setPosterLoaded(true)}
      />
      <video
        ref={videoRef}
        preload="none"
        className={className}
        onCanPlay={() => setCanPlay(true)}
        style={{ opacity: canPlay && !reduceMotion ? 1 : 0 }}
        {...props}
      >
        {shouldLoad && <source src={src} type="video/mp4" />}
      </video>
    </>
  )
}
