// One accessory per row: a small photo (when the listing has a usable one)
// beside the name, the LCSC part number and the notes. With `code`, the
// name (unless given), the link and the price and stock come from the
// generated LCSC data.
import type {ReactNode} from 'react';
import lcsc from '@site/src/data/generated/lcsc.json';
import {LcscPart} from '@site/src/components/Generated';
import styles from './styles.module.css';

export default function Accessory({
  photo,
  alt,
  name,
  code,
  part,
  href,
  children,
}: {
  photo?: string;
  alt?: string;
  name?: ReactNode;
  code?: string;
  part?: ReactNode;
  href?: string;
  children?: ReactNode;
}): ReactNode {
  const listed = code ? (lcsc.parts as Record<string, {model: string; url: string}>)[code] : undefined;
  const title = name ?? listed?.model ?? code;
  const link = href ?? (code ? `https://www.lcsc.com/product-detail/${code}.html` : undefined);
  const label = part ?? (code ? `LCSC ${code}` : undefined);
  return (
    <div className={styles.row}>
      {photo ? (
        <div className={styles.photo}>
          <img src={photo} alt={alt ?? ''} loading="lazy" />
        </div>
      ) : null}
      <div className={styles.body}>
        <div className={styles.name}>{title}</div>
        {label ? (
          <div className={styles.part}>
            {link ? <a href={link}>{label}</a> : label}
            {code && listed ? (
              <>
                {' · '}
                <LcscPart code={code} />
              </>
            ) : null}
          </div>
        ) : null}
        <div className={styles.notes}>{children}</div>
      </div>
    </div>
  );
}
