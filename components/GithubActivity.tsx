const USERNAME = "denzkie09";
const API = "https://api.github.com";

type GhUser = { public_repos: number; followers: number; html_url: string };
type GhRepo = {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  pushed_at: string;
  fork: boolean;
};
type GhEvent = {
  type: string;
  payload?: { size?: number; commits?: unknown[] };
};

async function gh<T>(path: string): Promise<T | null> {
  try {
    const headers: Record<string, string> = {
      Accept: "application/vnd.github+json",
    };
    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }
    const res = await fetch(`${API}${path}`, {
      headers,
      next: { revalidate: 7200 },
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

export default async function GithubActivity() {
  const [user, repos, events] = await Promise.all([
    gh<GhUser>(`/users/${USERNAME}`),
    gh<GhRepo[]>(`/users/${USERNAME}/repos?sort=pushed&per_page=8`),
    gh<GhEvent[]>(`/users/${USERNAME}/events/public?per_page=30`),
  ]);

  if (!user) {
    return (
      <div className="rounded-xl border border-border bg-surface p-6 font-mono text-sm text-muted">
        GitHub activity is unavailable right now.
      </div>
    );
  }

  const pushes = (events ?? []).filter((e) => e.type === "PushEvent");
  const commitCount = pushes.reduce(
    (sum, e) => sum + (e.payload?.size ?? e.payload?.commits?.length ?? 0),
    0
  );
  const recentRepos = (repos ?? []).filter((r) => !r.fork).slice(0, 4);

  const stats = [
    { label: "Public repos", value: user.public_repos },
    { label: "Followers", value: user.followers },
    { label: "Recent pushes", value: pushes.length },
    { label: "Recent commits", value: commitCount },
  ];

  return (
    <div className="overflow-hidden rounded-xl border border-border bg-surface">
      <div className="flex items-center justify-between border-b border-border px-4 py-2 font-mono text-xs text-muted">
        <span>github-activity</span>
        <a
          href={user.html_url}
          target="_blank"
          rel="noopener noreferrer"
          className="transition-colors hover:text-primary-light"
        >
          @{USERNAME}
        </a>
      </div>

      <div className="grid grid-cols-2 gap-px bg-border sm:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="bg-surface p-5">
            <p className="text-3xl font-bold text-primary-light">{s.value}</p>
            <p className="mt-1 font-mono text-xs text-muted">{s.label}</p>
          </div>
        ))}
      </div>

      {recentRepos.length > 0 && (
        <ul className="divide-y divide-border border-t border-border">
          {recentRepos.map((repo) => (
            <li key={repo.id}>
              <a
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 px-4 py-3 transition-colors hover:bg-surface-2"
              >
                <div className="min-w-0">
                  <p className="truncate font-mono text-sm">{repo.name}</p>
                  {repo.description && (
                    <p className="truncate text-xs text-muted">
                      {repo.description}
                    </p>
                  )}
                </div>
                <div className="shrink-0 text-right font-mono text-xs text-muted">
                  {repo.language && (
                    <p className="text-primary-light">{repo.language}</p>
                  )}
                  <p>pushed {formatDate(repo.pushed_at)}</p>
                </div>
              </a>
            </li>
          ))}
        </ul>
      )}

      <p className="border-t border-border px-4 py-2 font-mono text-xs text-muted">
        Public activity only. Refreshed every 2 hours.
      </p>
    </div>
  );
}