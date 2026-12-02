import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Layout from '@theme/Layout';
import styles from './index.module.css';

type Board = {
  name: string;
  soc: string;
  to: string;
  photo: string;
  summary: string;
};

const boards: Board[] = [
  {
    name: 'TaishanPi 3M',
    soc: 'Rockchip RK3576',
    to: '/docs/taishanpi-3m/',
    photo: '/img/boards/taishanpi-3m.webp',
    summary:
      'Eight cores, Gigabit Ethernet, HDMI, DisplayPort over USB-C, MIPI DSI, mini PCIe. Armbian vendor and edge images, and UEFI firmware.',
  },
  {
    name: 'TaishanPi 1M',
    soc: 'Rockchip RK3566',
    to: '/docs/taishanpi-1m/',
    photo: '/img/boards/taishanpi-1m.webp',
    summary:
      'A 70 x 45 mm board with micro HDMI, eDP, MIPI DSI and a 40-pin header. Armbian vendor, current and edge images.',
  },
  {
    name: 'TaishanPi 4M',
    soc: 'Rockchip RK3588',
    to: '/docs/taishanpi-4m/',
    photo: '/img/boards/taishanpi-4m.webp',
    summary:
      'Two Gigabit ports, two HDMI outputs, HDMI input, M.2 and mini PCIe. Hardware notes only for now; Armbian support is not available yet.',
  },
];

function BoardCard({name, soc, to, photo, summary}: Board): ReactNode {
  return (
    <Link className={styles.card} to={to}>
      <div className={styles.photo}>
        <img src={useBaseUrl(photo)} alt={`${name} board`} loading="lazy" />
      </div>
      <div className={styles.body}>
        <h2>{name}</h2>
        <div className={styles.soc}>{soc}</div>
        <p>{summary}</p>
      </div>
    </Link>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout
      title="TaishanPi board documentation"
      description="Hardware notes and Armbian guides for the JLCLab TaishanPi 1M, 3M and 4M development boards">
      <header className={styles.hero}>
        <h1>JLCLab TaishanPi boards</h1>
        <p className={styles.lead}>
          Hardware notes, pinouts and Armbian guides for the TaishanPi
          development boards. Pick a board to start.
        </p>
      </header>
      <main>
        <section className={styles.boards}>
          {boards.map((b) => (
            <BoardCard key={b.name} {...b} />
          ))}
        </section>
        <p className={styles.note}>
          New here? <Link to="/docs/boards">Compare the boards</Link>, or go
          straight to <Link to="/docs/taishanpi-3m/getting-started">getting
          started with the TaishanPi 3M</Link>.
        </p>
      </main>
    </Layout>
  );
}
