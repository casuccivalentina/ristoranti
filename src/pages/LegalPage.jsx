import { useEffect } from "react"
import { Link } from "react-router-dom"
import SEO from "../components/SEO"
import { iubendaPolicies } from "../data/iubendaPolicies"

export default function LegalPage({ type }) {
  const policy = iubendaPolicies[type]
  useEffect(() => {
    const previousScript = document.getElementById("iubenda-policy-embed")
    previousScript?.remove()

    const script = document.createElement("script")
    script.id = "iubenda-policy-embed"
    script.src = "https://cdn.iubenda.com/iubenda.js"
    script.async = true
    document.body.append(script)

    return () => script.remove()
  }, [type])

  return (
    <main className="legal-page">
      <SEO
        title={`${policy.title} | Scaligera Food`}
        description={policy.description}
        path={`/${policy.slug}`}
        robots="noindex, follow"
      />

      <article>
        <Link to="/" className="legal-back">
          Torna alla homepage
        </Link>
        <h1>{policy.title}</h1>
        <p className="legal-intro">
          L’informativa ufficiale è gestita e aggiornata tramite iubenda.
        </p>
        <a href={policy.url} className="iubenda-white iubenda-embed legal-policy-link" title={policy.title}>
          Apri {policy.title}
        </a>
        <noscript><p><a href={policy.url}>Consulta {policy.title} su iubenda</a></p></noscript>
      </article>
    </main>
  )
}
