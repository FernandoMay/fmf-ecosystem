import { getRepo } from "@/lib/github";
import Link from "next/link";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function ProjectPage({ params }: { params: Promise<{ name: string }> }) {
  const { name } = await params;
  const repo = await getRepo(name);
  if (!repo) notFound();

  return (
    <main className="max-w-4xl mx-auto px-4 py-12">
      <Link href="/" className="text-emerald-400 hover:underline mb-6 inline-block">
        ← Volver
      </Link>

      <header className="mb-8">
        <h1 className="text-3xl font-bold mb-2">{repo.name}</h1>
        <div className="flex flex-wrap gap-3 text-sm">
          <span className="bg-zinc-800 px-3 py-1 rounded">{repo.language}</span>
          <span>⭐ {repo.stars}</span>
          <span>⑂ {repo.forks}</span>
          <span>📦 {repo.size} KB</span>
          {repo.license && <span>📄 {repo.license}</span>}
          {repo.private && <span className="text-amber-500">🔒 Privado</span>}
          <span>🔄 {repo.pushedAt.slice(0, 10)}</span>
        </div>
      </header>

      {repo.description && (
        <p className="text-zinc-300 mb-6 text-lg">{repo.description}</p>
      )}

      <div className="flex gap-3 mb-8">
        <a
          href={repo.url}
          target="_blank"
          className="bg-emerald-600 hover:bg-emerald-700 px-4 py-2 rounded-lg font-medium transition-colors"
        >
          Ver en GitHub ↗
        </a>
      </div>

      <section className="border border-zinc-800 rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-4">README</h2>
        {repo.readme ? (
          <pre className="text-sm text-zinc-300 whitespace-pre-wrap font-sans leading-relaxed">
            {repo.readme.slice(0, 5000)}
            {repo.readme.length > 5000 && "\n\n...(truncado)"}
          </pre>
        ) : (
          <p className="text-zinc-500">Sin README</p>
        )}
      </section>
    </main>
  );
}
