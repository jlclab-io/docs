// Board photos with numbered markers, and the board view that pairs a photo
// with its interface table.
//
// Marker positions are percentages of the image, so they stay on their
// connectors at any width. The text for each marker is read from the table
// rendered next to the photo (first column: number, then interface and
// notes), so the popover and the table always say the same thing in both
// languages.
import {useEffect, useRef, useState, type CSSProperties, type ReactNode} from 'react';
import styles from './styles.module.css';

export {default as InterfaceLocator} from './InterfaceLocator';

type Point = {n: number; x: number; y: number};
type Entry = {name: string; note: string; row: HTMLTableRowElement};

export default function BoardCallouts({
  src,
  alt,
  points,
  maxWidth = 720,
}: {
  src: string;
  alt: string;
  points: Point[];
  maxWidth?: number;
}): ReactNode {
  return (
    <figure className={styles.figure} style={{maxWidth}}>
      <div className={styles.frame}>
        <img src={src} alt={alt} className={styles.img} />
        {points.map((p) => (
          <span key={p.n} className={styles.marker} style={{left: `${p.x}%`, top: `${p.y}%`}} aria-hidden="true">
            {p.n}
          </span>
        ))}
      </div>
    </figure>
  );
}

/**
 * A board view: the numbered photo (sticky on wide screens) beside its
 * interface table. Markers are buttons: hover, focus or tap shows the
 * interface in a popover; a click highlights the table row, scrolls it
 * into view when needed and sets the URL hash (#front-12). Hovering or
 * focusing a table row highlights its marker.
 */
