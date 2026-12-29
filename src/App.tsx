import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { CSSProperties, FocusEvent, MouseEvent, ReactNode } from 'react';
import DotField from './field/DotField';
import logo from './assets/brand/kih.jpeg';
import pfp from './assets/brand/pfp.jpg';

const tabs = ['Home', 'Roblox', 'Cracks', 'Apps By Me'];

const discordInvite = 'https://discord.com/invite/NyMHdZSM5g';
const executorEmbed = 'https://kih.keepithalal.net/v/vg584ixnc3/embed';
const executorDownload = `${import.meta.env.BASE_URL}downloads/KeepItHalalExecutor.exe`;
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

type HubTab = { id: string; label: string };

function HubTabs({
  items,
  value,
  onChange,
  label,
}: {
  items: HubTab[];
  value: string;
  onChange: (id: string) => void;
  label: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const buttons = useRef<Record<string, HTMLButtonElement | null>>({});
  const [indicator, setIndicator] = useState({ left: 0, width: 0, ready: false });

  useLayoutEffect(() => {
    let alive = true;
    const measure = () => {
      if (!alive) return;
      const el = buttons.current[value];
      if (!el) return;
      setIndicator({ left: el.offsetLeft, width: el.offsetWidth, ready: true });
    };
    measure();
    const wrap = wrapRef.current;
    const ro = new ResizeObserver(measure);
    if (wrap) ro.observe(wrap);
    window.addEventListener('resize', measure);
    document.fonts?.ready.then(measure).catch(() => {});
    return () => {
      alive = false;
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [value, items]);

  return (
    <div className="hub-tabs" ref={wrapRef} role="tablist" aria-label={label}>
      <span
        className={`hub-indicator notched${indicator.ready ? ' on' : ''}`}
        aria-hidden="true"
        style={{ transform: `translateX(${indicator.left}px)`, width: indicator.width }}
      />
      {items.map((item) => (
        <button
          key={item.id}
          ref={(node) => {
            buttons.current[item.id] = node;
          }}
          type="button"
          role="tab"
          aria-selected={item.id === value}
          className={`hub-tab${item.id === value ? ' on' : ''}`}
          onClick={() => onChange(item.id)}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}

type Row = { key: string; value: string };
type Category = { name: string; rows: Row[] };
type HeaderData = {
  cats: Category[];
  version: string;
  encVersion: string;
  offsetsRaw: string;
  structsRaw: string;
  encRaw: string;
};

function parseOffsetsHeader(text: string): { cats: Category[]; version: string } {
  const cats: Category[] = [];
  let version = '';
  let current: Category | null = null;
  let currentNs = '';
  let pendingNs = '';
  let depth = 0;

  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line) continue;

    const header = line.match(/^\/\/\s*offsets\s*\((.+?)\)\s*$/i);
    if (header) {
      version = header[1].trim();
      continue;
    }
    if (line.startsWith('//')) continue;

    const inlineNs = line.match(/^namespace\s+([A-Za-z_]\w*)\s*\{$/);
    if (inlineNs) {
      depth++;
      if (depth === 2) {
        currentNs = inlineNs[1];
        current = { name: currentNs.toUpperCase(), rows: [] };
        cats.push(current);
      }
      continue;
    }

    const nsLine = line.match(/^namespace\s+([A-Za-z_]\w*)$/);
    if (nsLine) {
      pendingNs = nsLine[1];
      continue;
    }

    if (line === '{') {
      depth++;
      if (depth === 2 && pendingNs) {
        currentNs = pendingNs;
        current = { name: currentNs.toUpperCase(), rows: [] };
        cats.push(current);
      }
      pendingNs = '';
      continue;
    }

    if (line === '}') {
      if (depth === 2) {
        current = null;
        currentNs = '';
      }
      depth--;
      continue;
    }

    const field = line.match(
      /^inline\s+constexpr\s+uintptr_t\s+([A-Za-z_]\w*)\s*=\s*(0x[0-9a-fA-F]+|\d+)\s*;\s*$/,
    );
    if (field && current) current.rows.push({ key: `${currentNs}.${field[1]}`, value: field[2] });
  }

  return { cats, version };
}

function parseEncryptionsHeader(text: string): { version: string } {
  let version = '';

  for (const rawLine of text.split(/\r?\n/)) {
    const header = rawLine.trim().match(/^\/\/\s*VMValue encodings\s*\((.+?)\)\s*$/i);
    if (header) {
      version = header[1].trim();
      break;
    }
  }

  return { version };
}

type HeaderState = { status: 'loading' } | { status: 'error' } | ({ status: 'ready' } & HeaderData);
type OffSection = 'offsets' | 'structs' | 'encryptions';
type OffsetsMode = 'list' | 'raw';

function Offsets({
  section,
  onSectionChange,
}: {
  section: OffSection;
  onSectionChange: (section: OffSection) => void;
}) {
  const [data, setData] = useState<HeaderState>({ status: 'loading' });
  const [offsetsMode, setOffsetsMode] = useState<OffsetsMode>('list');
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState<string | null>(null);
  const timer = useRef(0);

  useEffect(() => {
    let alive = true;
    const base = `${import.meta.env.BASE_URL}robloxoffsets/`;
    const fetchText = (url: string) =>
      fetch(url, { cache: 'no-store' }).then((res) => {
        if (!res.ok) throw new Error(String(res.status));
        if ((res.headers.get('content-type') || '').includes('text/html')) {
          throw new Error('not a static file');
        }
        return res.text();
      });
    const fetchEncryptions = () =>
      fetchText(`${base}encryptions.h`).catch(() => fetchText(`${base}Encryptions.h`));

    Promise.all([
      fetchText(`${base}offsets.h`),
      fetchText(`${base}lua_structs.hpp`),
      fetchEncryptions(),
    ])
      .then(([offsetsText, structsText, encText]) => {
        if (!alive) return;
        const parsed = parseOffsetsHeader(offsetsText);
        const enc = parseEncryptionsHeader(encText);
        setData(
          parsed.cats.length
            ? {
                status: 'ready',
                ...parsed,
                encVersion: enc.version,
                offsetsRaw: offsetsText,
                structsRaw: structsText,
                encRaw: encText,
              }
            : { status: 'error' },
        );
      })
      .catch(() => {
        if (alive) setData({ status: 'error' });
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

  const base = `${import.meta.env.BASE_URL}robloxoffsets/`;
  const showSearch = section === 'offsets' && offsetsMode === 'list';
  const q = query.trim().toLowerCase();
  const groups =
    data.status === 'ready' && showSearch
      ? data.cats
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
    <>
      <header className="off-head">
        <h2 className="off-title">Roblox Offsets</h2>
        <input
          className={`off-search${showSearch ? '' : ' off-search--hidden'}`}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="search"
          aria-label="Search offsets"
          aria-hidden={!showSearch}
          tabIndex={showSearch ? 0 : -1}
          autoComplete="off"
          spellCheck={false}
        />
      </header>

      <div className="off-subtabs">
        <div className="off-subtabs-main" role="tablist" aria-label="Offsets section">
          <button
            type="button"
            role="tab"
            aria-selected={section === 'offsets'}
            className={`off-subtab${section === 'offsets' ? ' on' : ''}`}
            onClick={() => onSectionChange('offsets')}
          >
            Offsets
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={section === 'structs'}
            className={`off-subtab${section === 'structs' ? ' on' : ''}`}
            onClick={() => onSectionChange('structs')}
          >
            Lua Structs
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={section === 'encryptions'}
            className={`off-subtab${section === 'encryptions' ? ' on' : ''}`}
            onClick={() => onSectionChange('encryptions')}
          >
            Encryptions
          </button>
        </div>

        {section === 'offsets' && (
          <div className="off-nestedtabs" role="tablist" aria-label="Offsets view">
            <button
              type="button"
              role="tab"
              aria-selected={offsetsMode === 'list'}
              className={`off-nestedtab${offsetsMode === 'list' ? ' on' : ''}`}
              onClick={() => setOffsetsMode('list')}
            >
              List
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={offsetsMode === 'raw'}
              className={`off-nestedtab${offsetsMode === 'raw' ? ' on' : ''}`}
              onClick={() => setOffsetsMode('raw')}
            >
              Raw
            </button>
          </div>
        )}
      </div>

      <div className="off-body">
        {data.status === 'error' && (
          <p className="off-empty">Could not load offsets.h, lua_structs.hpp or Encryptions.h.</p>
        )}

        {data.status === 'ready' && section === 'offsets' && offsetsMode === 'list' && (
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

        {data.status === 'ready' && section === 'offsets' && offsetsMode === 'raw' && (
          <>
            <div className="off-group-head">
              <span>offsets.h</span>
              <a className="off-link" href={`${base}offsets.h`} download="offsets.h">
                download
              </a>
            </div>
            <pre className="off-raw">{data.offsetsRaw}</pre>
          </>
        )}

        {data.status === 'ready' && section === 'encryptions' && (
          <>
            <div className="off-group-head">
              <span>Encryptions.h</span>
              <a className="off-link" href={`${base}encryptions.h`} download="encryptions.h">
                download
              </a>
            </div>
            <pre className="off-raw">{data.encRaw}</pre>
          </>
        )}

        {data.status === 'ready' && section === 'structs' && (
          <>
            <div className="off-group-head">
              <span>lua_structs.hpp</span>
              <a className="off-link" href={`${base}lua_structs.hpp`} download="lua_structs.hpp">
                download
              </a>
            </div>
            <pre className="off-raw">{data.structsRaw}</pre>
          </>
        )}
      </div>

      <footer className="off-foot">
        <span>
          {data.status === 'ready'
            ? section === 'encryptions'
              ? data.encVersion
              : data.version
            : ''}
        </span>
        <span>verify against your build</span>
      </footer>
    </>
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
    <>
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
    </>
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

type ExecView = 'showcase' | 'changelogs';
type ExecLogsState =
  | { status: 'loading' }
  | { status: 'error' }
  | { status: 'ready'; lines: string[] };

function Executor() {
  const [view, setView] = useState<ExecView>('showcase');
  const [logs, setLogs] = useState<ExecLogsState>({ status: 'loading' });

  useEffect(() => {
    let alive = true;
    fetch(`${import.meta.env.BASE_URL}changelogs/execchangelogs.txt`, { cache: 'no-store' })
      .then((res) => {
        if (!res.ok) throw new Error(String(res.status));
        return res.text();
      })
      .then((text) => {
        if (!alive) return;
        const lines = text
          .split(/\r?\n/)
          .map((line) => line.trim())
          .filter(Boolean);
        setLogs({ status: 'ready', lines });
      })
      .catch(() => {
        if (alive) setLogs({ status: 'error' });
      });
    return () => {
      alive = false;
    };
  }, []);

  return (
    <>
      <header className="off-head">
        <h2 className="off-title">KeepItHalal Roblox Executor</h2>
      </header>

      <div className="off-subtabs">
        <div className="off-subtabs-main" role="tablist" aria-label="Executor section">
          <button
            type="button"
            role="tab"
            aria-selected={view === 'showcase'}
            className={`off-subtab${view === 'showcase' ? ' on' : ''}`}
            onClick={() => setView('showcase')}
          >
            Showcase
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={view === 'changelogs'}
            className={`off-subtab${view === 'changelogs' ? ' on' : ''}`}
            onClick={() => setView('changelogs')}
          >
            Changelogs
          </button>
        </div>

        <div className="off-nestedtabs">
          <a
            className="off-nestedtab off-exec-download"
            href={executorDownload}
            download="KeepItHalalExecutor.exe"
          >
            Download
          </a>
        </div>
      </div>

      <div className="off-body">
        {view === 'showcase' ? (
          <iframe
            className="off-exec-embed"
            src={executorEmbed}
            title="KeepItHalal Roblox Executor showcase"
            allow="fullscreen; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <div className="off-exec-logs">
            {logs.status === 'loading' && <p className="off-empty">loading</p>}
            {logs.status === 'error' && (
              <p className="off-empty">Could not load execchangelogs.txt.</p>
            )}
            {logs.status === 'ready' && logs.lines.length === 0 && (
              <p className="off-empty">No changelogs yet.</p>
            )}
            {logs.status === 'ready' &&
              logs.lines.map((line, i) => (
                <div className="off-exec-log" key={`${i}-${line}`}>
                  {line}
                </div>
              ))}
          </div>
        )}
      </div>

      <footer className="off-foot">
        <span>v1.0.0</span>
        <span>coded by bytez</span>
      </footer>
    </>
  );
}

const ROBLOX_TABS: HubTab[] = [
  { id: 'offsets', label: 'Roblox Offsets' },
  { id: 'executor', label: 'Executor' },
];

const CRACKS_TABS: HubTab[] = [{ id: 'steam', label: 'Steam DRM-Free .so' }];

function RobloxHub() {
  const [view, setView] = useState('offsets');
  const [offSection, setOffSection] = useState<OffSection>('offsets');

  return (
    <section className="offsets offsets--hub">
      <NotchFrame notch={18} />
      <HubTabs items={ROBLOX_TABS} value={view} onChange={setView} label="Roblox section" />
      {view === 'offsets' ? (
        <Offsets section={offSection} onSectionChange={setOffSection} />
      ) : (
        <Executor />
      )}
    </section>
  );
}

function CracksHub() {
  const [view, setView] = useState('steam');

  return (
    <section className="offsets offsets--hub">
      <NotchFrame notch={18} />
      <HubTabs items={CRACKS_TABS} value={view} onChange={setView} label="Cracks section" />
      {view === 'steam' && <Stubs />}
    </section>
  );
}

const panels: Record<string, ReactNode> = {
  Home: <HomeCard />,
  Roblox: <RobloxHub />,
  Cracks: <CracksHub />,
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
