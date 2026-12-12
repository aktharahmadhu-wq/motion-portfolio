import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  ArrowUpRight,
  Code2,
  ExternalLink,
  FolderGit2,
  GitBranch,
  Github,
  RefreshCw,
  Star,
} from 'lucide-react';
import SectionHeader from './SectionHeader';

const CACHE_KEY = 'akthar_github_activity_cache_v1';
const CACHE_TTL_MS = 5 * 60 * 1000;

function extractUsername(githubUrl) {
  if (!githubUrl) return 'aktharahmadhu-wq';
  try {
    const u = new URL(githubUrl);
    const segment = u.pathname.replace(/^\/+|\/+$/g, '').split('/')[0];
    return segment || 'aktharahmadhu-wq';
  } catch {
    return 'aktharahmadhu-wq';
  }
}

function formatDate(iso) {
  if (!iso) return '';
  try {
    return new Date(iso).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  } catch {
    return '';
  }
}

function describeEvent(ev) {
  const repo = ev.repo?.name?.split('/')[1] || ev.repo?.name || 'repository';
  switch (ev.type) {
    case 'PushEvent': {
      const count = ev.payload?.size || ev.payload?.commits?.length || 1;
      return `Pushed ${count} commit${count > 1 ? 's' : ''} to ${repo}`;
    }
    case 'CreateEvent':
      return `Created ${ev.payload?.ref_type || 'repository'} in ${repo}`;
    case 'WatchEvent':
      return `Starred ${ev.repo?.name || repo}`;
    case 'ForkEvent':
      return `Forked ${ev.repo?.name || repo}`;
    case 'PullRequestEvent':
      return `Pull request ${ev.payload?.action || 'updated'} in ${repo}`;
    default:
      return `Activity in ${repo}`;
  }
}

