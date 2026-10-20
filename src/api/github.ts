import { queryOptions } from '@tanstack/react-query'

export interface GitHubRepo {
  id: number
  name: string
  description: string | null
  html_url: string
  homepage: string | null
  language: string | null
  stargazers_count: number
  fork: boolean
  archived: boolean
  pushed_at: string
}

export function githubReposQuery(username: string) {
  return queryOptions({
    queryKey: ['github', 'repos', username],
    queryFn: async (): Promise<GitHubRepo[]> => {
      const res = await fetch(
        `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=pushed`,
      )
      if (!res.ok) throw new Error(`GitHub API responded with ${res.status}`)
      return res.json()
    },
  })
}
