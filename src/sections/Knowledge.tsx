import { useQuery } from '@tanstack/react-query'
import { githubReposQuery, type GitHubRepo } from '../api/github'
import { TagList } from '../components/TagList'
import { cv } from '../data/cv'

export function Knowledge() {
  return (
    <>
      <dl className="skill-groups">
        {cv.techSkills.map(({ category, items }) => (
          <div key={category} className="skill-group">
            <dt>{category}</dt>
            <dd>
              <TagList items={items} />
            </dd>
          </div>
        ))}
      </dl>
      <GitHubRepos />
    </>
  )
}

function pickRepos(repos: GitHubRepo[], featured: string[], max: number): GitHubRepo[] {
  if (featured.length > 0) {
    return featured
      .map((name) => repos.find((repo) => repo.name.toLowerCase() === name.toLowerCase()))
      .filter((repo): repo is GitHubRepo => repo !== undefined)
  }
  return repos.filter((repo) => !repo.fork && !repo.archived).slice(0, max)
}

function GitHubRepos() {
  const { username, featuredRepos, maxRepos } = cv.github
  const {
    data: repos,
    isPending,
    isError,
    error,
  } = useQuery({
    ...githubReposQuery(username),
    select: (all) => pickRepos(all, featuredRepos, maxRepos),
  })

  return (
    <div className="github">
      <h3>
        Projects on{' '}
        <a href={`https://github.com/${username}`} target="_blank" rel="noreferrer">
          GitHub
        </a>
      </h3>
      {isPending && <p className="muted">Loading repositories…</p>}
      {isError && <p className="muted">Couldn't load repositories ({error.message}).</p>}
      {repos && (
        <ul>
          {repos.map((repo) => (
            <li key={repo.id} className="repo">
              <div className="repo-head">
                <a href={repo.html_url} target="_blank" rel="noreferrer">
                  {repo.name}
                </a>
                <span className="repo-meta muted">
                  {repo.language && <span>{repo.language}</span>}
                  {repo.stargazers_count > 0 && <span>★ {repo.stargazers_count}</span>}
                </span>
              </div>
              {repo.description && <p>{repo.description}</p>}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