export default function GitHubActivitySection({ profile }) {
  const username = extractUsername(profile?.github);
  const profileUrl = profile?.github || `https://github.com/${username}`;

  const [state, setState] = useState({
    loading: true,
    error: false,
    user: null,
    repos: [],
    events: [],
    fromCache: false,
  });

  const loadGitHubData = async (forceRefresh = false) => {
    if (!forceRefresh) {
      try {
        const cachedRaw = sessionStorage.getItem(CACHE_KEY);
        if (cachedRaw) {
          const cached = JSON.parse(cachedRaw);
          if (
            cached?.username === username &&
            Date.now() - cached.timestamp < CACHE_TTL_MS
          ) {
            setState({
              loading: false,
              error: false,
              user: cached.user,
              repos: cached.repos || [],
              events: cached.events || [],
              fromCache: true,
            });
            return;
          }
        }
      } catch {
        // Ignore session cache errors
      }
    }

    setState((prev) => ({ ...prev, loading: true, error: false }));
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 7000);

    try {
      const headers = { Accept: 'application/vnd.github+json' };
      const [userRes, reposRes, eventsRes] = await Promise.all([
        fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
          headers,
          signal: controller.signal,
        }),
        fetch(
          `https://api.github.com/users/${encodeURIComponent(
            username
          )}/repos?sort=updated&per_page=9`,
          { headers, signal: controller.signal }
        ),
        fetch(
          `https://api.github.com/users/${encodeURIComponent(
            username
          )}/events/public?per_page=6`,
          { headers, signal: controller.signal }
        ).catch(() => null),
      ]);

      if (!userRes.ok || !reposRes.ok) {
        throw new Error(`GitHub API returned ${userRes.status}/${reposRes.status}`);
      }

      const user = await userRes.json();
      const reposRaw = await reposRes.json();
      const repos = Array.isArray(reposRaw)
        ? reposRaw.filter((r) => !r.private).slice(0, 6)
        : [];
      const eventsRaw =
        eventsRes && eventsRes.ok ? await eventsRes.json().catch(() => []) : [];
      const events = Array.isArray(eventsRaw) ? eventsRaw.slice(0, 5) : [];

      try {
        sessionStorage.setItem(
          CACHE_KEY,
          JSON.stringify({
            username,
            timestamp: Date.now(),
            user,
            repos,
            events,
          })
        );
      } catch {
        // Ignore quota errors
      }

      setState({
        loading: false,
        error: false,
        user,
        repos,
        events,
        fromCache: false,
      });
    } catch {
      setState((prev) => ({
        ...prev,
        loading: false,
        error: true,
      }));
    } finally {
      clearTimeout(timer);
    }
  };

  useEffect(() => {
    loadGitHubData(false);
  }, [username]);

  return (
    <section
      id="github"
      className="relative z-10 py-24 sm:py-28 px-4 sm:px-6 lg:px-8 border-t border-[#D4AF37]/10"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeader
          number="06B"
          eyebrow="Open Source & Code"
          title="GitHub"
          accent="Repositories & Activity"
          subtitle="Live public repositories, programming languages, and recent activity synchronized via GitHub's official REST API."
          rightSlot={
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => loadGitHubData(true)}
                aria-label="Refresh GitHub activity"
                className="inline-flex items-center gap-1.5 rounded-full editorial-panel px-3.5 py-2 text-xs font-medium text-[#A0A0A0] hover:text-[#F5D76E] hover:border-[#D4AF37]/50 transition-all cursor-pointer"
              >
                <RefreshCw
                  className={`h-3.5 w-3.5 text-[#D4AF37] ${
                    state.loading ? 'animate-spin' : ''
                  }`}
                />
                <span>Refresh</span>
              </button>
              <a
                href={profileUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#C59B27] via-[#F5D76E] to-[#D4AF37] px-4 py-2 text-xs font-bold text-[#050505] shadow-[0_0_20px_rgba(212,175,55,0.28)]"
              >
                <Github className="h-3.5 w-3.5" />
                <span>@{username}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          }
        />

        {/* Profile Overview Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="luxury-glass-strong rounded-3xl p-6 sm:p-7 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-6"
        >
          <div className="flex items-center gap-4">
            {state.user?.avatar_url ? (
              <img
                src={state.user.avatar_url}
                alt={`${username} GitHub avatar`}
                loading="lazy"
                className="h-14 w-14 rounded-2xl border border-[#D4AF37]/45 bg-[#101010] object-cover shrink-0"
              />
            ) : (
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#D4AF37]/45 bg-[#D4AF37]/10 text-[#F5D76E]">
                <Github className="h-7 w-7" />
              </span>
            )}
            <div className="min-w-0">
              <p className="font-mono text-[11px] uppercase tracking-widest text-[#D4AF37]">
                GitHub Engineering Profile
              </p>
              <h3 className="mt-0.5 font-display text-lg sm:text-xl font-bold text-[#F5F5F5] truncate">
                {state.user?.name || profile?.name || 'P.K. Akthar Ahmadhu'}
              </h3>
              <p className="mt-0.5 text-xs sm:text-sm text-[#A0A0A0] line-clamp-2">
                {state.user?.bio ||
                  `Public repositories & engineering builds at github.com/${username}`}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            {typeof state.user?.public_repos === 'number' && (
              <div className="rounded-2xl border border-[#D4AF37]/25 bg-[#101010]/90 px-4 py-2.5 text-center">
                <p className="font-display text-xl font-bold text-[#F5D76E]">
                  {state.user.public_repos}
                </p>
                <p className="text-[10px] font-mono uppercase tracking-wider text-[#A0A0A0]">
                  Public Repos
                </p>
              </div>
            )}
            {typeof state.user?.followers === 'number' && (
              <div className="rounded-2xl border border-[#D4AF37]/25 bg-[#101010]/90 px-4 py-2.5 text-center">
                <p className="font-display text-xl font-bold text-[#F5F5F5]">
                  {state.user.followers}
                </p>
                <p className="text-[10px] font-mono uppercase tracking-wider text-[#A0A0A0]">
                  Followers
                </p>
              </div>
            )}
            <a
              href={profileUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/40 bg-[#101010] px-4 py-2.5 text-xs font-semibold text-[#F5D76E] hover:bg-[#D4AF37] hover:text-[#050505] transition-colors"
            >
              <span>View Profile</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </motion.div>

        {/* Loading State */}
        {state.loading && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-44 rounded-2xl border border-[#D4AF37]/15 bg-[#0A0A0A]/80 p-6 animate-pulse"
              >
                <div className="h-4 w-1/2 rounded bg-white/10" />
                <div className="mt-4 h-3 w-5/6 rounded bg-white/5" />
                <div className="mt-2 h-3 w-2/3 rounded bg-white/5" />
              </div>
            ))}
          </div>
        )}

        {/* Graceful API Error / Rate-Limit Fallback */}
        {!state.loading && state.error && (
          <div className="rounded-3xl border border-[#D4AF37]/25 bg-[#0A0A0A]/90 p-7 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="font-display text-base sm:text-lg font-bold text-[#F5F5F5]">
                Live GitHub API feed is temporarily unavailable
              </p>
              <p className="mt-1 text-xs sm:text-sm text-[#A0A0A0]">
                Public repository metadata could not be retrieved right now (offline
                environment or API rate limit). You can open the live GitHub
                profile directly.
              </p>
            </div>
            <a
              href={profileUrl}
              target="_blank"
              rel="noreferrer"
              className="shrink-0 inline-flex items-center gap-2 rounded-full border border-[#D4AF37]/45 bg-[#101010] px-5 py-2.5 text-xs font-semibold text-[#F5D76E] hover:bg-[#D4AF37] hover:text-[#050505] transition-colors"
            >
              <Github className="h-4 w-4" />
              <span>Open github.com/{username}</span>
            </a>
          </div>
        )}

        {/* Live Public Repositories Grid */}
        {!state.loading && !state.error && (
          <div className="space-y-8">
            {state.repos.length > 0 ? (
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {state.repos.map((repo, idx) => (
                  <motion.a
                    key={repo.id}
                    href={repo.html_url}
                    target="_blank"
                    rel="noreferrer"
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.12 }}
                    transition={{ duration: 0.4, delay: idx * 0.04 }}
                    className="group luxury-glass-strong rounded-2xl p-5 sm:p-6 hover:border-[#F5D76E]/65 hover:-translate-y-0.5 transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#F5D76E]">
                          <FolderGit2 className="h-4 w-4" />
                        </span>
                        <ArrowUpRight className="h-4 w-4 text-[#A0A0A0] group-hover:text-[#F5D76E] transition-colors" />
                      </div>

                      <h4 className="mt-4 font-display text-base sm:text-lg font-bold text-[#F5F5F5] group-hover:text-[#F5D76E] transition-colors truncate">
                        {repo.name}
                      </h4>
                      <p className="mt-2 text-xs sm:text-sm text-[#A0A0A0] leading-relaxed line-clamp-2">
                        {repo.description ||
                          'Public repository on GitHub — click to inspect code and documentation.'}
                      </p>
                    </div>

                    <div className="mt-5 pt-3 border-t border-[#D4AF37]/15 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[#A0A0A0]">
                      <div className="flex items-center gap-3">
                        {repo.language && (
                          <span className="inline-flex items-center gap-1.5 text-[#E6C76A]">
                            <Code2 className="h-3.5 w-3.5 text-[#D4AF37]" />
                            {repo.language}
                          </span>
                        )}
                        {repo.stargazers_count > 0 && (
                          <span className="inline-flex items-center gap-1">
                            <Star className="h-3 w-3 text-[#D4AF37]" />
                            {repo.stargazers_count}
                          </span>
                        )}
                        {repo.forks_count > 0 && (
                          <span className="inline-flex items-center gap-1">
                            <GitBranch className="h-3 w-3 text-[#D4AF37]" />
                            {repo.forks_count}
                          </span>
                        )}
                      </div>
                      {repo.updated_at && (
                        <span>Updated {formatDate(repo.updated_at)}</span>
                      )}
                    </div>
                  </motion.a>
                ))}
              </div>
            ) : (
              <div className="rounded-3xl border border-[#D4AF37]/20 bg-[#0A0A0A]/85 p-8 text-center">
                <p className="text-sm text-[#A0A0A0]">
                  No public repositories returned yet for{' '}
                  <span className="text-[#F5D76E] font-mono">@{username}</span>.
                </p>
              </div>
            )}

            {/* Recent Public Contribution Activity (Shown only when events reliably available) */}
            {state.events.length > 0 && (
              <div className="rounded-2xl border border-[#D4AF37]/20 bg-[#090909]/90 p-5 sm:p-6">
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#F5D76E] mb-4">
                  <Activity className="h-4 w-4 text-[#D4AF37]" />
                  <span>Recent Public Activity</span>
                </div>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {state.events.map((ev) => (
                    <div
                      key={ev.id}
                      className="rounded-xl border border-[#D4AF37]/15 bg-[#101010]/85 px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs"
                    >
                      <span className="text-[#F5F5F5] truncate">
                        {describeEvent(ev)}
                      </span>
                      <span className="text-[10px] font-mono text-[#A0A0A0] shrink-0">
                        {formatDate(ev.created_at)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
