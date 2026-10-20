import { cv } from '../data/cv'

export function Hobbies() {
  return (
    <ul className="pills">
      {cv.hobbies.map(({ icon, name, description }) => (
        <li key={name} className="pill" title={description}>
          <span aria-hidden="true">{icon}</span> {name}
        </li>
      ))}
    </ul>
  )
}
