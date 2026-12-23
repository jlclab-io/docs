import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Translate, {translate} from '@docusaurus/Translate';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Layout from '@theme/Layout';
import styles from './index.module.css';

type Board = {
  name: string;
  soc: string;
  to: string;
  photo: string;
  summary: ReactNode;
  links: {label: ReactNode; to: string}[];
};

const T = {
  start: <Translate id="home.link.start">Getting started</Translate>,
  hardware: <Translate id="home.link.hardware">Hardware</Translate>,
  armbian: <Translate id="home.link.armbian">Armbian</Translate>,
  uefi: <Translate id="home.link.uefi">UEFI firmware</Translate>,
  windows: <Translate id="home.link.windows">Windows</Translate>,
  buy: <Translate id="home.link.buy">Where to buy</Translate>,
};

const boards: Board[] = [
  {
    name: 'TaishanPi 3M',
    soc: 'Rockchip RK3576',
    to: '/taishanpi-3m/',
    photo: '/img/boards/taishanpi-3m.webp',
    summary: (
      <Translate id="home.3m.summary">
        Eight cores, Gigabit Ethernet, HDMI, DisplayPort over USB-C, MIPI DSI and mini PCIe. Armbian vendor and
        edge images, and UEFI firmware.
      </Translate>
    ),
    links: [
      {label: T.start, to: '/taishanpi-3m/getting-started/quick-start'},
      {label: T.armbian, to: '/taishanpi-3m/armbian'},
      {label: T.windows, to: '/taishanpi-3m/other-systems/windows'},
      {label: T.buy, to: '/taishanpi-3m/where-to-buy'},
    ],
  },
  {
    name: 'TaishanPi 1M',
    soc: 'Rockchip RK3566',
    to: '/taishanpi-1m/',
    photo: '/img/boards/taishanpi-1m.webp',
    summary: (
      <Translate id="home.1m.summary">
        A 70 x 45 mm board with micro HDMI, eDP, MIPI DSI and a 40-pin header. Armbian vendor, current and edge
        images.
      </Translate>
    ),
    links: [
      {label: T.start, to: '/taishanpi-1m/getting-started/quick-start'},
      {label: T.hardware, to: '/taishanpi-1m/hardware/'},
      {label: T.armbian, to: '/taishanpi-1m/armbian/'},
      {label: T.uefi, to: '/taishanpi-1m/other-systems/uefi'},
      {label: T.buy, to: '/taishanpi-1m/where-to-buy'},
    ],
  },
  {
    name: 'TaishanPi 4M',
    soc: 'Rockchip RK3588',
    to: '/taishanpi-4m/',
    photo: '/img/boards/taishanpi-4m.webp',
    summary: (
      <Translate id="home.4m.summary">
        Two Gigabit ports, two HDMI outputs, HDMI input, M.2 and mini PCIe. Guides for the vendor's Android, Buildroot,
        Debian and Ubuntu images, and Armbian.
      </Translate>
    ),
    links: [
      {label: T.start, to: '/taishanpi-4m/getting-started/'},
      {label: T.hardware, to: '/taishanpi-4m/hardware/'},
      {label: T.armbian, to: '/taishanpi-4m/armbian/'},
      {label: T.buy, to: '/taishanpi-4m/where-to-buy'},
    ],
  },
];

function BoardCard({name, soc, to, photo, summary, links}: Board): ReactNode {
  return (
    <div className={styles.card}>
      <Link to={to} className={styles.photo}>
        <img src={useBaseUrl(photo)} alt={name} loading="lazy" />
      </Link>
      <div className={styles.body}>
        <h2>
          <Link to={to}>{name}</Link>
        </h2>
        <div className={styles.soc}>{soc}</div>
        <p>{summary}</p>
        <ul className={styles.links}>
          {links.map((l) => (
            <li key={l.to}>
              <Link to={l.to}>{l.label}</Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export default function Home(): ReactNode {
  return (
    <Layout
      title={translate({id: 'home.title', message: 'TaishanPi board documentation'})}
      description={translate({
        id: 'home.description',
        message: 'Hardware notes and Armbian guides for the JLCLab TaishanPi 1M, 3M and 4M development boards',
      })}>
      <header className={styles.hero}>
        <h1>
          <Translate id="home.heading">JLCLab TaishanPi documentation</Translate>
        </h1>
        <p className={styles.lead}>
          <Translate id="home.lead">
            Hardware notes, pinouts and Armbian guides for the TaishanPi development boards.
          </Translate>
        </p>
      </header>
      <main>
        <section className={styles.boards}>
          {boards.map((b) => (
            <BoardCard key={b.name} {...b} />
          ))}
        </section>
        <section className={styles.strip}>
          <Link to="/boards">
            <Translate id="home.strip.compare">Compare the boards</Translate>
          </Link>
          <Link to="/contact">
            <Translate id="home.strip.help">Help and contact</Translate>
          </Link>
          <Link href="https://github.com/jlclab-io/docs/issues/new/choose">
            <Translate id="home.strip.issue">Report a problem with these pages</Translate>
          </Link>
        </section>
      </main>
    </Layout>
  );
}
