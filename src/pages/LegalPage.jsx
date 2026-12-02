import { Link } from "react-router-dom"
import SEO from "../components/SEO"
import { legalDocuments } from "../data/legalContent"

export default function LegalPage({ type }) {
  const document = legalDocuments[type]

  return (
    <main className="min-h-screen bg-black/95 px-4 pb-20 pt-28 text-white md:px-6 md:pt-32">
      <SEO
        title={`${document.title} | Scaligera Food`}
        description={document.description}
        path={`/${document.slug}`}
        robots="noindex, follow"
      />

      <article className="mx-auto max-w-3xl">
        <Link to="/" className="text-sm text-amber-300 underline decoration-amber-300/60 underline-offset-4 hover:text-amber-200">
          Torna alla homepage
        </Link>
        <p className="mt-8 text-xs font-medium uppercase tracking-[3px] text-amber-500">Scaligera Food</p>
        <h1 className="mt-3 font-display text-4xl font-semibold md:text-6xl">{document.title}</h1>
        <p className="mt-4 text-sm text-gray-400">Ultimo aggiornamento: {document.updatedAt}</p>
        <p className="mt-8 border-l-2 border-amber-500/70 pl-4 text-sm leading-relaxed text-gray-300 md:text-base">
          <strong className="font-semibold text-amber-300">Bozza non definitiva: non pubblicare in produzione prima della validazione del titolare.</strong>{" "}
          Il documento descrive i servizi effettivamente rilevati nel sito, ma le informazioni indicate come da confermare non costituiscono una dichiarazione automatica di conformità normativa.
        </p>

        <div className="mt-12 space-y-12">
          {document.sections.map((section) => (
            <section key={section.title}>
              <h2 className="font-display text-2xl font-semibold md:text-3xl">{section.title}</h2>
              <div className="mt-4 space-y-4 text-sm font-light leading-7 text-gray-300 md:text-base">
                {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                {section.items && (
                  <ul className="list-disc space-y-2 pl-5">
                    {section.items.map((item) => <li key={item}>{item}</li>)}
                  </ul>
                )}
              </div>
            </section>
          ))}
        </div>
      </article>
    </main>
  )
}
