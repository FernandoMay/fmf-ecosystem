const GITHUB_USER = "FernandoMay";
const GITHUB_API = "https://api.github.com";

export interface Repo {
  name: string;
  description: string;
  language: string;
  private: boolean;
  fork: boolean;
  pushedAt: string;
  updatedAt: string;
  url: string;
  topics: string[];
  stars: number;
  forks: number;
}

export interface RepoDetail extends Repo {
  readme: string;
  license: string | null;
  size: number;
  openIssues: number;
}

export async function getAllRepos(): Promise<Repo[]> {
  const all: Repo[] = [];
  let page = 1;
  while (true) {
    const res = await fetch(
      `${GITHUB_API}/users/${GITHUB_USER}/repos?per_page=100&page=${page}&sort=pushed`,
      { next: { revalidate: 3600 } }
    );
    if (!res.ok) break;
    const data = await res.json();
    if (data.length === 0) break;
    all.push(
      ...data.map((r: any) => ({
        name: r.name,
        description: r.description || "",
        language: r.language || "Unknown",
        private: r.private,
        fork: r.fork,
        pushedAt: r.pushed_at,
        updatedAt: r.updated_at,
        url: r.html_url,
        topics: r.topics || [],
        stars: r.stargazers_count,
        forks: r.forks_count,
      }))
    );
    page++;
  }
  return all;
}

export async function getRepo(name: string): Promise<RepoDetail | null> {
  const res = await fetch(`${GITHUB_API}/repos/${GITHUB_USER}/${name}`, {
    next: { revalidate: 3600 },
  });
  if (!res.ok) return null;
  const r = await res.json();

  const readmeRes = await fetch(
    `${GITHUB_API}/repos/${GITHUB_USER}/${name}/readme`,
    { headers: { Accept: "application/vnd.github.v3.raw" } }
  );
  const readme = readmeRes.ok ? await readmeRes.text() : "";

  return {
    name: r.name,
    description: r.description || "",
    language: r.language || "Unknown",
    private: r.private,
    fork: r.fork,
    pushedAt: r.pushed_at,
    updatedAt: r.updated_at,
    url: r.html_url,
    topics: r.topics || [],
    stars: r.stargazers_count,
    forks: r.forks_count,
    readme,
    license: r.license?.spdx_id || null,
    size: r.size,
    openIssues: r.open_issues_count,
  };
}

export function getDomain(repo: Repo): string {
  const kw: Record<string, string[]> = {
    Web3: ["savia", "ethernal", "gems", "nexus", "luna", "G2048", "soroban", "solana", "realfi", "chain", "defi", "depin", "smart-contract", "greenremit", "ghostprotocol", "chainguardai", "pacific", "vibepay", "feedthefuture", "trustcause", "stella"],
    Fintech: ["bitquest", "aimeal", "finlink", "pagos", "payment", "nexuspay", "vibepay"],
    "AI/ML": ["mirror", "sentinelx", "class-companion", "cogn", "machine-learning", "challenge", "hackfranc", "newslttr"],
    Mobile: ["rescue", "hackathon", "mxhacks", "tusk", "slushbuster", "hypesneakers", "foodcommerce", "spotify", "moovies", "motion", "livink", "livproducts", "coffemate", "tikitiki", "estore", "blocworkouts", "flutter-pos", "ghmedic", "cemare", "travel", "quizz", "graphql", "unsplash", "pizza", "plane", "cycle", "animals", "greenery", "voda", "taxonomy", "firemaps"],
    Backend: ["civia", "d-mentor", "fcstn", "chp", "gin", "gogin", "gotcp", "goempleados", "apiOne", "lumen", "micronaut", "terrenos", "socketlab", "newslttr", "videogames", "lambda", "loanmanagement", "tcore", "tcorp"],
    Web: ["mirailand", "miraiweb", "nxt", "bitquest", "belvo", "aegis", "alebrige", "ecosystem", "gear", "iw", "rocket", "tailwind", "polihacks", "citymind", "retroid"],
    Gaming: ["G2048", "snakey", "UFO", "adivina", "dogs", "celebrity", "runrun"],
    iOS: ["swiftie", "desserts", "sweatershop", "calima", "carlweathers", "pruebaqualtop", "favoritoslinio", "tuskios"],
    Android: ["countries", "carlweathers", "rescueM", "moviles", "flutter-pos", "empleados"],
    Research: ["papers", "cogn", "machine-learning", "dijkstra", "teocom", "pwmdfa", "graphicsql"],
    IoT: ["supply", "feedthefuture", "greenremit"],
    Healthcare: ["saludmaterna", "saludmujerrural", "dignacare360", "ghmedic"],
  };
  const n = repo.name.toLowerCase();
  for (const [domain, keywords] of Object.entries(kw)) {
    if (keywords.some((k) => n.includes(k))) return domain;
  }
  return "Other";
}
