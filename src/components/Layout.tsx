import { Link, Outlet } from '@tanstack/react-router'
import { cv } from '../data/cv'
import { sections } from '../sections'

const currentYear = new Date().getFullYear()

export function Layout() {
  return (
    <>
      <header className="site-header">
        <nav className="container nav" aria-label="Sections">
          <ul className="nav-links">
            {sections.map(({ id, title }) => (
              <li key={id}>
                <Link to="/" hash={id}>
                  {title}
                </Link>
              </li>
            ))}
          </ul>
          <button type="button" className="button" onClick={() => window.print()}>
            Print / PDF
          </button>
        </nav>
      </header>
      <main className="container">
        <Outlet />
      </main>
      <footer className="container site-footer">
        © {currentYear} {cv.profile.name}
      </footer>
    </>
  )
}
