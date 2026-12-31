import { existsSync, readdirSync } from 'node:fs';
/** Chromium, ktorý už v počítači je (CHROMIUM_PATH alebo Playwright). Inak si ho stiahne Remotion. */
export function prehliadac(): string | null {
  if (process.env.CHROMIUM_PATH) return process.env.CHROMIUM_PATH;
  const koren = '/opt/pw-browsers';
  if (!existsSync(koren)) return null;
  return readdirSync(koren).filter((d) => d.startsWith('chromium_headless_shell-')).sort().reverse()
    .flatMap((d) => [`${koren}/${d}/chrome-linux/headless_shell`, `${koren}/${d}/chrome-headless-shell-linux64/chrome-headless-shell`])
    .find((p) => existsSync(p)) ?? null;
}