export function BoardView({
  id,
  src,
  alt,
  points,
  children,
}: {
  id: string;
  src: string;
  alt: string;
  points: Point[];
  children: ReactNode;
}): ReactNode {
  const viewRef = useRef<HTMLDivElement>(null);
  const tableRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const [entries, setEntries] = useState<Record<number, Entry>>({});
  const [open, setOpen] = useState<number | null>(null);
  const [active, setActive] = useState<number | null>(null);
  const [rowHover, setRowHover] = useState<number | null>(null);
  const [portrait, setPortrait] = useState<boolean | null>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  // An image already loaded before hydration fires no load event.
  useEffect(() => {
    const el = imgRef.current;
    if (el && el.complete && el.naturalWidth) setPortrait(el.naturalHeight > el.naturalWidth);
  }, [src]);
  const entriesRef = useRef<Record<number, Entry>>({});

  // Read the table once it is rendered.
  useEffect(() => {
    const root = tableRef.current;
    if (!root) return;
    const map: Record<number, Entry> = {};
    const cleanups: (() => void)[] = [];
    root.querySelectorAll<HTMLTableRowElement>('tbody tr').forEach((row) => {
      const cells = row.querySelectorAll('td');
      const n = parseInt(cells[0]?.textContent ?? '', 10);
      if (!Number.isFinite(n)) return;
      row.id = `${id}-${n}`;
      row.tabIndex = 0;
      map[n] = {name: cells[1]?.textContent?.trim() ?? '', note: cells[2]?.innerHTML?.trim() ?? '', row};
      const on = () => setRowHover(n);
      const off = () => setRowHover((h) => (h === n ? null : h));
      const click = (ev: Event) => {
        if ((ev.target as HTMLElement).closest('a')) return;
        pick(n, false);
      };
      const key = (ev: KeyboardEvent) => {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          pick(n, false);
        }
      };
      row.addEventListener('mouseenter', on);
      row.addEventListener('mouseleave', off);
      row.addEventListener('focusin', on);
      row.addEventListener('focusout', off);
      row.addEventListener('click', click);
      row.addEventListener('keydown', key);
      cleanups.push(() => {
        row.removeEventListener('mouseenter', on);
        row.removeEventListener('mouseleave', off);
        row.removeEventListener('focusin', on);
        row.removeEventListener('focusout', off);
        row.removeEventListener('click', click);
        row.removeEventListener('keydown', key);
      });
    });
    entriesRef.current = map;
    setEntries(map);
    // A shared link (#front-12) selects that interface and brings the view
    // (photo and table) on screen.
    const m = window.location.hash.match(new RegExp(`^#${id}-(\\d+)$`));
    if (m && map[+m[1]]) {
      const n = +m[1];
      setActive(n);
      setOpen(n);
      viewRef.current?.scrollIntoView({block: 'start'});
      map[n].row.scrollIntoView({block: 'nearest'});
    }
    return () => cleanups.forEach((f) => f());
  }, [id]);

  // Row highlight follows the selected and hovered marker.
  useEffect(() => {
    Object.entries(entries).forEach(([k, e]) => {
      e.row.classList.toggle(styles.rowActive, +k === active);
    });
  }, [active, entries]);

  // Escape, or a click on empty space outside this view's photo and
  // table, clears the selection and closes the popover.
  useEffect(() => {
    if (open === null && active === null) return;
    const clear = () => {
      setOpen(null);
      setActive(null);
      if (window.location.hash.startsWith(`#${id}-`)) history.replaceState(null, '', window.location.pathname + window.location.search);
    };
    const onKey = (ev: KeyboardEvent) => {
      if (ev.key === 'Escape') clear();
    };
    const onDown = (ev: PointerEvent) => {
      const t = ev.target as Node;
      if (frameRef.current?.contains(t) || tableRef.current?.contains(t)) return;
      clear();
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onDown);
    };
  }, [open, active, id]);

  // Select one interface: marker and row stay highlighted until another is
  // picked, Escape, or a click on empty space.
  const pick = (n: number, fromMarker: boolean) => {
    const e = entriesRef.current[n];
    if (!e) return;
    setActive(n);
    setOpen(n);
    history.replaceState(null, '', `#${id}-${n}`);
    if (fromMarker) e.row.scrollIntoView({block: 'nearest', behavior: 'smooth'});
  };

  return (
    <div className={styles.viewWrap}>
    <div
      className={`${styles.view} ${portrait === true ? styles.viewPortrait : portrait === false ? styles.viewLandscape : ''}`}
      ref={viewRef}>
      <div className={styles.viewPhoto}>
        <figure className={styles.figure} style={{maxWidth: 520}}>
          <div className={styles.frame} ref={frameRef} onMouseLeave={() => setOpen(active)}>
            <img
              src={src}
              alt={alt}
              className={styles.img}
              ref={imgRef}
              onLoad={(ev) => setPortrait(ev.currentTarget.naturalHeight > ev.currentTarget.naturalWidth)}
            />
            {points.map((p) => {
              const e = entries[p.n];
              const cls =
                p.n === active ? styles.markerActive : p.n === rowHover || p.n === open ? styles.markerHot : '';
              return (
                <button
                  key={p.n}
                  type="button"
                  className={`${styles.marker} ${cls}`}
                  style={{left: `${p.x}%`, top: `${p.y}%`}}
                  aria-label={e ? `${p.n}: ${e.name}` : String(p.n)}
                  aria-expanded={open === p.n}
                  onMouseEnter={() => setOpen(p.n)}
                  onFocus={() => setOpen(p.n)}
                  onClick={() => pick(p.n, true)}>
                  {p.n}
                </button>
              );
            })}
            {open !== null && entries[open] && (() => {
              const p = points.find((q) => q.n === open)!;
              const e = entries[open];
              const pos: CSSProperties = {};
              if (p.x < 50) pos.left = `${p.x}%`;
              else pos.right = `${100 - p.x}%`;
              if (p.y < 60) pos.top = `calc(${p.y}% + 0.9rem)`;
              else pos.bottom = `calc(${100 - p.y}% + 0.9rem)`;
              return (
                <div className={styles.popover} style={pos} role="tooltip">
                  <strong>
                    {open} · {e.name}
                  </strong>
                  {e.note ? <span className={styles.popNote} dangerouslySetInnerHTML={{__html: e.note}} /> : null}
                </div>
              );
            })()}
          </div>
        </figure>
      </div>
      <div className={styles.viewTable} ref={tableRef}>
        {children}
      </div>
    </div>
    </div>
  );
}
