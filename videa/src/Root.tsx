import { Composition, Folder } from 'remotion';
import { FPS, naplanuj } from './casovanie';
import { Film } from './Film';
import temy from './temy.gen.json';
import type { Tema } from './typy';
import { H, PREDMET, W, type Predmet } from './znacka';

/** Jedna kompozícia na každú tému; dáta pripraví scripts/data.ts z temy/*.yml. */
export const Root = () => (
  <>
    {(Object.keys(PREDMET) as Predmet[]).map((p) => (
      <Folder key={p} name={PREDMET[p].nazov.normalize('NFD').replace(/[^\w]+/g, '-')}>
        {(temy as unknown as Tema[]).filter((t) => t.predmet === p).map((t) => (
          <Composition key={t.kod} id={t.kod} component={Film} width={W} height={H} fps={FPS} durationInFrames={naplanuj(t).spolu} defaultProps={{ tema: t } as { tema: Tema; snimky?: number[] }}
            calculateMetadata={({ props }) => ({ durationInFrames: props.snimky?.length ?? naplanuj(props.tema).spolu })} />
        ))}
      </Folder>
    ))}
  </>
);
