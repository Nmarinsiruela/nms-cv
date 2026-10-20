import { Link } from '@tanstack/react-router'

export function NotFoundPage() {
  return (
    <div className="not-found">
      <h1>Page not found</h1>
      <Link to="/">Back to the CV</Link>
    </div>
  )
}
