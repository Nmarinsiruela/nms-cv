import { cv } from '../data/cv'

export function ProfileHeader() {
  const { name, title, summary, location, email, phone, links } = cv.profile

  return (
    <header className="profile">
      <h1 className="profile-name">{name}</h1>
      <p className="profile-title">{title}</p>
      <p className="profile-summary">{summary}</p>
      <ul className="contact-list">
        {location && <li className="muted">{location}</li>}
        {email && (
          <li>
            <a href={`mailto:${email}`}>{email}</a>
          </li>
        )}
        {phone && (
          <li>
            <a href={`tel:${phone.replace(/\s+/g, '')}`}>{phone}</a>
          </li>
        )}
        {links.map(({ label, url }) => (
          <li key={url}>
            <a href={url} target="_blank" rel="noreferrer">
              {label}
            </a>
          </li>
        ))}
      </ul>
    </header>
  )
}
