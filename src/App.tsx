import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { CSSProperties, FocusEvent, MouseEvent, ReactNode } from 'react';
import DotField from './field/DotField';
import logo from './assets/brand/kih.jpeg';
import pfp from './assets/brand/pfp.jpg';

const tabs = ['Home', 'Roblox Offsets', 'Steam DRM-Free .so', 'Apps By Me'];

const discordInvite = 'https://discord.com/invite/NyMHdZSM5g';
const socials = [
  { name: 'Steam', href: 'https://steamcommunity.com/id/realbytez' },
  { name: 'Discord', href: 'https://discord.com/users/1327976719541469268' },
  { name: 'GitHub', href: 'https://github.com/bytezgit' },
];

type Highlight = { left: number; width: number } | null;

function NotchFrame({ notch }: { notch: number }) {
  const ref = useRef<SVGSVGElement>(null);
  const [size, setSize] = useState({ w: 0, h: 0 });

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    setSize({ w: el.clientWidth, h: el.clientHeight });
    const ro = new ResizeObserver(() => setSize({ w: el.clientWidth, h: el.clientHeight }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const inset = 0.5;
  const { w, h } = size;
  const points = [
    [notch, inset],
    [w - inset, inset],
    [w - inset, h - notch],
    [w - notch, h - inset],
    [inset, h - inset],
    [inset, notch],
  ]
    .map((p) => p.join(','))
    .join(' ');

  const len = 2 * (w - notch) + 2 * (h - notch) + 2 * notch * Math.SQRT2;

  return (
    <svg
      ref={ref}
      className="notch-frame"
      aria-hidden="true"
      style={{ '--len': `${len}px` } as CSSProperties}
    >
      <polygon points={points} />
    </svg>
  );
}

function HomeCard() {
  return (
    <section className="card">
      <NotchFrame notch={22} />
      <div className="card-head">
        <div className="card-title">KeepItHalal</div>
        <div className="card-sub">coded by bytez</div>
      </div>
      <p>
        KeepItHalal is a website where you can find Roblox offsets, Steam stubs, and apps coded by
        me, plus other things I make.
      </p>
      <a className="cta" href={discordInvite} target="_blank" rel="noopener noreferrer">
        <NotchFrame notch={8} />
        <span className="cta-fill notched" aria-hidden="true" />
        Join The Discord
      </a>
      <div className="card-section">
        <div className="card-label">Bytez</div>
        <div className="bytez">
          <img className="bytez-pfp" src={pfp} alt="" />
          <p>
            Bytez is the founder of KeepItHalal. He likes to code random stuff and have fun, and he
            wants to show the world his work.
          </p>
        </div>
      </div>
      <div className="card-section">
        <div className="card-label">Socials</div>
        <div className="links">
          {socials.map((s) => (
            <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer">
              {s.name}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

type Row = { key: string; value: string };
type Category = { name: string; rows: Row[] };
type Dump = { cats: Category[]; version: string };

function parseDump(text: string): Dump {
  const cats: Category[] = [];
  let current: Category | null = null;
  let version = '';

  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line) continue;

    if (line.startsWith('#')) {
      if (!version) version = line.replace(/^#+\s*/, '').trim();
      continue;
    }

    const cat = line.match(/^\[(.+)\]$/);
    if (cat) {
      current = { name: cat[1].trim(), rows: [] };
      cats.push(current);
      continue;
    }

    const row = line.match(/^(\S+)\s+(\S+)$/);
    if (row && current) current.rows.push({ key: row[1], value: row[2] });
  }

  return { cats, version };
}

type DumpState = { status: 'loading' } | { status: 'error' } | ({ status: 'ready' } & Dump);

function Offsets() {
  const [dump, setDump] = useState<DumpState>({ status: 'loading' });
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState<string | null>(null);
  const timer = useRef(0);

  useEffect(() => {
    let alive = true;
    fetch(`${import.meta.env.BASE_URL}dump.txt`, { cache: 'no-store' })
      .then((res) => {
        if (!res.ok) throw new Error(String(res.status));
        return res.text();
      })
      .then((text) => {
        if (!alive) return;
        const parsed = parseDump(text);
        setDump(parsed.cats.length ? { status: 'ready', ...parsed } : { status: 'error' });
      })
      .catch(() => {
        if (alive) setDump({ status: 'error' });
      });
    return () => {
      alive = false;
    };
  }, []);

  const copy = (id: string, value: string) => {
    navigator.clipboard?.writeText(value).then(
      () => {
        setCopied(id);
        window.clearTimeout(timer.current);
        timer.current = window.setTimeout(() => setCopied(null), 1200);
      },
      () => {},
    );
  };

  const q = query.trim().toLowerCase();
  const groups =
    dump.status === 'ready'
      ? dump.cats
          .map((cat) => ({
            name: cat.name,
            rows: q
              ? cat.rows.filter((r) => `${cat.name} ${r.key} ${r.value}`.toLowerCase().includes(q))
              : cat.rows,
          }))
          .filter((g) => g.rows.length > 0)
      : [];

  let n = 0;

  return (
    <section className="offsets">
      <NotchFrame notch={18} />

      <header className="off-head">
        <h2 className="off-title">Roblox Offsets</h2>
        <input
          className="off-search"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="search"
          aria-label="Search offsets"
          autoComplete="off"
          spellCheck={false}
        />
      </header>

      <div className="off-body">
        {dump.status === 'error' && <p className="off-empty">Could not load dump.txt.</p>}

        {dump.status === 'ready' && (
          <>
            {groups.length === 0 && <p className="off-empty">No offsets match.</p>}
            {groups.map((group) => (
              <div className="off-group" key={group.name}>
                <div className="off-group-head">
                  <span>{group.name}</span>
                  <span>{group.rows.length}</span>
                </div>
                {group.rows.map((row) => {
                  const dot = row.key.lastIndexOf('.');
                  const prefix =
                    dot > 0 && dot < row.key.length - 1 ? row.key.slice(0, dot + 1) : '';
                  const id = `${group.name}/${row.key}`;
                  const style = { '--i': Math.min(n++, 18) } as CSSProperties;
                  return (
                    <div className="off-row" key={id} style={style}>
                      <span className="off-key">
                        {prefix && <span className="off-prefix">{prefix}</span>}
                        {row.key.slice(prefix.length)}
                      </span>
                      <span className="off-addr">{row.value}</span>
                      <button
                        type="button"
                        className="off-copy"
                        onClick={() => copy(id, row.value)}
                        aria-label={`Copy ${row.key}`}
                      >
                        {copied === id ? 'copied' : 'copy'}
                      </button>
                    </div>
                  );
                })}
              </div>
            ))}
          </>
        )}
      </div>

      <footer className="off-foot">
        <span>{dump.status === 'ready' ? dump.version : ''}</span>
        <span>verify against your build</span>
      </footer>
    </section>
  );
}

const stubs = [
  { game: 'Buckshot Roulette', dir: 'br' },
  { game: 'Graveyard Keeper', dir: 'gk' },
  { game: 'Hamster Hunter', dir: 'hh' },
  { game: 'Postal 2', dir: 'p2' },
  { game: 'Project Zomboid', dir: 'pz' },
  { game: 'Stardew Valley', dir: 'sv' },
];

function Stubs() {
  const [query, setQuery] = useState('');
  const q = query.trim().toLowerCase();
  const list = stubs.filter((s) => s.game.toLowerCase().includes(q));
  let n = 0;

  return (
    <section className="offsets offsets--fit">
      <NotchFrame notch={18} />

      <header className="off-head">
        <h2 className="off-title">Steam DRM-Free .so</h2>
        <input
          className="off-search"
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="search"
          aria-label="Search stubs"
          autoComplete="off"
          spellCheck={false}
        />
      </header>

      <div className="off-body">
        {list.length === 0 && <p className="off-empty">No stubs match.</p>}
        {list.map((s) => {
          const style = { '--i': Math.min(n++, 18) } as CSSProperties;
          return (
            <div className="off-row off-row--stub" key={s.dir} style={style}>
              <span className="off-key">{s.game}</span>
              <span className="off-addr">libsteam_api.so</span>
              <a
                className="off-link"
                href={`${import.meta.env.BASE_URL}stubs/${s.dir}/libsteam_api.so`}
                download
              >
                download
              </a>
            </div>
          );
        })}
      </div>

      <footer className="off-foot">
        <span>{stubs.length} stubs, linux</span>
        <span>back up the original libsteam_api.so first</span>
      </footer>
    </section>
  );
}

const apps = [
  {
    name: 'Sloth',
    desc: '.NET decompiler, written in Rust',
    scan: 'https://github.com/bytezgit/bytezgit.github.io/blob/main/apps/slothvirustotal.png?raw=true',
    download:
      'https://raw.githubusercontent.com/bytezgit/bytezgit.github.io/refs/heads/main/apps/sloth.exe',
  },
];

function Apps() {
  return (
    <section className="offsets offsets--fit">
      <NotchFrame notch={18} />

      <header className="off-head">
        <h2 className="off-title">Apps By Me</h2>
      </header>

      <div className="off-body">
        {apps.map((a, i) => (
          <div className="off-row off-row--app" key={a.name} style={{ '--i': i } as CSSProperties}>
            <span className="off-key">{a.name}</span>
            <span className="off-desc">{a.desc}</span>
            <a className="off-link" href={a.scan} target="_blank" rel="noopener noreferrer">
              scan
            </a>
            <a className="off-link" href={a.download} target="_blank" rel="noopener noreferrer">
              download
            </a>
          </div>
        ))}
      </div>

      <footer className="off-foot">
        <span>{apps.length} app, free</span>
        <span>scans included</span>
      </footer>
    </section>
  );
}

const panels: Record<string, ReactNode> = {
  Home: <HomeCard />,
  'Roblox Offsets': <Offsets />,
  'Steam DRM-Free .so': <Stubs />,
  'Apps By Me': <Apps />,
};

export default function App() {
  const [active, setActive] = useState(tabs[0]);
  const [highlight, setHighlight] = useState<Highlight>(null);

  const focusTab = (el: HTMLElement) =>
    setHighlight({ left: el.offsetLeft, width: el.offsetWidth });

  const onEnter = (e: MouseEvent<HTMLButtonElement>) => focusTab(e.currentTarget);
  const onFocus = (e: FocusEvent<HTMLButtonElement>) => focusTab(e.currentTarget);

  return (
    <main className="page">
      <DotField />
      <header className="topbar">
        <NotchFrame notch={12} />
        <span className="sweep-clip" aria-hidden="true" />
        <span className="brand">KeepItHalal</span>
        <nav className="tabs" onMouseLeave={() => setHighlight(null)}>
          <span
            className={`indicator notched${highlight ? ' on' : ''}`}
            style={
              highlight
                ? { transform: `translateX(${highlight.left}px)`, width: highlight.width }
                : undefined
            }
          />
          {tabs.map((tab) => (
            <button
              key={tab}
              type="button"
              className={`tab${tab === active ? ' on' : ''}`}
              aria-current={tab === active ? 'page' : undefined}
              onClick={() => setActive(tab)}
              onMouseEnter={onEnter}
              onFocus={onFocus}
              onBlur={() => setHighlight(null)}
            >
              {tab}
            </button>
          ))}
        </nav>
      </header>
      <div className="center">
        <img className="logo" src={logo} alt="KeepItHalal" />
      </div>
      {tabs.map((tab) => (
        <div key={tab} className={`panel${tab === active ? ' on' : ''}`}>
          {panels[tab]}
        </div>
      ))}
      <footer className="foot">
        <img className="avatar" src={pfp} alt="" />
        <span>Bytez</span>
      </footer>
    </main>
  );
}
