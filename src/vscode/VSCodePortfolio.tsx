// src/vscode/VSCodePortfolio.tsx
import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent as ReactKeyboardEvent } from "react";
import "../vscode.css";
import {
  FILES,
  DIRS,
  DIR_COLORS,
  START,
  PATHS,
  GITHUB,
  TECH_GROUPS,
  TECH_ICON,
  URLS,
  IC,
  MAIN_PROJECTS,
  SUP_PROJECTS,
  ABOUT_IMAGES,
  SOCIALS,
  SOCIAL_LINKS,
  THEMES,
  ICON_THEMES,
  KEYS,
  type PFile,
  type ProjectView,
} from "./data";

const GH_PATH =
  "M9 19c-4 1.500-4-2-6-2m12 4v-3.500c0-1 .1-1.400-.5-2 2.800-.3 5.500-1.400 5.500-6a4.600 4.600 0 0 0-1.300-3.200 4.200 4.200 0 0 0-.1-3.200s-1.100-.3-3.500 1.300a12 12 0 0 0-6.200 0C6.500 2.800 5.400 3.100 5.400 3.100a4.200 4.200 0 0 0-.1 3.200A4.600 4.600 0 0 0 4 9.500c0 4.600 2.700 5.700 5.500 6-.6.600-.6 1.200-.5 2V21";

const GUT = Array.from({ length: 160 }, (_, i) => i + 1).join("\n");

const cv = (v: string | number): CSSProperties => ({ "--c": v } as CSSProperties);

function Icon({ d, cls }: { d: string; cls?: string }) {
  return (
    <svg className={`i ${cls ?? "s"}`} viewBox="0 0 24 24">
      <path d={d} />
    </svg>
  );
}

function FileIcon({ f }: { f: PFile }) {
  return (
    <svg className="i s fic" style={cv(f.c)} viewBox="0 0 24 24">
      <path d={f.i} />
    </svg>
  );
}

function Chip({ t, cls }: { t: string; cls?: string }) {
  const x = IC[t] ?? ["#333", "#fff", t.charAt(0)];
  return (
    <u className={cls ?? ""} style={{ background: x[0], color: x[1] }}>
      {x[2]}
    </u>
  );
}

function AnimatedNumber({ value, suffix }: { value: number; suffix: string }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (rm) {
      setN(value);
      return;
    }
    let raf = 0;
    let start: number | null = null;
    const step = (ts: number) => {
      start = start ?? ts;
      const p = Math.min((ts - start) / 900, 1);
      setN(Math.round(value * p));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [value]);
  return (
    <>
      {n}
      {suffix}
    </>
  );
}

interface LbState {
  gallery: string[];
  index: number;
  title: string;
}

function Lightbox({
  lb,
  setLb,
}: {
  lb: LbState;
  setLb: (s: LbState | null) => void;
}) {
  const nav = (d: number) => {
    const n = lb.gallery.length;
    setLb({ ...lb, index: (lb.index + d + n) % n });
  };
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLb(null);
      else if (e.key === "ArrowLeft") nav(-1);
      else if (e.key === "ArrowRight") nav(1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lb]);
  return (
    <div className="lb" onClick={() => setLb(null)}>
      <button
        className="lbx"
        onClick={(e) => {
          e.stopPropagation();
          setLb(null);
        }}
      >
        ×
      </button>
      {lb.gallery.length > 1 && (
        <button
          className="lbn"
          onClick={(e) => {
            e.stopPropagation();
            nav(-1);
          }}
        >
          ‹
        </button>
      )}
      <img src={lb.gallery[lb.index]} alt={lb.title} onClick={(e) => e.stopPropagation()} />
      {lb.gallery.length > 1 && (
        <button
          className="lbn r"
          onClick={(e) => {
            e.stopPropagation();
            nav(1);
          }}
        >
          ›
        </button>
      )}
      <div className="lbtitle">
        {lb.title} — {lb.index + 1}/{lb.gallery.length}
      </div>
    </div>
  );
}

