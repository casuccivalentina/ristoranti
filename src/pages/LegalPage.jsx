import { Link } from "react-router-dom"
import SEO from "../components/SEO"
import { legalDocuments } from "../data/legalContent"

export default function LegalPage({ type }) {
  const document = legalDocuments[type]

  return (
    <main className="legal-page">
      <SEO
        title={`${document.title} | Scaligera Food`}
        description={document.description}
        path={`/${document.slug}`}
        robots="noindex, follow"
      />

      <article>
        <Link to="/" className="legal-back">
          Torna alla homepage
        </Link>
        <h1>{document.title}</h1>
        <p className="legal-updated">Ultimo aggiornamento: {document.updatedAt}</p>
        <p className="legal-intro">
          Il documento descrive i servizi e i trattamenti effettivamente rilevati nel sito. Le limitazioni tecniche e gli aspetti soggetti alle condizioni dei fornitori sono indicati nelle rispettive sezioni.
        </p>

        <div className="legal-sections">
          {document.sections.map((section) => (
            <details key={section.title}>
              <summary>{section.title}</summary>
              <div className="legal-section__content">
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.items && (
                  <ul className="list-disc space-y-2 pl-5">
                    {section.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                )}
              </div>
            </details>
          ))}
        </div>
      </article>
    </main>
  )
}
