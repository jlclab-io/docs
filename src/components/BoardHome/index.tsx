// Board home page building blocks: a hero (photo and key facts) and a grid
// of quick-link tiles to the board's sections.
import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';

type Fact = {label: string; value: ReactNode};

export function BoardHero({
  photo,
  alt,
  facts,
}: {
  photo: string;
  alt: string;
  facts: Fact[];
}): ReactNode {
  return (
    <div className={styles.hero}>
      <div className={styles.photo}>
        <img src={photo} alt={alt} />
      </div>
      <dl className={styles.facts}>
        {facts.map((f) => (
          <div key={f.label} className={styles.fact}>
            <dt>{f.label}</dt>
            <dd>{f.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

type Tile = {title: string; to: string; text: string};

export function QuickLinks({tiles}: {tiles: Tile[]}): ReactNode {
  return (
    <div className={styles.tiles}>
      {tiles.map((t) => (
        <Link key={t.to} to={t.to} className={styles.tile}>
          <span className={styles.tileTitle}>{t.title}</span>
          <span className={styles.tileText}>{t.text}</span>
        </Link>
      ))}
    </div>
  );
}
