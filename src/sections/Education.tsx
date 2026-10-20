import { cv } from '../data/cv'
import { formatPeriod } from '../lib/dates'

export function Education() {
  return (
    <ol className="timeline">
      {cv.education.map((entry) => (
        <li key={`${entry.institution}-${entry.degree}`} className="timeline-item">
          <div className="timeline-heading">
            <h3>
              {entry.degree} <span className="muted">at {entry.institution}</span>
            </h3>
            <span className="period">{formatPeriod(entry.start, entry.end)}</span>
          </div>
          {entry.location && <p className="timeline-meta">{entry.location}</p>}
          {entry.notes && (
            <ul className="bullets">
              {entry.notes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ol>
  )
}
