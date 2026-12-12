import { getAllRepos, getDomain } from "@/lib/github";

export const dynamic = "force-dynamic";

export default async function Home() {
  let repos: Awaited<ReturnType<typeof getAllRepos>> = [];
  let loadError: string | null = null;
  try {
    repos = await getAllRepos();
  } catch (e) {
    loadError = e instanceof Error ? e.message : String(e);
  }

  const byDomain: Record<string, typeof repos> = {};
  for (const r of repos) {
    const d = getDomain(r);
    (byDomain[d] ??= []).push(r);
  }

  return (
    <main className="max-w-7xl mx-auto px-4 py-12">
      <header className="mb-12">
        <h1 className="text-4xl font-bold mb-2">FMF Ecosystem</h1>
        <p className="text-zinc-400 text-lg">
          {repos.length} repos — {repos.filter((r) => !r.private).length} públicos,{" "}
          {repos.filter((r) => r.private).length} privados
        </p>
      </header>

      {loadError && (
        <div className="border border-amber-700 bg-amber-950/40 text-amber-300 rounded-lg p-4 mb-8">
          No se pudo cargar el ecosistema desde GitHub: {loadError}
        </div>
      )}

      {Object.entries(byDomain)
        .sort(([, a], [, b]) => b.length - a.length)
        .map(([domain, items]) => (
          <section key={domain} className="mb-10">
            <h2 className="text-2xl font-semibold mb-4 text-emerald-400">
              {domain} <span className="text-zinc-500 text-lg">({items.length})</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {items
                .sort((a, b) => b.pushedAt.localeCompare(a.pushedAt))
                .map((r) => (
                  <a
                    key={r.name}
                    href={`/projects/${r.name}`}
                    className="block border border-zinc-800 rounded-lg p-4 hover:border-emerald-700 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium truncate">{r.name}</span>
                      <span className="text-xs bg-zinc-800 px-2 py-0.5 rounded">
                        {r.language}
                      </span>
                    </div>
                    {r.description && (
                      <p className="text-sm text-zinc-400 line-clamp-2">{r.description}</p>
                    )}
                    <div className="flex items-center gap-3 mt-2 text-xs text-zinc-500">
                      <span>⭐ {r.stars}</span>
                      <span>🔄 {r.pushedAt.slice(0, 10)}</span>
                      {r.private && <span className="text-amber-500">🔒</span>}
                    </div>
                  </a>
                ))}
            </div>
          </section>
        ))}
    </main>
  );
}
