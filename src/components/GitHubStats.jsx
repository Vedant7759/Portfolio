import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, BookMarked, GitFork, RefreshCw, Star, Users } from 'lucide-react';
import GithubIcon from './GithubIcon';
import { GITHUB_URL, GITHUB_USER } from '../utils/site';

const CACHE_KEY = `gh-stats-${GITHUB_USER}`;
const CACHE_TTL = 60 * 60 * 1000; // 1 hour — keeps us well under GitHub's 60 req/h limit.

// Common GitHub language colours.
const LANG_COLORS = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  Python: '#3572A5',
  HTML: '#e34c26',
  CSS: '#563d7c',
  'C++': '#f34b7d',
  C: '#555555',
  Java: '#b07219',
  Jupyter: '#DA5B0B',
  'Jupyter Notebook': '#DA5B0B',
  Shell: '#89e051',
  Dart: '#00B4AB',
  Kotlin: '#A97BFF',
  Go: '#00ADD8',
};

const readCache = () => {
  try {
    const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) || 'null');
    if (cached && Date.now() - cached.time < CACHE_TTL) return cached.data;
  } catch {
    /* ignore */
  }
  return null;
};

const fetchStats = async () => {
  const [userRes, reposRes] = await Promise.all([
    fetch(`https://api.github.com/users/${GITHUB_USER}`),
    fetch(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=updated`),
  ]);

  if (!userRes.ok || !reposRes.ok) {
    throw new Error(userRes.status === 403 ? 'rate-limit' : 'failed');
  }

  const user = await userRes.json();
  const repos = (await reposRes.json()).filter((repo) => !repo.fork);

  const languageCounts = repos.reduce((acc, repo) => {
    if (repo.language) acc[repo.language] = (acc[repo.language] || 0) + 1;
    return acc;
  }, {});
  const totalWithLang = Object.values(languageCounts).reduce((a, b) => a + b, 0) || 1;
  const languages = Object.entries(languageCounts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([name, count]) => ({ name, percent: Math.round((count / totalWithLang) * 100) }));

  const data = {
    publicRepos: user.public_repos ?? repos.length,
    followers: user.followers ?? 0,
    stars: repos.reduce((sum, repo) => sum + (repo.stargazers_count || 0), 0),
    forks: repos.reduce((sum, repo) => sum + (repo.forks_count || 0), 0),
    languages,
    recent: repos.slice(0, 4).map((repo) => ({
      name: repo.name,
      description: repo.description,
      url: repo.html_url,
      language: repo.language,
      stars: repo.stargazers_count,
      updated: repo.pushed_at || repo.updated_at,
    })),
  };

  sessionStorage.setItem(CACHE_KEY, JSON.stringify({ time: Date.now(), data }));
  return data;
};

const timeAgo = (iso) => {
  const days = Math.floor((Date.now() - new Date(iso).getTime()) / 86400000);
  if (days < 1) return 'today';
  if (days === 1) return 'yesterday';
  if (days < 30) return `${days} days ago`;
  const months = Math.floor(days / 30);
  if (months < 12) return `${months} mo ago`;
  return `${Math.floor(months / 12)} yr ago`;
};

const GitHubStats = () => {
  const [state, setState] = useState(() => {
    const cached = readCache();
    return cached ? { status: 'ready', data: cached } : { status: 'loading', data: null };
  });

  const load = () => {
    setState((current) => ({ ...current, status: 'loading' }));
    fetchStats()
      .then((data) => setState({ status: 'ready', data }))
      .catch((error) => setState({ status: 'error', data: null, reason: error.message }));
  };

  useEffect(() => {
    if (state.status === 'loading' && !state.data) load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const { status, data } = state;

  const stats = data
    ? [
        { icon: BookMarked, value: data.publicRepos, label: 'Public repos' },
        { icon: Star, value: data.stars, label: 'Stars earned' },
        { icon: GitFork, value: data.forks, label: 'Forks' },
        { icon: Users, value: data.followers, label: 'Followers' },
      ]
    : [];

  return (
    <section id="github" className="section-shell gh-section">
      <div className="section-heading">
        <div className="section-title-backdrop">GITHUB</div>
        <p className="eyebrow">LIVE / GITHUB ACTIVITY</p>
        <h2>What I’m building right now — pulled live from GitHub.</h2>
        <p className="section-description">
          Real-time stats from{' '}
          <a href={GITHUB_URL} target="_blank" rel="noreferrer" className="gh-inline-link">
            @{GITHUB_USER}
          </a>
          , refreshed automatically.
        </p>
      </div>

      {status === 'loading' && !data && (
        <div className="gh-grid" aria-busy="true">
          {[0, 1, 2, 3].map((key) => (
            <div key={key} className="gh-card gh-skeleton" />
          ))}
        </div>
      )}

      {status === 'error' && (
        <div className="gh-card gh-error">
          <GithubIcon size={28} />
          <div>
            <h3>Couldn’t load live GitHub data</h3>
            <p>
              {state.reason === 'rate-limit'
                ? 'GitHub’s public API rate limit was reached. Please try again in a little while.'
                : 'The GitHub API is unreachable right now.'}{' '}
              You can still browse my work directly on GitHub.
            </p>
          </div>
          <div className="gh-error-actions">
            <button type="button" className="project-link" onClick={load}>
              Retry <RefreshCw size={14} />
            </button>
            <a href={GITHUB_URL} target="_blank" rel="noreferrer" className="project-link secondary">
              Open GitHub <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      )}

      {data && (
        <>
          <div className="gh-grid">
            {stats.map(({ icon: Icon, value, label }, index) => (
              <motion.div
                key={label}
                className="gh-card gh-stat"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.07 }}
              >
                <Icon size={18} />
                <strong>{value}</strong>
                <span>{label}</span>
              </motion.div>
            ))}
          </div>

          <div className="gh-lower">
            {data.languages.length > 0 && (
              <div className="gh-card gh-langs">
                <p className="project-label">Top languages</p>
                <div className="gh-lang-bar">
                  {data.languages.map((lang) => (
                    <span
                      key={lang.name}
                      style={{ width: `${lang.percent}%`, background: LANG_COLORS[lang.name] || 'var(--accent)' }}
                      title={`${lang.name} ${lang.percent}%`}
                    />
                  ))}
                </div>
                <ul className="gh-lang-list">
                  {data.languages.map((lang) => (
                    <li key={lang.name}>
                      <i style={{ background: LANG_COLORS[lang.name] || 'var(--accent)' }} />
                      {lang.name}
                      <span>{lang.percent}%</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="gh-repos">
              {data.recent.map((repo) => (
                <a key={repo.name} href={repo.url} target="_blank" rel="noreferrer" className="gh-card gh-repo">
                  <div className="gh-repo-top">
                    <BookMarked size={15} />
                    <strong>{repo.name}</strong>
                    <ArrowUpRight size={15} className="gh-repo-arrow" />
                  </div>
                  <p>{repo.description || 'No description provided.'}</p>
                  <div className="gh-repo-meta">
                    {repo.language && (
                      <span>
                        <i style={{ background: LANG_COLORS[repo.language] || 'var(--accent)' }} />
                        {repo.language}
                      </span>
                    )}
                    <span>
                      <Star size={13} /> {repo.stars}
                    </span>
                    <span>Updated {timeAgo(repo.updated)}</span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </>
      )}

      <a href={GITHUB_URL} target="_blank" rel="noreferrer" className="gh-card gh-chart">
        <p className="project-label">Contribution graph</p>
        <img
          src={`https://ghchart.rshah.org/8b5cf6/${GITHUB_USER}`}
          alt={`${GITHUB_USER} GitHub contribution chart`}
          loading="lazy"
          onError={(event) => {
            event.currentTarget.closest('.gh-chart').style.display = 'none';
          }}
        />
      </a>
    </section>
  );
};

export default GitHubStats;
