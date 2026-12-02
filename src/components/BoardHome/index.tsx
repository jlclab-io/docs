// Board home page hero: photo and key facts.
import type {ReactNode} from 'react';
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
