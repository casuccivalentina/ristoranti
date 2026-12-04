import { Link, useLocation } from "react-router-dom"

export default function Navbar() {
  const { pathname } = useLocation()
  const legal = pathname === "/privacy-policy" || pathname === "/cookie-policy"
  const isHome = pathname === "/"

  const scrollToContacts = (event) => {
    event.preventDefault()
    document.getElementById("footer")?.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  return (
    <header className={`site-header ${legal ? "site-header--legal" : ""}`}>
      <nav className="site-nav" aria-label="Navigazione principale">
        <Link to="/" className="brand">Scaligera Food</Link>
        {isHome ? (
          <a href="#footer" className="site-nav__action" onClick={scrollToContacts}>Contatti</a>
        ) : (
          <Link to="/" className="site-nav__action">Home</Link>
        )}
      </nav>
    </header>
  )
}
