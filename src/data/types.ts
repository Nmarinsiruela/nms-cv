/** Dates are written as "YYYY-MM" (or "YYYY"). Leave `end` empty for "Present". */
export type YearMonth = string

export interface ContactLink {
  label: string
  url: string
}

export interface Profile {
  name: string
  title: string
  summary: string
  location?: string
  email?: string
  phone?: string
  links: ContactLink[]
}

export interface SoftSkill {
  name: string
  description?: string
}

export interface Hobby {
  icon: string
  name: string
  description?: string
}

export interface Job {
  company: string
  role: string
  location?: string
  start: YearMonth
  end?: YearMonth
  summary?: string
  highlights: string[]
  tech?: string[]
}

export interface SkillGroup {
  category: string
  items: string[]
}

export interface GitHubConfig {
  username: string
  /** Repo names to show, in order. If empty, the most recently updated repos are shown. */
  featuredRepos: string[]
  maxRepos: number
}

export interface EducationEntry {
  institution: string
  degree: string
  location?: string
  start?: YearMonth
  end?: YearMonth
  notes?: string[]
}

export interface ExtraItem {
  icon: string
  title: string
  /** A single line, or a list of entries. */
  content: string | string[]
}

export interface CV {
  profile: Profile
  softSkills: SoftSkill[]
  experience: Job[]
  techSkills: SkillGroup[]
  github: GitHubConfig
  education: EducationEntry[]
  hobbies: Hobby[]
  extra: ExtraItem[]
}
