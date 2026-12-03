// "Where it is" figure for the interface pages: the board photo of the
// Hardware page with only the given markers, highlighted, and a caption
// that links to that marker on the Hardware page (#front-N / #rear-N).
//
//   <InterfaceLocator board="3m" side="front" n={14} label="HDMI" />
//   <InterfaceLocator board="1m" side="rear" n={[14, 15]} />
//
// Photos and marker positions are the ones the Hardware pages use
// (static/img/hardware/, src/data/callouts.ts), so the numbers match.
import type {ReactNode} from 'react';
import useBaseUrl from '@docusaurus/useBaseUrl';
import {translate} from '@docusaurus/Translate';
import {
  tspi1mFront,
  tspi1mRear,
  tspi3mFront,
  tspi3mRear,
  tspi4mFront,
  tspi4mRear,
} from '@site/src/data/callouts';
import styles from './styles.module.css';

type Point = {n: number; x: number; y: number};
type Board = '1m' | '3m' | '4m';
type Side = 'front' | 'rear';

const BOARDS: Record<Board, {name: string; page: string; front: {src: string; points: Point[]}; rear: {src: string; points: Point[]}}> = {
  '1m': {
    name: 'TaishanPi 1M',
    page: '/taishanpi-1m/hardware/',
    front: {src: require('@site/static/img/hardware/taishanpi-1m-front.webp').default, points: tspi1mFront},
    rear: {src: require('@site/static/img/hardware/taishanpi-1m-rear.webp').default, points: tspi1mRear},
  },
  '3m': {
    name: 'TaishanPi 3M',
    page: '/taishanpi-3m/hardware/',
    front: {src: require('@site/static/img/hardware/taishanpi-3m-front.webp').default, points: tspi3mFront},
    rear: {src: require('@site/static/img/hardware/taishanpi-3m-rear.webp').default, points: tspi3mRear},
  },
  '4m': {
    name: 'TaishanPi 4M',
    page: '/taishanpi-4m/hardware/',
    front: {src: require('@site/static/img/hardware/taishanpi-4m-front.webp').default, points: tspi4mFront},
    rear: {src: require('@site/static/img/hardware/taishanpi-4m-rear.webp').default, points: tspi4mRear},
  },
};

export default function InterfaceLocator({
  board,
  side,
  n,
  label,
  maxWidth = 420,
}: {
  board: Board;
  side: Side;
  n: number | number[];
  label?: string;
  maxWidth?: number;
}): ReactNode {
  const b = BOARDS[board];
  const view = b[side];
  const want = Array.isArray(n) ? n : [n];
  const points = view.points.filter((p) => want.includes(p.n));
  // A plain anchor: the #front-N targets are created at runtime by
  // BoardView, so the build's anchor check cannot see them.
  const href = useBaseUrl(b.page) + `#${side}-${want[0]}`;
  const sideText =
    side === 'front'
      ? translate({id: 'interfaceLocator.top', message: 'top side'})
      : translate({id: 'interfaceLocator.bottom', message: 'bottom side'});
  const numbers = want.join(', ');
  const alt = translate(
    {id: 'interfaceLocator.alt', message: '{board}, {side}, with marker {numbers}'},
    {board: b.name, side: sideText, numbers},
  );
  return (
    <figure className={`${styles.figure} ${styles.locator}`} style={{maxWidth}}>
      <div className={styles.frame}>
        <img src={view.src} alt={alt} className={styles.img} loading="lazy" />
        {points.map((p) => (
          <span
            key={p.n}
            className={`${styles.marker} ${styles.markerActive}`}
            style={{left: `${p.x}%`, top: `${p.y}%`, cursor: 'default', transform: 'translate(-50%, -50%)'}}
            aria-hidden="true">
            {p.n}
          </span>
        ))}
      </div>
      <figcaption className={styles.locatorCaption}>
        {label ? <strong>{label}: </strong> : null}
        {translate(
          {id: 'interfaceLocator.caption', message: 'number {numbers} on the {side}.'},
          {numbers, side: sideText},
        )}{' '}
        <a href={href}>
          {translate({id: 'interfaceLocator.link', message: 'All interfaces on the Hardware page'})}
        </a>
      </figcaption>
    </figure>
  );
}
