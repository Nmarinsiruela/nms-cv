import type { ComponentType } from 'react'
import { Education } from './Education'
import { Experience } from './Experience'
import { Extra } from './Extra'
import { Hobbies } from './Hobbies'
import { Knowledge } from './Knowledge'
import { SoftSkills } from './SoftSkills'

export interface SectionDef {
  id: string
  title: string
  Component: ComponentType
}

/** Page order and navigation. Reorder, rename or remove sections here. */
export const sections: SectionDef[] = [
  { id: 'skills', title: 'Skills', Component: SoftSkills },
  { id: 'experience', title: 'Experience', Component: Experience },
  { id: 'knowledge', title: 'Knowledge', Component: Knowledge },
  { id: 'hobbies', title: 'Hobbies', Component: Hobbies },
  { id: 'education', title: 'Education', Component: Education },
  { id: 'extra', title: 'More', Component: Extra },
]
