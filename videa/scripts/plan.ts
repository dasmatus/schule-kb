// bun scripts/plan.ts [T16 E J …]    vypíše JSON s kódmi videí, ktoré má postaviť CI (.github/workflows/videa.yml)
// S kódmi alebo písmenami predmetov vyberie práve tie. Bez nich vyberie videá, ktoré na GitHube
// nemajú platný artefakt z vetvy main, čoskoro im vyprší, alebo sa odvtedy zmenil ich .yml.
// Nepotrebuje bun install. Čaká GITHUB_TOKEN a GITHUB_REPOSITORY.
import { readdirSync } from 'node:fs';
import { join } from 'node:path';

const NAJVIAC = 250; // GitHub povolí 256 úloh v jednom behu
/** Artefakt žije 90 dní. Keď mu ostávajú menej než 2, je to jeho 89. deň a video sa postaví znova. */
const REZERVA = 2 * 24 * 3600e3;

export type Artefakt = {
  name: string; expired: boolean; created_at: string; expires_at: string;
  workflow_run: { repository_id: number; head_repository_id: number; head_branch: string; head_sha: string } | null;
};

/** `zmenene(sha)` vráti kódy tém, ktorých .yml sa od commitu zmenil, alebo null, ak ten commit už neexistuje. */
export function naPostavenie(temy: string[], artefakty: Artefakt[], teraz: number, zmenene: (sha: string) => Set<string> | null): string[] {
  const posledny = new Map<string, Artefakt>();
  for (const a of artefakty) {
    const r = a.workflow_run;
    // Ukážky z pull requestov a forkov sa nerátajú.
    if (a.expired || !a.name.endsWith('.mp4') || r?.head_branch !== 'main' || r.head_repository_id !== r.repository_id) continue;
    const kod = a.name.slice(0, -4), p = posledny.get(kod);
    if (!p || a.created_at > p.created_at) posledny.set(kod, a);
  }
  const vyprsi = (k: string) => (posledny.has(k) ? Date.parse(posledny.get(k)!.expires_at) : 0);
  return temy.filter((k) => {
    const a = posledny.get(k);
    if (!a || vyprsi(k) - teraz < REZERVA) return true;
    const z = zmenene(a.workflow_run!.head_sha);
    return !z || z.has(k);
  }).sort((a, b) => vyprsi(a) - vyprsi(b) || a.localeCompare(b)); // najprv tie, čo chýbajú alebo vypršia najskôr
}

/** Kódy (T16) a písmená predmetov (T) na zoznam kódov. */
export function vyber(temy: string[], chcem: string[]): string[] {
  const zle = chcem.filter((x) => !temy.some((k) => k === x || k[0] === x));
  if (zle.length) throw new Error(`Neznáme témy: ${zle.join(', ')}`);
  return temy.filter((k) => chcem.includes(k) || chcem.includes(k[0]));
}

async function stiahniArtefakty(): Promise<Artefakt[]> {
  const von: Artefakt[] = [];
  for (let strana = 1; ; strana++) {
    const r = await fetch(`https://api.github.com/repos/${process.env.GITHUB_REPOSITORY}/actions/artifacts?per_page=100&page=${strana}`, {
      headers: { authorization: `Bearer ${process.env.GITHUB_TOKEN}`, accept: 'application/vnd.github+json' },
    });
    if (!r.ok) throw new Error(`GitHub API: ${r.status} ${await r.text()}`);
    const { artifacts } = (await r.json()) as { artifacts: Artefakt[] };
    von.push(...artifacts);
    if (artifacts.length < 100) return von;
  }
}

if (import.meta.main) {
  const videa = join(import.meta.dir, '..');
  const temy = readdirSync(join(videa, 'temy')).filter((s) => s.endsWith('.yml')).map((s) => s.slice(0, -4)).sort();
  const chcem = process.argv.slice(2);
  let von: string[];
  if (chcem.length) {
    von = vyber(temy, chcem);
    if (von.length > NAJVIAC) throw new Error(`${von.length} videí je na jeden beh veľa, najviac ${NAJVIAC}. Rozdeľ ich podľa písmen predmetov.`);
  } else {
    const pamat = new Map<string, Set<string> | null>();
    von = naPostavenie(temy, await stiahniArtefakty(), Date.now(), (sha) => {
      if (!pamat.has(sha)) {
        const g = Bun.spawnSync(['git', 'diff', '--name-only', sha, 'HEAD', '--', 'temy'], { cwd: videa });
        pamat.set(sha, g.success ? new Set(g.stdout.toString().split('\n').filter(Boolean).map((s) => s.replace(/^.*\/|\.yml$/g, ''))) : null);
      }
      return pamat.get(sha)!;
    });
  }
  console.error(`Postaviť treba ${von.length} videí${von.length > NAJVIAC ? `, teraz prvých ${NAJVIAC}, zvyšok v ďalšom behu` : ''}: ${von.join(' ')}`);
  console.log(JSON.stringify(von.slice(0, NAJVIAC)));
}
