import { expect, test } from 'bun:test';
import { type Artefakt, naPostavenie, vyber } from './plan';

const DEN = 24 * 3600e3, TERAZ = Date.parse('2027-04-01T12:00:00Z');
const art = (kod: string, vek: number, run: object = {}, a: object = {}): Artefakt => ({
  name: `${kod}.mp4`, expired: vek > 90,
  created_at: new Date(TERAZ - vek * DEN).toISOString(), expires_at: new Date(TERAZ + (90 - vek) * DEN).toISOString(),
  workflow_run: { repository_id: 1, head_repository_id: 1, head_branch: 'main', head_sha: 'x', ...run }, ...a,
});
const plan = (a: Artefakt[], z: (s: string) => Set<string> | null = () => new Set()) => naPostavenie(['A01'], a, TERAZ, z);

test('čerstvé video sa nestavia, chýbajúce áno', () => {
  expect(plan([art('A01', 1)])).toEqual([]);
  expect(plan([])).toEqual(['A01']);
});
test('obnova príde v 89. deň, nie skôr', () => {
  expect(plan([art('A01', 87.9)])).toEqual([]);
  expect(plan([art('A01', 88.1)])).toEqual(['A01']);
  expect(plan([art('A01', 88.1), art('A01', 0.1)])).toEqual([]);
});
test('zmenený scenár a zmiznutý commit', () => {
  expect(plan([art('A01', 1)], () => new Set(['A01']))).toEqual(['A01']);
  expect(plan([art('A01', 1)], () => null)).toEqual(['A01']);
});
test('ukážky z inej vetvy a z forku sa nerátajú', () => {
  expect(plan([art('A01', 1, { head_branch: 'x' })])).toEqual(['A01']);
  expect(plan([art('A01', 1, { head_repository_id: 2 })])).toEqual(['A01']);
});
test('najskôr ide to, čo vyprší najskôr', () => {
  expect(naPostavenie(['A01', 'A02', 'A03'], [art('A01', 88.2), art('A02', 89)], TERAZ, () => new Set())).toEqual(['A03', 'A02', 'A01']);
});
test('ručný výber', () => {
  expect(vyber(['A01', 'A02', 'T16'], ['A', 'T16'])).toEqual(['A01', 'A02', 'T16']);
  expect(() => vyber(['A01'], ['A99'])).toThrow();
});
