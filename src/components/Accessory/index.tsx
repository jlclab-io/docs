// One accessory per row: a small photo (when the listing has a usable one)
// beside the name, the LCSC part number and the notes.
import type {ReactNode} from 'react';
import styles from './styles.module.css';

export default function Accessory({
  photo,
  alt,
  name,
  part,
  href,
  children,
}: {
  photo?: string;
  alt?: string;
  name: ReactNode;
  part?: ReactNode;
  href?: string;
  children?: ReactNode;
}): ReactNode {
  return (
    <div className={styles.row}>
      {photo ? (
        <div className={styles.photo}>
          <img src={photo} alt={alt ?? ''} loading="lazy" />
        </div>
      ) : null}
      <div className={styles.body}>
        <div className={styles.name}>{name}</div>
        {part ? <div className={styles.part}>{href ? <a href={href}>{part}</a> : part}</div> : null}
        <div className={styles.notes}>{children}</div>
      </div>
    </div>
  );
}
