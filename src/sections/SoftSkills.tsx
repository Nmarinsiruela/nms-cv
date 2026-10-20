import { cv } from '../data/cv'

export function SoftSkills() {
  return (
    <ul className="pills">
      {cv.softSkills.map(({ name, description }) => (
        <li key={name} className="pill" title={description}>
          {name}
        </li>
      ))}
    </ul>
  )
}
