// A board photo with numbered markers. Positions are percentages of the
// image, so the markers stay on their connectors at any width. The
// numbers match the table under the photo; no text is drawn on the image.
import type {ReactNode} from 'react';
import styles from './styles.module.css';

type Point = {n: number; x: number; y: number};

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
          <span
            key={p.n}
            className={styles.marker}
            style={{left: `${p.x}%`, top: `${p.y}%`}}
            aria-hidden="true">
            {p.n}
          </span>
        ))}
      </div>
    </figure>
  );
}
