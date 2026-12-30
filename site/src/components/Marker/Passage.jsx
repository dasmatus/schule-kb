// A test's text with a yellow highlighter: drag over words to mark them,
// click a mark to rub it out. Marks snap to whole words and are kept by the
// page (marks, onMarks). evidence underlines in green where the answer comes
// from, once the page wants to show it. Offsets: see ranges.js.
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import clsx from 'clsx';
import { merge, paint, snap, textOf } from './ranges';
import styles from './styles.module.css';

const TOUCH_PAUSE = 700; // ms without moving the handles before a touch selection is marked
const NONE = [];

// the selection as offsets in the text, null when there is none in it
function selected(body) {
  const sel = window.getSelection();
  if (!body || !sel?.rangeCount || sel.isCollapsed) return null;
  const range = sel.getRangeAt(0);
  if (!range.intersectsNode(body)) return null;
  const all = document.createRange();
  all.selectNodeContents(body);
  const upTo = (node, offset, outside) => {
    if (!body.contains(node)) return outside;
    const r = all.cloneRange();
    r.setEnd(node, offset);
    return r.toString().length;
  };
  return [upTo(range.startContainer, range.startOffset, 0), upTo(range.endContainer, range.endOffset, all.toString().length)];
}

export default function Passage({ title, html, marks = NONE, onMarks, evidence = NONE, className, children }) {
  const [on, setOn] = useState(true);
  const body = useRef(null);
  const mouse = useRef(false); // a mouse button is down in the text
  const marked = useRef(false); // this press has just made a mark: its click must not erase it
  const text = useMemo(() => textOf(html), [html]);
  // one object per content: React rewrites innerHTML for a new object, which would drop a selection
  const content = useMemo(() => ({ __html: paint(html, marks, evidence) }), [html, marks, evidence]);

  const mark = useCallback(() => {
    const raw = selected(body.current);
    const range = raw && snap(raw, text);
    if (!range) return;
    marked.current = true;
    onMarks(merge([...marks, range]));
    window.getSelection().removeAllRanges();
  }, [marks, onMarks, text]);

  useEffect(() => {
    if (!on) return undefined;
    let timer;
    const down = (e) => {
      marked.current = false;
      if (e.pointerType === 'mouse' && body.current?.contains(e.target)) mouse.current = true;
    };
    const up = () => {
      if (!mouse.current) return;
      mouse.current = false;
      mark();
    };
    // fingers: the selection grows by its handles, there is no last pointerup
    const change = () => {
      clearTimeout(timer);
      if (!mouse.current) timer = setTimeout(mark, TOUCH_PAUSE);
    };
    document.addEventListener('pointerdown', down);
    document.addEventListener('pointerup', up);
    document.addEventListener('selectionchange', change);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('pointerdown', down);
      document.removeEventListener('pointerup', up);
      document.removeEventListener('selectionchange', change);
    };
  }, [on, mark]);

  const erase = (e) => {
    const hit = on && !marked.current && e.target.closest('mark[data-mark]');
    if (hit) onMarks(marks.filter((_, i) => i !== Number(hit.dataset.mark)));
  };

  // bring the evidence into view inside the pane, never by moving the page
  useEffect(() => {
    const el = evidence.length && body.current?.querySelector('.evidence');
    if (!el) return;
    const box = body.current;
    const y = el.getBoundingClientRect().top - box.getBoundingClientRect().top + box.scrollTop;
    if (y < box.scrollTop || y > box.scrollTop + box.clientHeight - 40) box.scrollTo({ top: y - box.clientHeight / 3, behavior: 'smooth' });
  }, [evidence]);

  return (
    <section className={clsx(styles.passage, className)} aria-label={title}>
      <header className={styles.head}>
        <span className={styles.title}>{title}</span>
        <span className={styles.tools}>
          {children}
          {marks.length > 0 && <button type="button" className={styles.clear} onClick={() => onMarks([])}>Zmazať</button>}
          <button
            type="button"
            className={clsx(styles.pen, on && styles.penOn)}
            aria-pressed={on}
            onClick={() => setOn(!on)}
            title={on ? 'Ťahaj po texte a zvýrazni; klikni na zvýraznené a zmaže sa' : 'Zapnúť zvýrazňovač'}
          >
            Zvýrazňovač
          </button>
        </span>
      </header>
      <div ref={body} className={clsx(styles.body, on && styles.bodyOn)} onClick={erase} dangerouslySetInnerHTML={content} />
    </section>
  );
}
