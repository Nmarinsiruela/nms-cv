import { cv } from '../data/cv'

/** Lists longer than this take a full row and flow into columns. */
const WIDE_LIST_LENGTH = 3

export function Extra() {
  return (
    <ul className="extra">
      {cv.extra.map(({ icon, title, content }) => {
        const wide = Array.isArray(content) && content.length > WIDE_LIST_LENGTH
        return (
          <li key={title} className={wide ? 'extra-tile extra-tile--wide' : 'extra-tile'}>
            <span className="extra-icon" aria-hidden="true">
              {icon}
            </span>
            <div>
              <h3 className="extra-title">{title}</h3>
              {Array.isArray(content) ? (
                <ul className="extra-list">
                  {content.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : (
                <p>{content}</p>
              )}
            </div>
          </li>
        )
      })}
    </ul>
  )
}
