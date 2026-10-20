import { useId, useState } from 'react'
import { TagList } from '../components/TagList'
import { cv } from '../data/cv'
import { formatPeriod } from '../lib/dates'

/** Only the most recent jobs are shown until the earlier ones are expanded. */
const MAX_VISIBLE_JOBS = 2

/** Jobs with more highlights than this start collapsed behind a toggle. */
const MAX_VISIBLE_HIGHLIGHTS = 2

export function Experience() {
  const [showEarlier, setShowEarlier] = useState(false)
  const listId = useId()
  const earlierCount = Math.max(cv.experience.length - MAX_VISIBLE_JOBS, 0)

  return (
    <>
      <ol id={listId} className="timeline">
        {cv.experience.map((job, index) => (
          <li
            key={`${job.company}-${job.start}`}
            className={job.end ? 'timeline-item' : 'timeline-item timeline-item--current'}
            hidden={!showEarlier && index >= MAX_VISIBLE_JOBS}
          >
            <div className="timeline-heading">
              <h3>
                {job.role} <span className="muted">at {job.company}</span>
              </h3>
              <span className="period">{formatPeriod(job.start, job.end)}</span>
            </div>
            {job.location && <p className="timeline-meta">{job.location}</p>}
            {job.summary && <p>{job.summary}</p>}
            <Highlights items={job.highlights} />
            {job.tech && <TagList items={job.tech} />}
          </li>
        ))}
      </ol>
      {earlierCount > 0 && (
        <button
          type="button"
          className="section-toggle"
          aria-expanded={showEarlier}
          aria-controls={listId}
          onClick={() => setShowEarlier((value) => !value)}
        >
          {showEarlier ? 'Hide earlier roles' : `Show earlier roles (${earlierCount})`}
        </button>
      )}
    </>
  )
}

function Highlights({ items }: { items: string[] }) {
  const [expanded, setExpanded] = useState(false)
  const listId = useId()
  const collapsible = items.length > MAX_VISIBLE_HIGHLIGHTS

  return (
    <>
      {collapsible && (
        <button
          type="button"
          className="toggle"
          aria-expanded={expanded}
          aria-controls={listId}
          onClick={() => setExpanded((value) => !value)}
        >
          {expanded ? 'Hide details' : `Show details (${items.length})`}
        </button>
      )}
      <ul id={listId} className="bullets" hidden={collapsible && !expanded}>
        {items.map((highlight) => (
          <li key={highlight}>{highlight}</li>
        ))}
      </ul>
    </>
  )
}
