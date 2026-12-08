import { useEffect, useState } from 'react';
import { FaGithub, FaExternalLinkAlt, FaStar, FaCodeBranch, FaSyncAlt } from 'react-icons/fa';
import { GitHubCalendar } from 'react-github-calendar';
import projects from '../../data/projects.js';
import './Projects.css';

const DEFAULT_USERNAME = 'gowthamkumarratcha';
const SAVED_USERNAME_KEY = 'portfolio-github-user';

function getSavedUsername() {
  const saved = localStorage.getItem(SAVED_USERNAME_KEY);
  // Migrate the previous profile so existing visitors pick up the renamed account.
  if (saved === 'gowtham-32112') {
    localStorage.setItem(SAVED_USERNAME_KEY, DEFAULT_USERNAME);
    return DEFAULT_USERNAME;
  }
  return saved || DEFAULT_USERNAME;
}

function ProjectCard({ project, repo }) {
  const [imgError, setImgError] = useState(false);
  return (
    <article className="project-card">
      {imgError ? <div className="project-card-img project-image-fallback" aria-hidden="true">{project.title}</div> : <img src={project.image} alt={`${project.title} project preview`} className="project-card-img" onError={() => setImgError(true)} />}
      <div className="project-card-body">
        <div className="project-heading-row"><div><p className="project-label">{project.label}</p><h3 className="project-card-title">{project.title}</h3></div>{project.featured && <span className="featured-label">Selected</span>}</div>
        <p className="project-card-desc">{project.description}</p>
        <div className="project-card-stack">{project.stack.map((tech) => <span key={tech} className="badge">{tech}</span>)}</div>
        {repo && <div className="project-live-stats" aria-label="Live GitHub repository stats"><span><FaStar aria-hidden="true" /> {repo.stargazers_count} stars</span><span><FaCodeBranch aria-hidden="true" /> {repo.forks_count} forks</span><span>Updated {new Date(repo.updated_at).toLocaleDateString(undefined, { month: 'short', year: 'numeric' })}</span></div>}
        <div className="project-card-actions">
          <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-primary"><FaGithub aria-hidden="true" /> GitHub <FaExternalLinkAlt aria-hidden="true" /></a>
          <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn-secondary"><FaExternalLinkAlt aria-hidden="true" /> {project.liveLabel || 'Live demo'}</a>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const [username, setUsername] = useState(getSavedUsername);
  const [draftUsername, setDraftUsername] = useState(getSavedUsername);
  const [repositories, setRepositories] = useState([]);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [repositoryError, setRepositoryError] = useState('');
  const [lastUpdated, setLastUpdated] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    const loadGitHub = async () => {
      setLoading(true); setError(''); setRepositoryError('');
      setProfile(null); setRepositories([]); setLastUpdated(null);
      try {
        const headers = { Accept: 'application/vnd.github+json' };
        const [profileResponse, reposResponse] = await Promise.all([
          fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, { headers, signal, cache: 'no-store' }),
          fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated`, { headers, signal, cache: 'no-store' }),
        ]);
        if (profileResponse.status === 404) throw new Error(`GitHub username “${username}” was not found. Check the spelling and try again.`);
        if (profileResponse.status === 403 || reposResponse.status === 403) throw new Error('GitHub has temporarily rate-limited requests from this network. Try again in a minute, or open the profile directly.');
        if (!profileResponse.ok) throw new Error('Could not load this GitHub profile. Try again, or open the profile directly.');
        const nextProfile = await profileResponse.json();
        setProfile(nextProfile);
        setLastUpdated(new Date());
        if (!reposResponse.ok) {
          setRepositories([]);
          setRepositoryError('Profile loaded, but repositories could not be fetched just now. Use Refresh to try again.');
          return;
        }
        const nextRepos = await reposResponse.json();
        if (!Array.isArray(nextRepos)) throw new Error('GitHub returned an unexpected repository response.');
        setRepositories(nextRepos);
      } catch (err) {
        if (err.name === 'AbortError') return;
        setError(err.message === 'Failed to fetch' ? 'Could not reach GitHub. Check your connection and try again.' : (err.message || 'Could not load GitHub data.'));
      } finally { if (!signal.aborted) setLoading(false); }
    };
    loadGitHub();
    return () => controller.abort();
  }, [username, refreshKey]);

  const submitUsername = (event) => {
    event.preventDefault();
    const clean = draftUsername.trim().replace(/^@/, '');
    if (!/^[a-z\d-]{1,39}$/i.test(clean)) { setError('Enter a valid GitHub username.'); return; }
    localStorage.setItem(SAVED_USERNAME_KEY, clean);
    setUsername(clean);
    setRefreshKey((value) => value + 1);
    setDraftUsername(clean);
  };
  const refresh = () => setRefreshKey((value) => value + 1);
  const repoFor = (project) => repositories.find((repo) => project.repositoryName && repo.name.toLowerCase() === project.repositoryName.toLowerCase());

  return (
    <section id="projects" className="projects">
      <div className="projects-container">
        <div className="section-kicker">SELECTED WORK · BUILT TO BE USED</div>
        <h2 className="section-title">Projects</h2>
        <p className="projects-intro">Real problems, thoughtful engineering, and working demos you can explore.</p>
        <div className="projects-grid">{projects.map((project) => <ProjectCard key={project.id} project={project} repo={repoFor(project)} />)}</div>

        <section className="github-activity" aria-labelledby="github-heading">
          <div className="github-topline"><div><div className="section-kicker">OPEN SOURCE</div><h3 id="github-heading">GitHub activity</h3><p>Live profile and repository data, plus a contribution heatmap for the past year.</p></div><a className="github-profile-link" href={`https://github.com/${encodeURIComponent(username.trim())}`} target="_blank" rel="noopener noreferrer"><FaGithub aria-hidden="true" /> View profile <FaExternalLinkAlt aria-hidden="true" /></a></div>
          <form className="github-user-form" onSubmit={submitUsername} aria-busy={loading}>
            <label htmlFor="github-username">GitHub username</label><div className="github-input-row"><input id="github-username" value={draftUsername} onChange={(event) => setDraftUsername(event.target.value)} placeholder="Enter a GitHub username" autoComplete="username" /><button className="btn-primary" type="submit">Load profile</button><button className="github-refresh" type="button" onClick={refresh} aria-label="Refresh GitHub data" title="Refresh GitHub data"><FaSyncAlt aria-hidden="true" /><span>Refresh</span></button></div>
          </form>
          {loading && <p className="github-message" role="status">Connecting to GitHub…</p>}
          {!loading && error && <p className="github-message github-error" role="alert">{error} <button type="button" onClick={refresh}>Try again</button></p>}
          {profile && !error && <>
            <div className="github-summary"><img src={profile.avatar_url} alt="" width="48" height="48" /><div><strong>{profile.name || profile.login}</strong><span>@{profile.login} · {profile.public_repos} public repositories</span></div><div className="github-summary-count"><strong>{profile.followers}</strong><span>followers</span></div></div>
            {lastUpdated && <p className="github-updated">Profile data fetched {lastUpdated.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })}</p>}
            <div className="github-heatmap" role="region" aria-label={`GitHub contribution heatmap for ${profile.login}`}>
              <div className="github-heatmap-heading"><div><h4>Contribution activity</h4><p>Each square is a day. Darker green means more contributions.</p></div><span>Last 12 months</span></div>
              <div className="github-calendar-scroll"><GitHubCalendar key={`${profile.login}-${refreshKey}`} username={profile.login} year="last" colorScheme="light" theme={{ light: ['#edf2ed', '#c3dbc5', '#8dbb91', '#57925e', '#28643d'] }} blockSize={11} blockMargin={4} fontSize={11} showWeekdayLabels={['mon', 'wed', 'fri']} showColorLegend labels={{ totalCount: '{{count}} contributions in the last year', legend: { less: 'Less', more: 'More' } }} errorMessage={`The contribution heatmap for @${profile.login} could not load right now. You can still view the live profile on GitHub.`} /> </div>
            </div>
            <div className="github-repo-list"><h4>Recently updated repositories</h4>{repositoryError && <p className="github-message github-error" role="status">{repositoryError}</p>}{!repositoryError && repositories.length === 0 && <p className="github-message">No public repositories found for this account.</p>}{repositories.slice(0, 4).map((repo) => <a href={repo.html_url} target="_blank" rel="noopener noreferrer" key={repo.id} className="github-repo-row"><span><strong>{repo.name}</strong><small>{repo.description || 'No description provided.'}</small></span><span className="github-repo-meta"><span><FaStar aria-hidden="true" /> {repo.stargazers_count}</span><time dateTime={repo.updated_at}>{new Date(repo.updated_at).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}</time></span></a>)}</div>
          </>}
        </section>
      </div>
    </section>
  );
}