function ProjectsPane({
  projects,
  title,
  comment,
  heading,
  onOpen,
}: {
  projects: ProjectView[];
  title: string;
  comment: string;
  heading: string;
  onOpen: (gallery: string[], index: number, title: string) => void;
}) {
  const [sel, setSel] = useState(0);
  const [img, setImg] = useState(0);
  const [more, setMore] = useState(false);
  const p = projects[sel];
  const gallery = p.gallery.length ? p.gallery : [p.cover];
  const idx = Math.min(img, gallery.length - 1);
  const thumbs = gallery;
  const long = p.desc.length > 720;
  const desc = more || !long ? p.desc : p.desc.slice(0, 720).trimEnd() + "…";
  const pick = (i: number) => {
    setSel(i);
    setImg(0);
    setMore(false);
  };

  return (
    <>
      <div className="cm">{comment}</div>
      <h1 className="big" style={{ marginTop: 8, marginBottom: 10 }}>
        {heading}
      </h1>
      <div className="cm" style={{ marginTop: 8 }}>
        export const <b>{title}</b> = [
      </div>
      <div className="proj">
        <div className="list">
          {projects.map((pr, i) => (
            <button key={pr.name} className={i === sel ? "on" : undefined} onClick={() => pick(i)}>
              <img className="pico" src={pr.cover} alt="" loading="lazy" />
              <span className="ptx">
                <b>
                  {("0" + (i + 1)).slice(-2)} "{pr.name}"
                </b>
                <small>{pr.subtitle}</small>
              </span>
            </button>
          ))}
        </div>
        <div className="prev">
          <div className="bar">
            <span>PREVIEW · {p.name}</span>
          </div>
          <div className="shot" onClick={() => onOpen(gallery, idx, p.name)}>
            <img className="shotimg" src={gallery[idx]} alt={p.name} loading="lazy" />
          </div>
          {thumbs.length > 1 && (
            <div className="thumbs">
              {thumbs.map((src, i) => (
                <button
                  key={src + i}
                  className={i === idx ? "on" : undefined}
                  onClick={() => setImg(i)}
                >
                  <img src={src} alt="" loading="lazy" />
                </button>
              ))}
            </div>
          )}
          <div className="desc">
            <h2>{p.name}</h2>
            <div className="sub">{p.subtitle}</div>
            <div className="tx">{desc}</div>
            {long && (
              <button className="more" onClick={() => setMore((m) => !m)}>
                {more ? "See less" : "See more"}
              </button>
            )}
            <div>
              {p.tags.map((t) => (
                <span className="tag" key={t}>
                  {TECH_ICON[t] ? (
                    <img className="tagico" src={TECH_ICON[t]} alt="" loading="lazy" />
                  ) : (
                    <Chip t={t} />
                  )}
                  {t}
                </span>
              ))}
            </div>
            <div className="acts">
              {p.github && (
                <a href={p.github} target="_blank" rel="noopener noreferrer">
                  <Icon d="M8 7l-5 5 5 5M16 7l5 5-5 5" />
                  View source code
                </a>
              )}
              {p.tiktok && (
                <a href={p.tiktok} target="_blank" rel="noopener noreferrer">
                  <Icon d="M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM10 8l6 4-6 4z" />
                  Watch demo video
                </a>
              )}
              {p.link && (
                <a href={p.link} target="_blank" rel="noopener noreferrer">
                  <Icon d="M14 3h7v7M21 3l-9 9M10 5H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5" />
                  Live site
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="cm">];</div>
    </>
  );
}

function Picker({
  title,
  items,
  current,
  onPick,
  onCancel,
}: {
  title: string;
  items: [string, string][];
  current: number;
  onPick: (i: number) => void;
  onCancel: () => void;
}) {
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(current);
  const vis = items
    .map((it, i) => ({ i, label: it[0], group: it[1] }))
    .filter((x) => x.label.toLowerCase().includes(q.toLowerCase()));
  const move = (dir: number) => {
    if (!vis.length) return;
    let p = vis.findIndex((x) => x.i === sel);
    if (p < 0) p = 0;
    p = (p + dir + vis.length) % vis.length;
    setSel(vis[p].i);
  };
  const onKey = (e: ReactKeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") onCancel();
    else if (e.key === "ArrowDown") {
      e.preventDefault();
      move(1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      move(-1);
    } else if (e.key === "Enter") {
      e.preventDefault();
      const target = vis.some((x) => x.i === sel) ? sel : vis[0]?.i;
      if (target !== undefined) onPick(target);
    }
  };
  return (
    <div
      className="qp"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onCancel();
      }}
    >
      <div className="qb">
        <input
          autoFocus
          placeholder={title}
          value={q}
          onChange={(e) => setQ(e.target.value)}
          onKeyDown={onKey}
        />
        <div className="ql">
          {vis.map((x, n) => (
            <Fragment key={x.i}>
              {(n === 0 || vis[n - 1].group !== x.group) && <div className="qh">{x.group}</div>}
              <div
                className={"qi" + (x.i === sel ? " on" : "")}
                onMouseEnter={() => setSel(x.i)}
                onClick={() => onPick(x.i)}
              >
                {x.label}
                {x.i === current && <small>current</small>}
              </div>
            </Fragment>
          ))}
          {!vis.length && <div className="qh">No matches</div>}
        </div>
      </div>
    </div>
  );
}

export default function VSCodePortfolio() {
  const initial = () => {
    const h = (window.location.hash || "").slice(1);
    return FILES.some((f) => f.id === h) ? h : "welcome";
  };
  const initTheme = () => {
    try {
      const v = parseInt(localStorage.getItem("thI") || "0", 10);
      return THEMES[v] ? v : 0;
    } catch {
      return 0;
    }
  };
  const initIcons = () => {
    try {
      return parseInt(localStorage.getItem("icI") || "0", 10) ? 1 : 0;
    } catch {
      return 0;
    }
  };

  const [active, setActive] = useState<string>(initial);
  const [typed, setTyped] = useState("");
  const [collapsed, setCollapsed] = useState(true);
  const [dirs, setDirs] = useState<Record<string, boolean>>({});
  const [out, setOut] = useState<{ t: string; c?: string }[]>([]);
  const [termVal, setTermVal] = useState("");
  const [lb, setLb] = useState<LbState | null>(null);
  const [themeIndex, setThemeIndex] = useState<number>(initTheme);
  const [iconIndex, setIconIndex] = useState<number>(initIcons);
  const [menu, setMenu] = useState(false);
  const [picker, setPicker] = useState<null | "theme" | "icons">(null);

  const scrollRef = useRef<HTMLDivElement>(null);
  const orbCanvas = useRef<HTMLCanvasElement>(null);
  const orbUpdate = useRef<() => void>(() => {});

  const file = FILES.find((f) => f.id === active) ?? FILES[0];
  const isDark = (THEMES[themeIndex] ?? THEMES[0])[1] !== "light themes";
  const logo = process.env.PUBLIC_URL + (isDark ? "/jmh-logo-light.png" : "/jmh-logo.png");
  const avatar = process.env.PUBLIC_URL + (isDark ? "/jmh-light.png" : "/jmh.png");

  const go = useCallback((id: string) => {
    setActive(id);
    try {
      window.history.replaceState(null, "", "#" + id);
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [active]);

  useEffect(() => {
    const hide = () => {
      const boot = document.getElementById("boot");
      if (!boot) return;
      boot.style.opacity = "0";
      window.setTimeout(() => boot.remove(), 400);
    };
    const started = (window as unknown as { __bootStart?: number }).__bootStart || Date.now();
    const remain = Math.max(0, 2000 - (Date.now() - started));
    const t = window.setTimeout(() => requestAnimationFrame(hide), remain);
    return () => window.clearTimeout(t);
  }, []);

  // Apply color theme
  useEffect(() => {
    const t = (THEMES[themeIndex] ?? THEMES[0])[2];
    KEYS.forEach((k, j) => document.documentElement.style.setProperty("--" + k, t[j]));
    document.documentElement.style.colorScheme =
      (THEMES[themeIndex] ?? THEMES[0])[1] === "light themes" ? "light" : "dark";
    try {
      localStorage.setItem("thI", String(themeIndex));
    } catch {
      /* ignore */
    }
    orbUpdate.current();
  }, [themeIndex]);

  // Apply file icon theme
  useEffect(() => {
    document.documentElement.setAttribute("data-icons", iconIndex ? "mono" : "color");
    try {
      localStorage.setItem("icI", String(iconIndex));
    } catch {
      /* ignore */
    }
  }, [iconIndex]);

  // Typing tagline
  useEffect(() => {
    const tw = "Full Stack Developer";
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (rm) {
      setTyped(tw);
      return;
    }
    let i = 0;
    let t: number | undefined;
    const run = () => {
      i += 1;
      setTyped(tw.slice(0, i));
      if (i < tw.length) t = window.setTimeout(run, 70);
    };
    const start = window.setTimeout(run, 500);
    return () => {
      window.clearTimeout(start);
      if (t) window.clearTimeout(t);
    };
  }, []);

  // Reveal animations
  useEffect(() => {
    const map: Record<string, string> = {
      welcome: ".hero>div:first-child>*,.start button",
      projects: ".list button,.prev",
      supportive: ".list button,.prev",
      tech: ".head,.tech h3,.tool",
      github: ".head,.box,.st,.lbl,.repo",
      about: "h1,.q,p,.xp>div,.ed li",
      contact: "h1,.row,.btn",
    };
    Object.keys(map).forEach((id) => {
      const pane = document.getElementById(id);
      if (!pane) return;
      let i = 0;
      pane.querySelectorAll(map[id]).forEach((el) => {
        el.classList.add("rv");
        (el as HTMLElement).style.setProperty("--i", String(Math.min(i++, 16)));
      });
    });
  }, []);

  // Three.js orb
  useEffect(() => {
    const THREE = (window as unknown as { THREE?: any }).THREE;
    const canvas = orbCanvas.current;
    if (!THREE || !canvas) return;
    let R: any;
    try {
      R = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    } catch {
      return;
    }
    R.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    const sc = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(40, 1.15, 0.1, 100);
    cam.position.z = 9;
    const LM: any[] = [];
    const wm = (c: number, o: number) => {
      const m = new THREE.LineBasicMaterial({ color: c, transparent: true, opacity: o });
      LM.push(m);
      return m;
    };
    sc.add(new THREE.AmbientLight(0xffffff, 0.45));
    const dl = new THREE.DirectionalLight(0xffffff, 1.2);
    dl.position.set(-3, 3, 5);
    sc.add(dl);
    const root = new THREE.Group();
    sc.add(root);
    const SM = new THREE.MeshStandardMaterial({ color: 0xdadada, metalness: 0.1, roughness: 0.25 });
    root.add(new THREE.Mesh(new THREE.SphereGeometry(1.15, 48, 48), SM));
    const cage = new THREE.LineSegments(
      new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(1.95, 1)),
      wm(0xc4c4c4, 0.85)
    );
    root.add(cage);
    const ring = (rx: number, ry: number, rot: number[]) => {
      const pts: any[] = [];
      for (let i = 0; i <= 160; i++) {
        const a = (i / 160) * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.cos(a) * rx, Math.sin(a) * ry, 0));
      }
      const l = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), wm(0x8a8a8a, 0.95));
      l.rotation.set(rot[0], rot[1], rot[2]);
      root.add(l);
      return l;
    };
    const r1 = ring(3.3, 1.45, [0, 0, -0.12]);
    const r2 = ring(3.1, 1.15, [0.25, 0, 2.0]);
    const fl = new THREE.Group();
    sc.add(fl);
    const items: any[] = [];
    const add = (m: any, x: number, y: number, z: number, sp: number) => {
      m.position.set(x, y, z || 0);
      m.userData = { x, y, sp, ph: items.length * 1.7 };
      fl.add(m);
      items.push(m);
    };
    add(
      new THREE.LineSegments(
        new THREE.WireframeGeometry(new THREE.BoxGeometry(0.65, 0.65, 0.65)),
        wm(0xcfcfcf, 1)
      ),
      -2.8,
      1.65,
      0,
      1
    );
    add(
      new THREE.Mesh(
        new THREE.TorusGeometry(0.5, 0.2, 20, 40),
        new THREE.MeshStandardMaterial({ color: 0xa8a8a8, metalness: 0.2, roughness: 0.4 })
      ),
      3.3,
      1.9,
      0,
      -1.2
    );
    add(
      new THREE.LineSegments(
        new THREE.WireframeGeometry(new THREE.OctahedronGeometry(0.9)),
        wm(0xcfcfcf, 1)
      ),
      3.45,
      -1.45,
      0,
      0.8
    );
    add(
      new THREE.LineSegments(
        new THREE.WireframeGeometry(new THREE.OctahedronGeometry(0.4)),
        wm(0xcfcfcf, 1)
      ),
      -2.4,
      -2.1,
      0,
      -1.5
    );
    const N = 260;
    const pos = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 14;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 9;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 6 - 1;
    }
    const pg = new THREE.BufferGeometry();
    pg.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    sc.add(
      new THREE.Points(
        pg,
        new THREE.PointsMaterial({ color: 0x9a9a9a, size: 0.035, transparent: true, opacity: 0.8 })
      )
    );
    let tx = 0;
    let ty = 0;
    const RMo = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mm = (e: MouseEvent) => {
      tx = e.clientX / window.innerWidth - 0.5;
      ty = e.clientY / window.innerHeight - 0.5;
    };
    const tm = (e: TouchEvent) => {
      const t = e.touches[0];
      tx = t.clientX / window.innerWidth - 0.5;
      ty = t.clientY / window.innerHeight - 0.5;
    };
    window.addEventListener("mousemove", mm);
    window.addEventListener("touchmove", tm, { passive: true });
    let cw = 0;
    const fit = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (w && w !== cw) {
        cw = w;
        R.setSize(w, h, false);
      }
    };
    const t0 = performance.now();
    let raf = 0;
    const loop = (now: number) => {
      fit();
      const t = (now - t0) / 1000;
      if (!RMo) {
        root.rotation.y += (tx * 1.6 - root.rotation.y) * 0.05 + 0.002;
        root.rotation.x += (ty * 1.0 - root.rotation.x) * 0.05;
        cage.rotation.y = t * 0.25;
        cage.rotation.x = t * 0.12;
        r1.rotation.z = -0.12 + Math.sin(t * 0.4) * 0.06;
        r2.rotation.z = 2 + t * 0.08;
        fl.position.x += (-tx * 0.7 - fl.position.x) * 0.05;
        fl.position.y += (ty * 0.7 - fl.position.y) * 0.05;
        items.forEach((m) => {
          const u = m.userData;
          m.rotation.x = t * 0.5 * u.sp;
          m.rotation.y = t * 0.7 * u.sp;
          m.position.y = u.y + Math.sin(t * 0.9 + u.ph) * 0.18;
        });
      }
      R.render(sc, cam);
      raf = requestAnimationFrame(loop);
    };
    const orbTheme = () => {
      const cs = getComputedStyle(document.documentElement);
      const a = cs.getPropertyValue("--orb").trim();
      const l = cs.getPropertyValue("--orbl").trim();
      if (a) SM.color.set(a);
      if (l) LM.forEach((m) => m.color.set(l));
    };
    orbUpdate.current = orbTheme;
    orbTheme();
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", mm);
      window.removeEventListener("touchmove", tm);
      try {
        R.dispose();
      } catch {
        /* ignore */
      }
    };
  }, []);

  const openLb = (gallery: string[], index: number, title: string) =>
    setLb({ gallery, index, title });

  const runCommand = (raw: string) => {
    const v = raw.trim();
    if (!v) return;
    const a = v.split(/\s+/);
    const cmd = a[0].toLowerCase();
    const next: { t: string; c?: string }[] = [{ t: "justine@portfolio:~$ " + v }];
    if (cmd === "help") {
      next.push({ t: "Commands: help, ls, cat <file>, open <file>, whoami, contact, clear" });
    } else if (cmd === "ls") {
      next.push({ t: FILES.map((f) => f.n).join("   ") });
    } else if (cmd === "whoami") {
      next.push({ t: "Justine M. Hilario, Full Stack Developer, Malolos City, Bulacan, PH" });
    } else if (cmd === "contact") {
      next.push({ t: "JustineMHilario@gmail.com · +63 964 998 8401" });
    } else if (cmd === "clear") {
      setOut([]);
      return;
    } else if (cmd === "cat" || cmd === "open") {
      const m = FILES.find((f) => f.n === a[1] || f.id === a[1]);
      if (m) {
        go(m.id);
        next.push({ t: "opened " + m.n });
      } else {
        next.push({ t: "file not found: " + (a[1] || ""), c: "cm" });
      }
    } else {
      next.push({ t: 'command not found: ' + cmd + '. Type "help".', c: "cm" });
    }
    setOut((prev) => [...prev, ...next]);
  };

  const cells = [];
  for (let c = 0; c < 58; c++) {
    for (let r = 0; r < 7; r++) {
      cells.push(
        <i
          key={`${c},${r}`}
          className={GITHUB.cells[`${c},${r}`] ? "a" : undefined}
          style={{ "--d": c * 12 + r * 6 + "ms" } as CSSProperties}
        />
      );
    }
  }

  const persistReset = () => {
    setThemeIndex(0);
    setIconIndex(0);
  };

  return (
    <div className={`win${collapsed ? " col" : ""}`} id="win">
      <div className="title">
        <div className="dots">
          <i style={{ background: "#ff5f57" }} />
          <i style={{ background: "#febc2e" }} />
          <i style={{ background: "#28c840" }} />
        </div>
        <div className="menu">
          <span>File</span>
          <span>Edit</span>
          <span>View</span>
          <span>Go</span>
          <span>Run</span>
          <span>Terminal</span>
          <span>Help</span>
        </div>
        <div className="cmd">{file.n} — justine-hilario</div>
      </div>

      <nav className="act">
        {FILES.map((f) => (
          <button
            key={f.id}
            className={active === f.id ? "on" : undefined}
            title={f.n}
            onClick={() => go(f.id)}
          >
            <Icon d={f.a} cls="" />
          </button>
        ))}
        <div
          className="gear"
          title="Settings"
          role="button"
          tabIndex={0}
          onClick={(e) => {
            e.stopPropagation();
            setMenu((m) => !m);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setMenu((m) => !m);
            }
          }}
        >
          <Icon d={PATHS.gear} cls="" />
        </div>
      </nav>

      {menu && (
        <>
          <div style={{ position: "fixed", inset: 0, zIndex: 39 }} onClick={() => setMenu(false)} />
          <div className="cmenu on" style={{ left: 54, bottom: 40, top: "auto", right: "auto" }}>
            <div
              onClick={() => {
                setPicker("theme");
                setMenu(false);
              }}
            >
              Color Theme
            </div>
            <div
              onClick={() => {
                setPicker("icons");
                setMenu(false);
              }}
            >
              File Icon Theme
            </div>
            <div className="sep" />
            <div
              onClick={() => {
                persistReset();
                setMenu(false);
              }}
            >
              Reset Appearance
            </div>
          </div>
        </>
      )}

      <aside className="side">
        <h6>EXPLORER</h6>
        <div className="tree">
          <div className="root">
            <Icon d={PATHS.chev} cls="s" />
            JUSTINE-PORTFOLIO
          </div>
          {DIRS.map((d) => (
            <div key={d}>
              <div
                className={"dir" + (dirs[d] ? " cl" : "")}
                onClick={() => setDirs((c) => ({ ...c, [d]: !c[d] }))}
              >
                <Icon d={PATHS.chev} cls="s ch" />
                <svg className="i s fic" style={cv(DIR_COLORS[d])} viewBox="0 0 24 24">
                  <path d={PATHS.f} />
                </svg>
                {d}
              </div>
              <div className="grp">
                {FILES.filter((f) => f.d === d).map((f) => (
                  <button
                    key={f.id}
                    className={"f" + (active === f.id ? " on" : "")}
                    onClick={() => go(f.id)}
                  >
                    <FileIcon f={f} />
                    {f.n}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="me">
          <img className="av" src={process.env.PUBLIC_URL + "/jmh-light.png"} alt="JMH" style={{ filter: isDark ? "none" : "invert(1) brightness(0.2)" }} />
          <div>
            <b>Justine M. Hilario</b>
            <small>Full Stack Developer</small>
          </div>
        </div>
      </aside>

      <div className="main">
        <div className="tabs">
          {FILES.map((f) => (
            <button
              key={f.id}
              className={"tab" + (active === f.id ? " on" : "")}
              onClick={() => go(f.id)}
            >
              <FileIcon f={f} />
              {f.n}
              <span className="x">×</span>
            </button>
          ))}
        </div>
        <div className="crumb">
          justine-portfolio › {file.d} › <FileIcon f={file} />
          {file.n}
        </div>

        <div className="scroll" ref={scrollRef}>
          <div className="wrap">
            <div className="gut">{GUT}</div>

            {/* WELCOME */}
            <section className={"pane" + (active === "welcome" ? " on" : "")} id="welcome">
              <div className="hero">
                <div>
                  <div className="cm">
                    import {"{ "}
                    <b>Developer</b>
                    {" }"} from "@bulacan/ph";
                  </div>
                  <div className="cm mt">{"// Hello, World! I’m"}</div>
                  <div className="name">
                    Justine <span>M. Hilario</span>
                  </div>
                  <div className="tp">
                    &lt;<span>{typed}</span>
                    <i className="caret" />
                    /&gt;
                  </div>
                  <p className="lead">
                    Full Stack Developer with 3+ years of hands-on experience in building and maintaining scalable
                    web applications using React, TypeScript, Laravel, and MySQL. Experienced in end-to-end system development, collaborating with teams and delivering internal and client-facing business systems.
                    Focused on clean code, performance and continuous learning.
                  </p>
                  <div className="stats">
                    <div className="st">
                      <b>
                        <AnimatedNumber value={3} suffix="+" />
                      </b>
                      <small>Years of experience</small>
                    </div>
                    <div className="st">
                      <b>
                        <AnimatedNumber value={5} suffix="" />
                      </b>
                      <small>Companies &amp; contracts</small>
                    </div>
                    <div className="st">
                      <b>
                        <AnimatedNumber value={3} suffix="" />
                      </b>
                      <small>Countries served</small>
                    </div>
                  </div>
                  <div className="lbl">START</div>
                  <div className="start">
                    {START.map(([id, label]) => {
                      const f = FILES.find((q) => q.id === id)!;
                      return (
                        <button key={id} onClick={() => go(id)}>
                          <FileIcon f={f} />
                          {label}
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div className="orb">
                  <canvas id="orb3d" ref={orbCanvas} />
                  <div className="hint"><img className="jmh-mark" src={process.env.PUBLIC_URL + "/jmh-logo-light.png"} alt="JMH" style={{ filter: isDark ? "none" : "invert(1) brightness(0.2)" }} />move your cursor</div>
                </div>
              </div>
            </section>

            {/* PROJECTS */}
            <section className={"pane" + (active === "projects" ? " on" : "")} id="projects">
              <ProjectsPane
                projects={MAIN_PROJECTS}
                title="projects"
                comment="// 7 main projects found · click one to preview"
                heading="Main projects"
                onOpen={openLb}
              />
            </section>

            {/* SUPPORTIVE */}
            <section
              className={"pane" + (active === "supportive" ? " on" : "")}
              id="supportive"
            >
              <ProjectsPane
                projects={SUP_PROJECTS}
                title="supportiveProjects"
                comment="// 5 company projects I supported as part of a team · click one to preview"
                heading="Supportive projects"
                onOpen={openLb}
              />
            </section>

            {/* TECH */}
            <section className={"pane tech" + (active === "tech" ? " on" : "")} id="tech">
              <div className="head">
                <div>
                  <div className="cm">
                    {"// tech-stack.json · click any tool to visit its official site"}
                  </div>
                  <h1 className="big" style={{ marginTop: 8 }}>
                    Tech I work with
                  </h1>
                </div>
                <div className="cm">
                  <b style={{ font: "700 26px var(--sans)" }}>{TECH_GROUPS.reduce((n, [, t]) => n + t.length, 0)}</b> tools · {TECH_GROUPS.length} categories
                </div>
              </div>
              <div>
                {TECH_GROUPS.map(([g, tools]) => (
                  <div key={g}>
                    <h3>
                      <b>"{g}"</b>: [ {tools.length} ]
                    </h3>
                    <div className="g5">
                      {tools.map((t) => (
                        <a
                          key={t}
                          className="tool"
                          href={URLS[t]}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <img
                            className="lgo-img"
                            src={TECH_ICON[t]}
                            alt={t}
                            loading="lazy"
                          />
                          <span>
                            <b>{t.replace(" (MSSQL)", " (MS…)").replace("Visual Studio Code (VS Code)", "VS Code")}</b>
                            <small>{g.replace("_", " ").replace(/^./, (m) => m.toUpperCase())}</small>
                          </span>
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* GITHUB */}
            <section className={"pane" + (active === "github" ? " on" : "")} id="github">
              <div className="head">
                <div className="gh">
                  <div className="ghi">
                    <Icon d={GH_PATH} cls="" />
                  </div>
                  <div>
                    <div className="cm">$ git log --author=justine --since=1.year</div>
                    <h1 style={{ fontSize: 32 }}>@justinem10281996</h1>
                  </div>
                </div>
                <a
                  className="btn"
                  href="https://github.com/justinem10281996"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit my GitHub ↗
                </a>
              </div>
              <div className="box">
                <div>
                  <b>{GITHUB.contributions}</b> contributions in the last year ·{" "}
                  <span className="cm">live from GitHub</span>
                </div>
                <div className="ml">
                  {GITHUB.months.map((m) => (
                    <span key={m[0] + m[1]} style={{ left: m[1] * 14 }}>
                      {m[0]}
                    </span>
                  ))}
                </div>
                <div className="cal">{cells}</div>
                <div className="lg2">
                  Less <i style={{ background: "var(--line)" }} />
                  <i style={{ background: "var(--acc)", opacity: 0.3 }} />
                  <i style={{ background: "var(--acc)", opacity: 0.55 }} />
                  <i style={{ background: "var(--acc)", opacity: 0.8 }} />
                  <i style={{ background: "var(--acc)" }} /> More
                </div>
              </div>
              <div className="sts">
                <div className="st">
                  <b>{GITHUB.contributions}</b>
                  <small>Total contributions</small>
                </div>
                <div className="st">
                  <b>{GITHUB.activeDays}</b>
                  <small>Active days</small>
                </div>
                <div className="st">
                  <b>{GITHUB.longestStreak}</b>
                  <small>Longest streak</small>
                </div>
                <div className="st">
                  <b>{GITHUB.currentStreak}</b>
                  <small>Current streak</small>
                </div>
                <div className="st">
                  <b>{GITHUB.publicRepos}</b>
                  <small>Public repos</small>
                </div>
                <div className="st">
                  <b>{GITHUB.busiest}</b>
                  <small>Busiest month</small>
                </div>
              </div>
              <div className="lbl">PUBLIC REPOSITORIES</div>
              <div className="repos">
                {GITHUB.repos.map((r) => (
                  <div className="repo" key={r.name}>
                    <em>↗</em>
                    <b>▯ {r.name}</b>
                    {r.desc}
                    <br />
                    <small>
                      <span style={{ color: "#3178c6" }}>●</span> TypeScript &nbsp;☆ 0
                    </small>
                  </div>
                ))}
              </div>
              <p
                className="cm"
                style={{ maxWidth: 820, font: "14px/1.7 var(--sans)", marginTop: 26 }}
              >
                I keep this graph public and unfiltered on purpose. It is the most honest way to
                show that I am actually writing code, not just talking about it. Most of my client
                and company work lives in private repositories.
              </p>
            </section>

            {/* ABOUT */}
            <section className={"pane md" + (active === "about" ? " on" : "")} id="about">
              <h1># About me</h1>
              <div className="q">
                Full Stack Developer from Bulacan, Philippines, building internal and client-facing
                business systems end to end.
              </div>
              <p>
                I’ve worked with teams across the Philippines, Papua New Guinea, and Australia,
                shipping HR, inventory, POS, and document management systems. I care about clean
                code, performance, and always learning something new.
              </p>
              <div className="aboutpics">
                {ABOUT_IMAGES.map((src) => (
                  <button key={src} onClick={() => openLb(ABOUT_IMAGES, ABOUT_IMAGES.indexOf(src), "Justine M. Hilario")}>
                    <img src={src} alt="Justine M. Hilario" loading="lazy" />
                  </button>
                ))}
              </div>
              <p style={{ font: "13px var(--mono)" }}>
                <b>**location**</b>: Malolos City, Bulacan, PH
              </p>
              <h1 style={{ fontSize: 28, margin: "34px 0 4px" }}>## Experience</h1>
              <div className="xp">
                <div>
                  <small>
                    Jan 2026 — Jun 2026
                    <br />
                    Remote
                  </small>
                  <span>
                    <b>Contract Web Developer</b>
                    <em>LATEST</em>
                    <ul>
                      <li>Developed DocuManage, an internal Document Management System, using React.</li>
                      <li>Built GadgetPro, an Inventory POS / Store Management System, using React and Laravel.</li>
                      <li>Designed inventory modules for stock monitoring, materials handling, and sales reporting.</li>
                    </ul>
                  </span>
                </div>
                <div>
                  <small>
                    Apr 2025 — Jan 2026
                    <br />
                    Bangalow Proprietary Limited Company
                    <br />
                    Philippines, Papua New Guinea, Australia
                  </small>
                  <span>
                    <b>Junior Programmer</b>
                    <ul>
                      <li>Contributed to the development and maintenance of internal and client-facing web applications.</li>
                      <li>Assisted in implementing features, fixing bugs, and enhancing system performance.</li>
                      <li>Collaborated with senior developers to meet project requirements and deadlines.</li>
                      <li>Participated in code reviews and followed best practices for maintainable code.</li>
                    </ul>
                  </span>
                </div>
                <div>
                  <small>
                    Sep 2024 — Mar 2025
                    <br />
                    Remote
                  </small>
                  <span>
                    <b>Contract Web Developer</b>
                    <ul>
                      <li>Developed an HR Management System from scratch for internal business operations.</li>
                      <li>Designed and implemented modules including employee records, attendance tracking, and HR workflows.</li>
                      <li>Built full-stack features using modern web technologies.</li>
                    </ul>
                  </span>
                </div>
                <div>
                  <small>
                    Jun 2023 — Dec 2023
                    <br />
                    Lloyd Laboratories, Inc.
                    <br />
                    Malolos City, Bulacan
                  </small>
                  <span>
                    <b>Junior Programmer</b>
                    <ul>
                      <li>Built and maintained internal web applications for business operations.</li>
                      <li>Enhanced system features and resolved technical issues efficiently.</li>
                      <li>Worked closely with the development team to meet project milestones.</li>
                      <li>Applied coding best practices to ensure maintainable and reliable code.</li>
                    </ul>
                  </span>
                </div>
                <div>
                  <small>
                    Nov 2021 — Jan 2023
                    <br />
                    GP Next Solution, Inc.
                    <br />
                    Quezon City
                  </small>
                  <span>
                    <b>Software Engineer</b>
                    <ul>
                      <li>Designed, developed, and maintained web applications for external clients.</li>
                      <li>Built reusable and efficient front-end and back-end components.</li>
                      <li>Collaborated with cross-functional teams on UI, backend logic, and database design.</li>
                      <li>Ensured system reliability, performance, and code quality.</li>
                    </ul>
                  </span>
                </div>
              </div>
              <h1 style={{ fontSize: 28, margin: "34px 0 18px" }}>## Education</h1>
              <ul className="ed">
                <li>
                  <b>BS in Information System</b>
                  <small>Bulacan Polytechnic College · 2017 — 2021</small>
                </li>
                <li>
                  <b>Computer Hardware Servicing NC II</b>
                  <small>Bulacan Polytechnic College · 2014 — 2016</small>
                </li>
              </ul>
            </section>

            {/* CONTACT */}
            <section className={"pane" + (active === "contact" ? " on" : "")} id="contact">
              <div className="cm">
                #!/usr/bin/env bash
                <br /># Let’s build something together.
              </div>
              <h1
                className="big"
                style={{ margin: "34px 0 28px", fontSize: "clamp(34px,5vw,56px)" }}
              >
                Have a project in mind?
              </h1>
              <a className="row" href={SOCIALS.email}>
                <svg className="i s" viewBox="0 0 24 24">
                  <path d="M3 5h18v14H3zM3 7l9 7 9-7" />
                </svg>
                <span>
                  <b className="k">EMAIL =</b>"JustineMHilario@gmail.com"
                </span>
                <i className="ar">↗</i>
              </a>
              <a className="row" href="tel:+639649988401">
                <svg className="i s" viewBox="0 0 24 24">
                  <path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
                </svg>
                <span>
                  <b className="k">PHONE =</b>"+63 964 998 8401"
                </span>
                <i className="ar">↗</i>
              </a>
              <div className="row">
                <svg className="i s" viewBox="0 0 24 24">
                  <path d="M12 21s-7-6-7-11a7 7 0 0 1 14 0c0 5-7 11-7 11z" />
                  <circle cx="12" cy="10" r="2.500" />
                </svg>
                <span>
                  <b className="k">LOCATION =</b>"Malolos City, Bulacan, PH"
                </span>
              </div>
              <div className="soc">
                <span className="cm">for</span>
                <b>link</b>
                <span className="cm">in</span>
                {SOCIAL_LINKS.map((s) => (
                  <a
                    key={s.label}
                    className="slink"
                    href={s.href}
                    target={s.href.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                  >
                    <svg className="i" viewBox="0 0 24 24">
                      <path d={s.icon} />
                    </svg>
                    {s.label}
                  </a>
                ))}
                <span className="cm">;</span>
                <span className="cm">do</span>
                <b>open $link;</b>
                <span className="cm">done</span>
              </div>
              <a
                className="btn"
                href={SOCIALS.resume}
                download="Justine_Hilario_Resume.pdf"
              >
                <svg className="i s" viewBox="0 0 24 24">
                  <path d="M12 3v12M7 10l5 5 5-5M5 21h14" />
                </svg>
                Download Resume (PDF)
              </a>
            </section>
          </div>
        </div>
      </div>

      <div className="panel">
        <div className="pt">
          <span>PROBLEMS</span>
          <span>OUTPUT</span>
          <b>TERMINAL</b>
          <div className="ic">
            <button title="New terminal">
              <svg className="i s" viewBox="0 0 24 24">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </button>
            <button id="clr" title="Clear" onClick={() => setOut([])}>
              <svg className="i s" viewBox="0 0 24 24">
                <path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13" />
              </svg>
            </button>
            <button title="Toggle panel" onClick={() => setCollapsed((c) => !c)}>
              <svg className="i s" viewBox="0 0 24 24">
                <path d={collapsed ? "M6 15l6-6 6 6" : "M6 9l6 6 6-6"} />
              </svg>
            </button>
          </div>
        </div>
        <div className="term">
          <div>
            <b>Welcome to Justine M. Hilario’s portfolio terminal.</b>
          </div>
          <div className="cm">Type "help" to see commands, or "ls" to list files.</div>
          <div id="out">
            {out.map((o, i) => (
              <div key={i} className={o.c}>
                {o.t}
              </div>
            ))}
          </div>
          <div>
            <b>justine@portfolio:~$</b>{" "}
            <input
              value={termVal}
              onChange={(e) => setTermVal(e.target.value)}
              onKeyDown={(e) => {
                if (e.key !== "Enter") return;
                runCommand(termVal);
                setTermVal("");
              }}
              placeholder="type a command..."
              autoComplete="off"
              spellCheck={false}
            />
          </div>
        </div>
      </div>

      <div className="foot">
        <div>
          <span>⑂ main*</span>
          <span>⊘ 0 errors · 0 warnings</span>
        </div>
        <div>
          <span>{file.l}</span>
          <span>UTF-8</span>
          <span>((•)) open to work</span>
          <svg className="i s" viewBox="0 0 24 24">
            <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M10 21h4" />
          </svg>
          <span>© 2026 Justine M. Hilario</span>
        </div>
      </div>

      {picker && (
        <Picker
          title={picker === "theme" ? "Select Color Theme" : "Select File Icon Theme"}
          items={picker === "theme" ? THEMES.map((t) => [t[0], t[1]] as [string, string]) : ICON_THEMES}
          current={picker === "theme" ? themeIndex : iconIndex}
          onPick={(i) => {
            if (picker === "theme") setThemeIndex(i);
            else setIconIndex(i);
            setPicker(null);
          }}
          onCancel={() => setPicker(null)}
        />
      )}

      {lb && <Lightbox lb={lb} setLb={setLb} />}
    </div>
  );
}
