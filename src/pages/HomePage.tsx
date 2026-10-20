import { ProfileHeader } from '../components/ProfileHeader'
import { Section } from '../components/Section'
import { sections } from '../sections'

export function HomePage() {
  return (
    <>
      <ProfileHeader />
      {sections.map(({ id, title, Component }) => (
        <Section key={id} id={id} title={title}>
          <Component />
        </Section>
      ))}
    </>
  )
}
