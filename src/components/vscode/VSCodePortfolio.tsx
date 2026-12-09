// src/vscode/VSCodePortfolio.tsx
import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent as ReactKeyboardEvent } from "react";
import {
  Settings,
  CircleUserRound,
  PanelLeft,
  PanelBottom,
  Search,
  ArrowLeft,
  ArrowRight,
  Plus,
  Trash2,
  ChevronUp,
  ChevronDown,
  Menu,
  RefreshCw,
  ChevronsDownUp,
  Columns2,
  MoreHorizontal,
  X,
} from "lucide-react";
import "../../styles/vscode.css";
import type { LbState, PFile, ProjectView } from "../../types/vscode";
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
} from "../../data/vscode/portfolio";

const GH_PATH =
  "M9 19c-4 1.500-4-2-6-2m12 4v-3.500c0-1 .1-1.400-.5-2 2.800-.3 5.500-1.400 5.500-6a4.600 4.600 0 0 0-1.300-3.200 4.200 4.200 0 0 0-.1-3.200s-1.100-.3-3.500 1.300a12 12 0 0 0-6.200 0C6.500 2.800 5.400 3.100 5.400 3.100a4.200 4.200 0 0 0-.1 3.200A4.600 4.600 0 0 0 4 9.500c0 4.600 2.700 5.700 5.500 6-.6.600-.6 1.200-.5 2V21";

const GUT = Array.from({ length: 160 }, (_, i) => i + 1).join("\n");

const cv = (v: string | number): CSSProperties => ({ "--c": v } as CSSProperties);

function Icon({ d, cls, fill }: { d: string; cls?: string; fill?: boolean }) {
  return (
    <svg
      className={`i ${cls ?? "s"}`}
      viewBox="0 0 24 24"
      style={fill ? { fill: "currentColor", stroke: "none" } : undefined}
    >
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
    else if (e.key === "ArrowDown") { e.preventDefault(); move(1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); move(-1); }
    else if (e.key === "Enter") {
      e.preventDefault();
      const target = vis.some((x) => x.i === sel) ? sel : vis[0]?.i;
      if (target !== undefined) onPick(target);
    }
  };
  return (
    <div className="qp" onMouseDown={(e) => { if (e.target === e.currentTarget) onCancel(); }}>
      <div className="qb">
        <input autoFocus placeholder={title} value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={onKey} />
        <div className="ql">
          {vis.map((x, n) => (
            <Fragment key={x.i}>
              {(n === 0 || vis[n - 1].group !== x.group) && <div className="qh">{x.group}</div>}
              <div className={"qi" + (x.i === sel ? " on" : "")} onMouseEnter={() => setSel(x.i)} onClick={() => onPick(x.i)}>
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

function ActionPicker({
  title,
  items,
  onPick,
  onCancel,
}: {
  title: string;
  items: [string, string, () => void][];
  onPick: (fn: () => void) => void;
  onCancel: () => void;
}) {
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const vis = items
    .map((it, i) => ({ i, label: it[0], group: it[1], fn: it[2] }))
    .filter((x) => (x.label + " " + x.group).toLowerCase().includes(q.toLowerCase()));
  const move = (dir: number) => {
    if (!vis.length) return;
    let p = vis.findIndex((x) => x.i === sel);
    if (p < 0) p = 0;
    p = (p + dir + vis.length) % vis.length;
    setSel(vis[p].i);
  };
  const onKey = (e: ReactKeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Escape") onCancel();
    else if (e.key === "ArrowDown") { e.preventDefault(); move(1); }
    else if (e.key === "ArrowUp") { e.preventDefault(); move(-1); }
    else if (e.key === "Enter") {
      e.preventDefault();
      const target = vis.find((x) => x.i === sel) || vis[0];
      if (target) onPick(target.fn);
    }
  };
  return (
    <div className="qp" onMouseDown={(e) => { if (e.target === e.currentTarget) onCancel(); }}>
      <div className="qb">
        <input autoFocus placeholder={title} value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={onKey} />
        <div className="ql">
          {vis.map((x, n) => (
            <Fragment key={x.i + "-" + x.label}>
              {(n === 0 || vis[n - 1].group !== x.group) && <div className="qh">{x.group}</div>}
              <div className={"qi" + (x.i === sel ? " on" : "")} onMouseEnter={() => setSel(x.i)} onClick={() => onPick(x.fn)}>
                <span>{x.label}</span>
                <small>{x.group}</small>
              </div>
            </Fragment>
          ))}
          {!vis.length && <div className="qh">No matching results</div>}
        </div>
      </div>
    </div>
  );
}

export default function VSCodePortfolio() {
  const load = <T,>(k: string, fb: T): T => {
    try { const v = localStorage.getItem(k); return v ? (JSON.parse(v) as T) : fb; } catch { return fb; }
  };
  const validId = (id: unknown) => typeof id === "string" && FILES.some((f) => f.id === id);
  const initTheme = () => {
    try {
      const v = parseInt(localStorage.getItem("thI") || "0", 10);
      return THEMES[v] ? v : 0;
    } catch { return 0; }
  };
  const initIcons = () => {
    try { return parseInt(localStorage.getItem("icI") || "0", 10) ? 1 : 0; } catch { return 0; }
  };
  const initActive = () => {
    const v = load<string>("vs.active", "welcome");
    return validId(v) ? v : "welcome";
  };
  const initTabs = () => {
    const v = load<unknown>("vs.tabs", ["welcome"]);
    const arr = Array.isArray(v) ? v.filter(validId) as string[] : [];
    return arr.length ? arr : ["welcome"];
  };

  type PaneState = { tabs: string[]; active: string };
  const initPanes = (): PaneState[] => {
    const saved = load<any>("vs.panes", null);
    if (Array.isArray(saved) && saved.length) {
      const ps = saved.map((p: any) => {
        const tabs = Array.isArray(p?.tabs) ? (p.tabs.filter(validId) as string[]) : [];
        const a = validId(p?.active) ? p.active : (tabs[0] || initActive());
        const tt = tabs.length ? tabs : [a];
        return { tabs: tt, active: tt.includes(a) ? a : tt[0] } as PaneState;
      }).filter((p: PaneState) => p.tabs.length > 0);
      if (ps.length) return ps.slice(0, 4);
    }
    const a1 = initActive(); const t1 = initTabs();
    const t2 = (load<unknown>("vs.tabs2", []) as any);
    const a2 = load<string>("vs.active2", "welcome");
    const splitOld = load<boolean>("vs.split", false);
    const panesInit: PaneState[] = [{ tabs: t1.length ? t1 : [a1], active: t1.includes(a1) ? a1 : t1[0] }];
    if (splitOld && Array.isArray(t2) && t2.filter(validId).length) {
      const tt2 = t2.filter(validId) as string[];
      panesInit.push({ tabs: tt2, active: validId(a2) && tt2.includes(a2) ? a2 : tt2[0] });
    }
    return panesInit;
  };
  const [panes, setPanes] = useState<PaneState[]>(initPanes);
  const [focusedPane, setFocusedPane] = useState<number>(0);
  const [splitSizes, setSplitSizes] = useState<number[]>(() => {
    const v = load<unknown>("vs.splitSizes", []);
    return Array.isArray(v) ? (v.filter((n:any)=>typeof n==='number' && n>=15 && n<=85) as number[]) : [];
  });
  const [editorMenu, setEditorMenu] = useState(false);
  const splitDrag = useRef<{idx:number,startX:number,sizes:number[],wrapW:number}|null>(null);
  const [pinned, setPinned] = useState<Record<string, boolean>>(() => load("vs.pinned", {}));
  const split = panes.length > 1;

  const focused = Math.min(focusedPane, Math.max(0, panes.length - 1));
  const pane0 = panes[0] ?? {tabs:["welcome"],active:"welcome"};
  const pane1 = panes[1] ?? {tabs:[],active:"welcome"};
  const openTabs = pane0.tabs;
  const active = pane0.active;
  const openTabs2 = pane1.tabs;
  const active2 = pane1.active;

  const setPaneTabs = (idx: number, up: string[] | ((p: string[]) => string[])) => {
    setPanes((prev) => prev.map((p,i)=> i===idx ? { ...p, tabs: typeof up === 'function' ? (up as any)(p.tabs) : up } : p));
  };
  const setPaneActive = (idx: number, up: string | ((p: string) => string)) => {
    setPanes((prev) => prev.map((p,i)=> i===idx ? { ...p, active: typeof up === 'function' ? (up as any)(p.active) : up } : p));
  };
  const setOpenTabs = (up: string[] | ((p: string[]) => string[])) => setPaneTabs(0, up);
  const setActive = (up: string | ((p: string) => string)) => setPaneActive(0, up);
  const setOpenTabs2 = (up: string[] | ((p: string[]) => string[])) => setPaneTabs(1, up);
  const setActive2 = (up: string | ((p: string) => string)) => setPaneActive(1, up);
  const setSplit = (v: boolean | ((p:boolean)=>boolean)) => {
    setPanes((prev) => {
      const want = typeof v === "function" ? (v as any)(prev.length > 1) : v;
      if (want && prev.length < 2) return [...prev, { tabs: [prev[0].active || prev[0].tabs[0] || "welcome"], active: prev[0].active || prev[0].tabs[0] || "welcome" }];
      if (!want && prev.length > 1) return [prev[0]];
      return prev;
    });
    if (!(typeof v === "function" ? false : v)) setFocusedPane(0);
  };
  const [minimized, setMinimized] = useState(false);
  const [closed, setClosed] = useState(false);
  const [typed, setTyped] = useState("");
  const [collapsed, setCollapsed] = useState<boolean>(() => load("vs.col", true));
  const [showNav, setShowNav] = useState<boolean>(() => load("vs.nav", true));
  const [showMenuBar, setShowMenuBar] = useState<boolean>(() => load("vs.menubar", false));
  const [sideOpen, setSideOpen] = useState<boolean>(() => load("vs.side", true));
  const [rootOpen, setRootOpen] = useState<boolean>(() => load("vs.root", true));
  const [outlineOpen, setOutlineOpen] = useState<boolean>(() => load("vs.outline", true));
  const [timelineOpen, setTimelineOpen] = useState<boolean>(() => load("vs.timeline", true));
  const [showOpenEditors, setShowOpenEditors] = useState<boolean>(() => load("vs.showOpenEditors", false));
  const [showFolders, setShowFolders] = useState<boolean>(() => load("vs.showFolders", true));
  const [showOutline, setShowOutline] = useState<boolean>(() => load("vs.showOutline", true));
  const [showTimeline, setShowTimeline] = useState<boolean>(() => load("vs.showTimeline", true));
  const [showNpmScripts, setShowNpmScripts] = useState<boolean>(() => load("vs.showNpmScripts", false));
  const [npmOpen, setNpmOpen] = useState<boolean>(() => load("vs.npmOpen", true));
  const [explorerMenu, setExplorerMenu] = useState(false);
  const [dirs, setDirs] = useState<Record<string, boolean>>({});
  const [out, setOut] = useState<{ t: string; c?: string }[]>([{ t: "Welcome to Justine M. Hilario’s portfolio terminal.", c: "" }, { t: 'Type "help" to see commands, or "ls" to list files.', c: "cm" }]);
  const [termVal, setTermVal] = useState("");
  const [lb, setLb] = useState<LbState | null>(null);
  const [themeIndex, setThemeIndex] = useState<number>(initTheme);
  const [iconIndex, setIconIndex] = useState<number>(initIcons);
  const [menu, setMenu] = useState(false);
  const [picker, setPicker] = useState<null | "theme" | "icons" | "commands" | "settings" | "profiles">(null);
  const [panelTab, setPanelTab] = useState<"problems" | "output" | "terminal">(() => {
    const v = load<string>("vs.panelTab", "terminal");
    return v === "problems" || v === "output" || v === "terminal" ? v : "terminal";
  });
  const [titleMenu, setTitleMenu] = useState<string | null>(null);
  const [tabMenu, setTabMenu] = useState<{ id: string; x: number; y: number; pane: number } | null>(null);
  const [status, setStatus] = useState("Ready");
  const [isMax, setIsMax] = useState(true);
  const [eol, setEol] = useState<"LF" | "CRLF">(() => (load<string>("vs.eol", "LF") === "CRLF" ? "CRLF" : "LF"));
  const [spaces, setSpaces] = useState<2 | 4>(() => (load<number>("vs.spaces", 2) === 4 ? 4 : 2));

  const scrollRef = useRef<HTMLDivElement>(null);
  const orbCanvas = useRef<HTMLCanvasElement>(null);
  const orbUpdate = useRef<() => void>(() => {});
  const histRef = useRef<string[]>([typeof window !== 'undefined' ? ((window.location.hash||'').slice(1) && FILES.some(f=>f.id===(window.location.hash||'').slice(1)) ? (window.location.hash||'').slice(1) : 'welcome') : 'welcome']);
  const histIdxRef = useRef(0);
  const termRef = useRef<HTMLDivElement>(null);


  const file = FILES.find((f) => f.id === active) ?? FILES[0];
  const file2 = FILES.find((f) => f.id === active2) ?? file;
  const isDark = (THEMES[themeIndex] ?? THEMES[0])[1] !== "light themes";
  const logoSrc = process.env.PUBLIC_URL + (isDark ? "/jmh-logo-light.png" : "/jmh-logo.png");
  const focusedFile = focusedPane === 2 && split ? file2 : file;
  const splitEditor = (count?: number) => {
    setPanes((prev) => {
      let next = [...prev];
      const target = count ? Math.min(4, Math.max(1, count)) : Math.min(4, prev.length + 1);
      while (next.length < target) {
        const base = next[Math.min(focused, next.length - 1)] || next[0];
        const id = base.active || base.tabs[0] || "welcome";
        next = [...next, { tabs: [id], active: id }];
      }
      if (count && target < next.length) next = next.slice(0, target);
      return next;
    });
    setSplitSizes([]);
    setFocusedPane((f) => Math.min(f + 1, 3));
    pushStatus(count ? `Editor layout: ${count} groups` : "Split editor");
  };
  const splitEditorRight = () => splitEditor();

  const go = useCallback((id: string, pushHist = true, paneNo?: number) => {
    const idx = typeof paneNo === 'number' ? paneNo : (panes.length > 1 ? focused : 0);
    setPanes((prev) => prev.map((p, i) => i === idx ? { tabs: p.tabs.includes(id) ? p.tabs : [...p.tabs, id], active: id } : p));
    setFocusedPane(idx);
    if (pushHist) {
      const base = histRef.current.slice(0, histIdxRef.current + 1);
      if (base[base.length - 1] !== id) {
        const next = [...base, id];
        histRef.current = next;
        histIdxRef.current = next.length - 1;
      }
    }
    try { window.history.replaceState(null, "", "#" + id); } catch { /* ignore */ }
  }, [focused, panes.length]);

  const closeTab = useCallback((id: string, paneNo?: number) => {
    const idxPane = typeof paneNo === 'number' ? paneNo : focused;
    setPanes((prev) => {
      const curPane = prev[idxPane];
      if (!curPane) return prev;
      const nextTabs = curPane.tabs.filter((x) => x !== id);
      const i = curPane.tabs.indexOf(id);
      const nextActive = curPane.active === id ? (nextTabs[i] || nextTabs[i - 1] || "") : curPane.active;
      let next = [...prev];
      if (nextTabs.length === 0) {
        next.splice(idxPane, 1);
        if (!next.length) next = [{ tabs: ["welcome"], active: "welcome" }];
      } else {
        next[idxPane] = { tabs: nextTabs, active: nextActive || nextTabs[0] };
      }
      return next;
    });
    setFocusedPane((f) => Math.max(0, Math.min(f, panes.length - 1)));
  }, [focused, panes.length]);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [active]);

  useEffect(() => {
    const onMouse = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target?.closest(".ea-wrap")) setEditorMenu(false);
      if (!target?.closest(".tab-menu")) setTabMenu(null);
      if (!target?.closest(".side-dots-wrap")) setExplorerMenu(false);
    };
    window.addEventListener("mousedown", onMouse);
    return () => window.removeEventListener("mousedown", onMouse);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const mod = e.ctrlKey || e.metaKey;
      if (mod && e.key.toLowerCase() === "p") { e.preventDefault(); setPicker("commands"); }
      if (mod && e.shiftKey && e.key.toLowerCase() === "p") { e.preventDefault(); setPicker("commands"); }
      if (mod && e.key === ",") { e.preventDefault(); setPicker("settings"); }
      if (mod && e.key.toLowerCase() === "b") { e.preventDefault(); setSideOpen((v) => !v); }
      if (mod && e.key === "`") { e.preventDefault(); setCollapsed(false); setPanelTab("terminal"); }
      if (mod && e.key.toLowerCase() === "w") { e.preventDefault(); const a = panes[focused]?.active; if (a) closeTab(a, focused); }
      if (mod && e.key === "\\") { e.preventDefault(); splitEditorRight(); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [panes, closeTab, focused, split]);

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
    const theme = THEMES[themeIndex] ?? THEMES[0];
    const t = theme[2];
    KEYS.forEach((k, j) => document.documentElement.style.setProperty("--" + k, t[j]));
    const mode = theme[1] === "light themes" ? "light" : "dark";
    document.documentElement.style.colorScheme = mode;
    document.documentElement.setAttribute("data-theme", mode);
    document.documentElement.classList.toggle("dark", mode === "dark");
    document.documentElement.classList.toggle("light", mode === "light");
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", t[0] || (mode === "dark" ? "#1f1f1f" : "#ffffff"));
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

  useEffect(() => { try { localStorage.setItem("vs.active", JSON.stringify(active)); } catch {} }, [active]);
  useEffect(() => { try { localStorage.setItem("vs.tabs", JSON.stringify(openTabs)); } catch {} }, [openTabs]);

  useEffect(() => { try { localStorage.setItem("vs.side", JSON.stringify(sideOpen)); } catch {} }, [sideOpen]);
  useEffect(() => { try { localStorage.setItem("vs.col", JSON.stringify(collapsed)); } catch {} }, [collapsed]);
  useEffect(() => { try { localStorage.setItem("vs.nav", JSON.stringify(showNav)); } catch {} }, [showNav]);
  useEffect(() => { try { localStorage.setItem("vs.menubar", JSON.stringify(showMenuBar)); } catch {} }, [showMenuBar]);
  useEffect(() => { try { localStorage.setItem("vs.panelTab", JSON.stringify(panelTab)); } catch {} }, [panelTab]);
  useEffect(() => { try { localStorage.setItem("vs.eol", JSON.stringify(eol)); } catch {} }, [eol]);
  useEffect(() => { try { localStorage.setItem("vs.spaces", JSON.stringify(spaces)); } catch {} }, [spaces]);
  useEffect(() => { try { localStorage.setItem("vs.root", JSON.stringify(rootOpen)); } catch {} }, [rootOpen]);
  useEffect(() => { try { localStorage.setItem("vs.outline", JSON.stringify(outlineOpen)); } catch {} }, [outlineOpen]);
  useEffect(() => { try { localStorage.setItem("vs.timeline", JSON.stringify(timelineOpen)); } catch {} }, [timelineOpen]);
  useEffect(() => { try { localStorage.setItem("vs.showOpenEditors", JSON.stringify(showOpenEditors)); } catch {} }, [showOpenEditors]);
  useEffect(() => { try { localStorage.setItem("vs.showFolders", JSON.stringify(showFolders)); } catch {} }, [showFolders]);
  useEffect(() => { try { localStorage.setItem("vs.showOutline", JSON.stringify(showOutline)); } catch {} }, [showOutline]);
  useEffect(() => { try { localStorage.setItem("vs.showTimeline", JSON.stringify(showTimeline)); } catch {} }, [showTimeline]);
  useEffect(() => { try { localStorage.setItem("vs.showNpmScripts", JSON.stringify(showNpmScripts)); } catch {} }, [showNpmScripts]);
  useEffect(() => { try { localStorage.setItem("vs.npmOpen", JSON.stringify(npmOpen)); } catch {} }, [npmOpen]);

  useEffect(() => { try { localStorage.setItem("vs.panes", JSON.stringify(panes)); } catch {} }, [panes]);
  useEffect(() => { try { localStorage.setItem("vs.pinned", JSON.stringify(pinned)); } catch {} }, [pinned]);
  useEffect(() => { try { localStorage.setItem("vs.splitSizes", JSON.stringify(splitSizes)); } catch {} }, [splitSizes]);
  useEffect(()=>{ setFocusedPane(f => Math.min(f, Math.max(0, panes.length-1))); }, [panes.length]);
  useEffect(()=>{ 
    setSplitSizes((prev) => {
      const need = Math.max(0, panes.length - 1);
      if (need === 0) return [];
      if (prev.length === need) return prev;
      const eq = 100 / panes.length;
      return Array.from({length: need}, () => eq);
    });
  }, [panes.length]);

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
    const RMo = true; // disable spinning/orbit animation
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

  const cells: JSX.Element[] = [];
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

  const pushStatus = (msg: string) => {
    setStatus(msg);
    window.setTimeout(() => setStatus((s) => (s === msg ? "Ready" : s)), 1800);
  };

  const persistReset = () => {
    setThemeIndex(0);
    setIconIndex(0);
    setCollapsed(true);
    setSideOpen(true);
    setShowNav(true);
    setShowMenuBar(false);
    setPanelTab("terminal");
    setEol("LF");
    try { ["thI","icI","vs.active","vs.active2","vs.split","vs.tabs","vs.tabs2","vs.side","vs.col","vs.nav","vs.menubar","vs.root","vs.outline","vs.timeline","vs.panelTab","vs.eol","vs.spaces"].forEach((k)=>localStorage.removeItem(k)); } catch {}
    setSpaces(2);
    try {
      ["thI","icI","vs.active","vs.tabs","vs.side","vs.col","vs.nav","vs.menubar","vs.root","vs.outline","vs.timeline","vs.panelTab","vs.eol","vs.spaces"].forEach((k)=>localStorage.removeItem(k));
    } catch {}
    pushStatus("Appearance reset to defaults");
  };

  const goBack = () => {
    const ni = Math.max(0, histIdxRef.current - 1);
    histIdxRef.current = ni;
    const id = histRef.current[ni];
    if (id) { setActive(id); setOpenTabs((p)=> p.includes(id)?p:[...p,id]); try{window.history.replaceState(null,"","#"+id);}catch{} pushStatus("Back"); }
  };
  const goForward = () => {
    const ni = Math.min(histRef.current.length - 1, histIdxRef.current + 1);
    histIdxRef.current = ni;
    const id = histRef.current[ni];
    if (id) { setActive(id); setOpenTabs((p)=> p.includes(id)?p:[...p,id]); try{window.history.replaceState(null,"","#"+id);}catch{} pushStatus("Forward"); }
  };

  const copyText = async (label: string, value: string) => {
    try { await navigator.clipboard.writeText(value); pushStatus(`${label} copied`); }
    catch { pushStatus(`Could not copy ${label.toLowerCase()}`); }
  };

  const commands: [string, string, () => void][] = [
    ["Show All Commands", "Command Palette", () => setPicker("commands")],
    ["Go to File...", "Navigation", () => setPicker("commands")],
    ["Open Welcome", "File", () => go("welcome")],
    ["Open Projects", "File", () => go("projects")],
    ["Open Supportive Projects", "File", () => go("supportive")],
    ["Open Tech Stack", "File", () => go("tech")],
    ["Open GitHub Log", "File", () => go("github")],
    ["Open About", "File", () => go("about")],
    ["Open Contact", "File", () => go("contact")],
    ["Close Active Editor", "File", () => { const id = panes[focused]?.active; if (id) closeTab(id, focused); }],
    ["Close All Editors", "File", () => { closeAllTabs(focused); }],
    ["View: Split Editor Right", "View", () => splitEditor()],
    ["View: Split Editor Down", "View", () => splitEditor()],
    ["View: Single Column Editor Layout", "View", () => { setPanes((p)=>[p[0]]); setFocusedPane(0); }],
    ["View: Two Columns Editor Layout", "View", () => splitEditor(2)],
    ["View: Three Columns Editor Layout", "View", () => splitEditor(3)],
    ["View: Two Rows Editor Layout", "View", () => splitEditor(2)],
    ["View: Three Rows Editor Layout", "View", () => splitEditor(3)],
    ["View: Grid Editor Layout (2x2)", "View", () => splitEditor(4)],
    ["View: Toggle Primary Side Bar", "View", () => setSideOpen((v) => !v)],
    ["View: Toggle Panel", "View", () => setCollapsed((v) => !v)],
    ["Toggle Navigation Arrows", "View", () => { setShowNav((v)=>!v); pushStatus("Navigation arrows toggled"); }],
    ["Toggle Menu Bar", "View", () => { setShowMenuBar((v)=>!v); pushStatus("Menu bar toggled"); }],
    ["Focus Terminal", "Terminal", () => { setCollapsed(false); setPanelTab("terminal"); pushStatus("Terminal focused"); }],
    ["Clear Terminal", "Terminal", () => { setOut([]); pushStatus("Terminal cleared"); }],
    ["Preferences: Color Theme", "Preferences", () => setPicker("theme")],
    ["Preferences: File Icon Theme", "Preferences", () => setPicker("icons")],
    ["Preferences: Open Settings", "Preferences", () => setPicker("settings")],
    ["Preferences: Profiles", "Preferences", () => setPicker("profiles")],
    ["Reset Appearance", "Preferences", () => persistReset()],
    ["Go Back", "Go", () => goBack()],
    ["Go Forward", "Go", () => goForward()],
    ["Download Resume", "Help", () => { window.open(SOCIALS.resume, "_blank"); pushStatus("Resume download started"); }],
    ["Open GitHub Profile", "Help", () => { window.open(SOCIALS.github, "_blank"); }],
  ];

  const settingsItems: [string, string, () => void][] = [
    [`Side Bar: ${sideOpen ? "Visible" : "Hidden"}`, "Workbench", () => { setSideOpen((v)=>!v); pushStatus("Side bar toggled"); }],
    [`Panel: ${collapsed ? "Hidden" : "Visible"}`, "Workbench", () => { setCollapsed((v)=>!v); pushStatus("Panel toggled"); }],
    [`Navigation Arrows: ${showNav ? "Visible" : "Hidden"}`, "Workbench", () => { setShowNav((v)=>!v); pushStatus("Navigation arrows toggled"); }],
    [`Menu Bar: ${showMenuBar ? "Visible" : "Hidden (click logo to show)"}`, "Workbench", () => { setShowMenuBar((v)=>!v); pushStatus("Menu bar toggled"); }],
    [`Color Theme: ${(THEMES[themeIndex] ?? THEMES[0])[0]}`, "Appearance", () => setPicker("theme")],
    [`File Icon Theme: ${(ICON_THEMES[iconIndex] ?? ICON_THEMES[0])[0]}`, "Appearance", () => setPicker("icons")],
    [`End of Line: ${eol}`, "Editor", () => { setEol((v)=> v==="LF"?"CRLF":"LF"); pushStatus("EOL changed"); }],
    [`Tab Size: ${spaces} Spaces`, "Editor", () => { setSpaces((s)=> s===2?4:2); pushStatus("Tab size changed"); }],
    ["Reset Appearance", "Workbench", () => persistReset()],
  ];

  const profileItems: [string, string, () => void][] = [
    ["Default (Justine)", "Profiles", () => { pushStatus("Profile: Default (Justine)"); setPicker(null); }],
    ["Guest Profile", "Profiles", () => { pushStatus("Profile: Guest (preview)"); setPicker(null); }],
    ["Export Profile...", "Profiles", () => { window.open(SOCIALS.resume, "_blank"); setPicker(null); }],
  ];

  const closeOtherTabs = (id: string, paneNo: number = focused) => {
    setPanes((prev) => prev.map((p,i)=> i===paneNo ? { tabs:[id], active:id } : p));
    pushStatus("Closed other tabs");
  };
  const closeTabsToRight = (id: string, paneNo: number = focused) => {
    setPanes((prev) => prev.map((p,i)=>{
      if (i!==paneNo) return p;
      const ix = p.tabs.indexOf(id); if (ix<0) return p;
      const tabs = p.tabs.slice(0, ix+1);
      return { tabs, active: tabs.includes(p.active) ? p.active : id };
    }));
    pushStatus("Closed tabs to the right");
  };
  const closeAllTabs = (paneNo: number = focused) => {
    setPanes((prev) => {
      let next = [...prev];
      next.splice(paneNo, 1);
      if (!next.length) next = [{ tabs: ["welcome"], active: "welcome" }];
      return next;
    });
    setFocusedPane(0);
    pushStatus("All editors closed");
  };

  const windowCard = (title: string, subtitle: string) => (
    <div className="win-closed border-none">
      <div className="closed-card border-none">
        <img src={logoSrc} alt="JMH" className="closed-logo" />
        <h2 className="closed-title">Justine M. Hilario</h2>
        <p className="closed-sub">{subtitle}</p>
        <button className="reopen-btn" onClick={() => { setClosed(false); setMinimized(false); }}>{title}</button>
      </div>
    </div>
  );

  if (closed) return windowCard("Reopen Window", "Portfolio window is closed.");
  if (minimized) return windowCard("Restore Window", "Portfolio is minimized.");

  return (
    <div className={`win${collapsed ? " col" : ""}${!sideOpen ? " side-off" : ""}${isMax ? " max" : ""}${minimized ? " mini" : ""}`} id="win">
      <div className="title">
        <div className="title-left">
          <button className="brand-btn" title="Menu" onClick={() => setShowMenuBar((v)=>!v)} aria-label="Menu">
            <Menu size={18} strokeWidth={1.6} />
          </button>
          {titleMenu && <div style={{position:'fixed',inset:0,zIndex:49}} onMouseDown={() => setTitleMenu(null)} />}
          {showMenuBar && (
            <div className="menu" onMouseLeave={() => setTitleMenu(null)} style={{position:'relative',zIndex:50}}>
              {[
                ["File", [["Open File... (Command Palette)", () => setPicker("commands")], ["Close Editor", () => { const id = panes[focused]?.active; if(id) closeTab(id, focused); }], ["Close All Editors", () => closeAllTabs(focused)], ["Download Resume", () => window.open(SOCIALS.resume, "_blank")]]],
                ["Edit", [["Copy Email", () => copyText("Email", "JustineMHilario@gmail.com")], ["Copy Phone", () => copyText("Phone", "+63 964 998 8401")], ["Copy GitHub URL", () => copyText("GitHub URL", SOCIALS.github)]]],
                ["Selection", [["Select Welcome", () => go("welcome")], ["Select Projects", () => go("projects")], ["Select Contact", () => go("contact")]]],
                ["View", [["Command Palette...", () => setPicker("commands")], ["Toggle Primary Side Bar", () => setSideOpen((v)=>!v)], ["Toggle Panel", () => setCollapsed((v)=>!v)], ["Toggle Navigation Arrows", () => setShowNav((v)=>!v)], ["Toggle Menu Bar", () => setShowMenuBar((v)=>!v)], ["Appearance: Color Theme", () => setPicker("theme")]]],
                ["Go", [["Back", goBack], ["Forward", goForward], ["Go to File...", () => setPicker("commands")]]],
                ["Run", [["Open Terminal", () => { setCollapsed(false); setPanelTab("terminal"); }], ["Run contact.sh", () => { go("contact"); setCollapsed(false); setPanelTab("terminal"); runCommand("contact"); }]]],
                ["Terminal", [["New Terminal", () => { setCollapsed(false); setPanelTab("terminal"); pushStatus("Terminal ready"); }], ["Clear Terminal", () => { setOut([]); pushStatus("Terminal cleared"); }], ["Run help", () => { setCollapsed(false); setPanelTab("terminal"); runCommand("help"); }]]],
                ["Help", [["Open GitHub", () => window.open(SOCIALS.github, "_blank")], ["Open LinkedIn", () => window.open(SOCIALS.linkedin, "_blank")], ["About Portfolio", () => go("about")]]],
              ].map(([label, items]) => (
                <div className={"menu-item" + (titleMenu === label ? " open" : "")} key={label as string}>
                  <span onClick={() => setTitleMenu((m) => (m === label ? null : (label as string)))} onMouseEnter={() => titleMenu && setTitleMenu(label as string)}>{label as string}</span>
                  {titleMenu === label && (
                    <div className="menu-drop">
                      {(items as [string, () => void][]).map(([name, fn]) => (
                        <button key={name} onClick={() => { fn(); setTitleMenu(null); }}>{name}</button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="cmd-wrap">
          {showNav && (
            <>
              <button className="nav-arrow" aria-label="Back" title="Back" onClick={goBack}><ArrowLeft size={16} strokeWidth={1.6} /></button>
              <button className="nav-arrow" aria-label="Forward" title="Forward" onClick={goForward}><ArrowRight size={16} strokeWidth={1.6} /></button>
            </>
          )}
          <button className="cmd" title="Search justine-hilario (Ctrl+P)" onClick={() => setPicker("commands")}>
            <Search size={14} strokeWidth={1.8} className="cmd-ic" />
            <span className="cmd-tx">justine-hilario</span>
          </button>
        </div>
        <div className="title-right">
          <button className="ticon" title="Toggle Primary Side Bar" onClick={() => setSideOpen((v) => !v)}> 
            <PanelLeft size={16} strokeWidth={1.6} />
          </button>
          <button className="ticon" title="Toggle Panel" onClick={() => setCollapsed((c)=>!c)}>
            <PanelBottom size={16} strokeWidth={1.6} />
          </button>
          <div className="win-controls">
            <button className="wc-min" title="Minimize" onClick={() => setMinimized((v)=>!v)} aria-label="Minimize">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M14 8v1H3V8h11z"/></svg>
            </button>
            <button className="wc-max" title={isMax ? "Restore Down" : "Maximize"} onClick={() => { setIsMax((v)=>!v); setMinimized(false); }} aria-label="Maximize">
              {isMax ? (
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M3 5v9h9V5H3zm8 8H4V6h7v7z"/><path fillRule="evenodd" clipRule="evenodd" d="M5 5h1V4h7v7h-1v1h2V3H5v2z"/></svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M3 3v10h10V3H3zm9 9H4V4h8v8z"/></svg>
              )}
            </button>
            <button className="wc-x" title="Close" onClick={() => setClosed(true)} aria-label="Close">
              <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path fillRule="evenodd" clipRule="evenodd" d="M7.116 8l-4.558 4.558.884.884L8 8.884l4.558 4.558.884-.884L8.884 8l4.558-4.558-.884-.884L8 7.116 3.442 2.558l-.884.884L7.116 8z"/></svg>
            </button>
          </div>
        </div>
      </div>

      <nav className="act">
        <div className="act-top">
          {FILES.map((f) => (
            <button
              key={f.id}
              className={active === f.id && openTabs.includes(f.id) ? "on" : undefined}
              title={f.n}
              onClick={() => go(f.id)}
            >
              <Icon d={f.a} cls="" />
            </button>
          ))}
        </div>
        <div className="act-bottom">
          <div className="act-btn act-profile" title="Accounts" role="button" tabIndex={0} aria-label="Accounts">
            <img className="act-avatar" src={process.env.PUBLIC_URL + "/assets/justinem/IMG_0224.jpg"} alt="Justine M. Hilario" />
          </div>
          <div
            className={"act-btn gear" + (menu ? " active" : "")}
            title="Manage"
            role="button"
            tabIndex={0}
            aria-label="Manage"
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
            <Settings size={24} strokeWidth={1.5} />
          </div>
        </div>
      </nav>

      {menu && (
        <>
          <div style={{ position: "fixed", inset: 0, zIndex: 39 }} onClick={() => setMenu(false)} />
          <div className="cmenu on" style={{ left: 52, bottom: 36, top: "auto", right: "auto" }}>
            <div onClick={() => { setPicker("commands"); setMenu(false); }}>Command Palette...</div>
            <div className="sep" />
            <div onClick={() => { setPicker("profiles"); setMenu(false); }}>Profiles</div>
            <div onClick={() => { setPicker("settings"); setMenu(false); }}>Settings</div>
 
            <div onClick={() => { setPicker("theme"); setMenu(false); }}>Color Theme</div>
            <div onClick={() => { setPicker("icons"); setMenu(false); }}>File Icon Theme</div>
            <div className="sep" />
            <div onClick={() => { persistReset(); setMenu(false); }}>Reset Appearance</div>
          </div>
        </>
      )}

      <aside className="side">
        <div className="side-head">
          <h6>Explorer</h6>
          <div className="side-dots-wrap">
            <button className="side-dots-btn" aria-label="Views and More Actions..." title="Views and More Actions..." onClick={() => setExplorerMenu((v)=>!v)}>···</button>
            {explorerMenu && (
              <div className="ea-menu explorer-menu" role="menu">
                <button onClick={() => setShowOpenEditors((v)=>!v)}><span className="menu-check">{showOpenEditors ? "✓" : ""}</span>Open Editors</button>
                <button className="menu-disabled" disabled><span className="menu-check">✓</span>Folders</button>
                <button onClick={() => setShowOutline((v)=>!v)}><span className="menu-check">{showOutline ? "✓" : ""}</span>Outline</button>
                <button onClick={() => setShowTimeline((v)=>!v)}><span className="menu-check">{showTimeline ? "✓" : ""}</span>Timeline</button>
                <button onClick={() => setShowNpmScripts((v)=>!v)}><span className="menu-check">{showNpmScripts ? "✓" : ""}</span>NPM Scripts</button>
              </div>
            )}
          </div>
        </div>
        <div className="tree">
          {showOpenEditors && (
            <div className="open-editors">
              <div className="outline-head"><span className="outline-left"><span className="outline-title">OPEN EDITORS</span></span></div>
              <div className="open-editors-list">
                {Array.from(new Set([...openTabs, ...(split ? openTabs2 : [])])).map((id) => {
                  const f = FILES.find((x)=>x.id===id); if(!f) return null;
                  const pane = split && openTabs2.includes(id) && !openTabs.includes(id) ? 2 : 1;
                  return <button key={"oe-"+id} className="f oe-item" onClick={() => go(f.id,true,pane)}><FileIcon f={f} />{f.n}</button>;
                })}
              </div>
            </div>
          )}
          {showFolders && (
          <>
          <div className="root" onClick={() => setRootOpen((v) => !v)} role="button" tabIndex={0} aria-expanded={rootOpen}>
            <Icon d={PATHS.chev} cls={"s ch" + (rootOpen ? "" : " cl")} />
            <span className="root-name">JUSTINE-PORTFOLIO</span>
            <span className="root-actions" onClick={(e) => e.stopPropagation()}>
              <button className="root-act" title="Refresh Explorer" aria-label="Refresh Explorer" onClick={() => { setDirs({}); setRootOpen(true); pushStatus("Explorer refreshed"); }}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path fillRule="evenodd" clipRule="evenodd" d="M4.681 3H2V2h3.5l.5.5V6H5V4a5 5 0 1 0 4.53-.761l.302-.954A6 6 0 1 1 4.681 3z"/></svg>
              </button>
              <button className="root-act" title="Collapse Folders in Explorer" aria-label="Collapse Folders in Explorer" onClick={() => { setDirs(Object.fromEntries(DIRS.map((x) => [x, true]))); pushStatus("Folders collapsed"); }}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M9 9H4v1h5V9z"/><path fillRule="evenodd" clipRule="evenodd" d="M5 3l1-1h7l1 1v7l-1 1h-2v2l-1 1H3l-1-1V6l1-1h2V3zm1 2h4l1 1v4h2V3H6v2zm4 1H3v7h7V6z"/></svg>
              </button>
            </span>
          </div>
          {rootOpen && DIRS.map((d) => (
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
                    className={"f" + (((split && focusedPane===2 ? active2 : active) === f.id) ? " on" : "")}
                    onClick={() => go(f.id, true, focused)}
                  >
                    <FileIcon f={f} />
                    {f.n}
                  </button>
                ))}
              </div>
            </div>
          ))}
          </>
          )}
        </div>
        <div className="outline">
          {showOutline && (
          <>
          <button className="outline-head" onClick={() => setOutlineOpen((v)=>!v)} aria-expanded={outlineOpen}>
            <span className="outline-left"><ChevronDown size={14} strokeWidth={1.6} className={"ol-chev" + (outlineOpen ? "" : " cl")} /><span className="outline-title">OUTLINE</span></span>
          </button>
          {outlineOpen && (
            <div className="outline-tree">
              {(() => {
                const sym = (s: string) => <span className="ol-sym">{s}</span>;
                const item = (label: string, icon: string, onClick?: () => void, cls = "") => (
                  <button key={label} className={"ol-item " + cls} onClick={onClick}>{sym(icon)}{label}</button>
                );
                const map: Record<string, [string, string][]> = {
                  welcome: [["Developer", "◇"], ["name", "◇"], ["tagline", "◇"], ["stats", "◇"], ["start", "◇"]],
                  projects: [["mainProjects", "[]"], ["E-RECORDS", "◆"], ["CONNECTLY", "◆"], ["STEPWISE", "◆"], ["FORUM", "◆"], ["E-SHOP", "◆"], ["FURNITURE", "◆"], ["MONITORED", "◆"]],
                  supportive: [["supportiveProjects", "[]"], ["TOSIA", "◆"], ["FLUX", "◆"], ["COFFEE CARTEL", "◆"], ["RAWR", "◆"], ["TRIMS", "◆"]],
                  tech: [["techStack", "{}"], ["frontend", "#"], ["ui_library", "#"], ["backend", "#"], ["database", "#"], ["version_control", "#"], ["environment_deployment", "#"], ["build_tools", "#"], ["dev_tools", "#"]],
                  github: [["github", "{}"], ["contributions", "◇"], ["stats", "◇"], ["repositories", "[]"]],
                  about: [["about", "#"], ["About me", "◇"], ["Experience", "◇"], ["Education", "◇"]],
                  contact: [["contact", "#"], ["email", "◇"], ["phone", "◇"], ["location", "◇"], ["links", "◇"]],
                };
                const items = map[active] || [["(no symbols)", "·"]];
                return (
                  <>
                    <div className="ol-group">{file.n}</div>
                    {items.map(([label, icon]) => item(label, icon, undefined, active ? "ol-active-file" : ""))}
                  </>
                );
              })()}
            </div>
          )}
          </>
          )}
          {showTimeline && (
          <>
          <button className="outline-head timeline-head" onClick={() => setTimelineOpen((v)=>!v)} aria-expanded={timelineOpen}>
            <span className="outline-left"><ChevronDown size={14} strokeWidth={1.6} className={"ol-chev" + (timelineOpen ? "" : " cl")} /><span className="outline-title">TIMELINE</span></span>
          </button>
          {timelineOpen && (
            <div className="timeline">
              {[
                { hash: "8db460d", full: "8db460d9dfc214c64a85fe6512f723a8cf5d5153", date: "2026-12-08", msg: "JustineM" },
                { hash: "2ec1998", full: "2ec1998dadf95854d6e4e75fa1d365b7904e4b41", date: "2026-12-08", msg: "JustineM" },
                { hash: "f1c683c", full: "f1c683c23d0e5d66021a50eddff898654c50e4df", date: "2026-12-08", msg: "JustineM" },
                { hash: "935e927", full: "935e92726fa88d5c1c1f3ca7c8f12cf820dabd9a", date: "2026-11-24", msg: "JustineM" },
                { hash: "ed9656a", full: "ed9656a929ae48b2ab38e106ff1053eb58602e05", date: "2026-11-13", msg: "JustineM" },
                { hash: "386f089", full: "386f0897639bf7d8a9cf38f68d279054b1702356", date: "2026-11-06", msg: "JustineM" },
              ].map((c) => (
                <a
                  key={c.full}
                  className="tl-item tl-link"
                  href={`https://github.com/justinem10281996/Portfolio_JM/commit/${c.full}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="tl-dot" />
                  <div>
                    <b>{c.msg} <span className="tl-hash">{c.hash}</span></b>
                    <small>{c.date}</small>
                  </div>
                </a>
              ))}
              <a className="tl-item tl-link tl-more" href="https://github.com/justinem10281996/Portfolio_JM/commits" target="_blank" rel="noopener noreferrer">
                <span className="tl-dot tl-dot-muted" />
                <div><b>View full git history</b><small>github.com/justinem10281996/Portfolio_JM</small></div>
              </a>
            </div>
          )}
          </>
          )}
          {showNpmScripts && (
            <div className="npm-scripts">
              <button className="outline-head" onClick={() => setNpmOpen((v)=>!v)}><span className="outline-left"><ChevronDown size={14} strokeWidth={1.6} className={"ol-chev" + (npmOpen ? "" : " cl")} /><span className="outline-title">NPM SCRIPTS</span></span></button>
              {npmOpen && (
              <div className="npm-list">
                {[
                  ["start","react-scripts start"],
                  ["build","react-scripts build"],
                  ["test","react-scripts test"],
                ].map(([name, cmd]) => (
                  <button key={name} className="npm-item" onClick={() => { setCollapsed(false); setPanelTab("terminal"); setOut((o)=>[...o,{t:`$ npm run ${name}`, c:"cm"},{t:`> portfolio@0.1.0 ${name}`},{t:`> ${cmd}`},{t:`(script reference)`, c:"cm"}]); pushStatus(`npm run ${name}`); }}>
                    <span className="npm-name">{name}</span>
                    <span className="npm-cmd">{cmd}</span>
                  </button>
                ))}
              </div>
              )}
            </div>
          )}
        </div>
      </aside>

      <div className="main">
        {!split && (
        <>
        <div className="tabs-row">
          <div className="tabs">
            {openTabs.map((id) => {
              const f = FILES.find((x) => x.id === id);
              if (!f) return null;
              return (
                <button
                  key={f.id}
                  className={"tab" + (active === f.id ? " on" : "")}
                  onClick={() => { setFocusedPane(0); go(f.id, true, 0); }}
                  onMouseDown={(e) => { if (e.button === 1) { e.preventDefault(); closeTab(f.id, 0); } }}
                  onContextMenu={(e) => { e.preventDefault(); setTabMenu({ id: f.id, x: e.clientX, y: e.clientY, pane: 0 }); }}
                  title={f.n}
                >
                  <FileIcon f={f} />
                  <span className="tab-name">{f.n}{pinned[f.id] ? " •" : ""}</span>
                  <span
                    className="x"
                    role="button"
                    aria-label={`Close ${f.n}`}
                    title="Close (Ctrl+W)"
                    onClick={(e) => { e.stopPropagation(); closeTab(f.id, 0); }}
                  >
                    ×
                  </span>
                </button>
              );
            })}
          </div>
          <div className="editor-actions">
            <button className="ea-btn" title="Split Editor Right" aria-label="Split Editor Right" onClick={splitEditorRight}>
              <Columns2 size={16} strokeWidth={1.6} />
            </button>
            <div className="ea-wrap">
              <button className="ea-btn" title="More Actions..." aria-label="More Actions" aria-expanded={editorMenu} onClick={() => setEditorMenu((v) => !v)}>
                <MoreHorizontal size={16} strokeWidth={1.6} />
              </button>
              {editorMenu && (
                <div className="ea-menu" role="menu">
                  <button onClick={() => { splitEditorRight(); setEditorMenu(false); }}>Split Editor Right</button>
                  <button onClick={() => { setSplit(false); setFocusedPane(1); setEditorMenu(false); pushStatus("Closed split editor"); }}>Close Split Editor</button>
                  <button onClick={() => { closeAllTabs(0); setEditorMenu(false); }}>Close All Editors</button>
                  <button onClick={() => { const keep = active; if(keep) closeOtherTabs(keep, 0); setEditorMenu(false); }}>Close Other Editors</button>
                </div>
              )}
            </div>
          </div>
        </div>
        <div className="crumb">
          {openTabs.includes(active) ? (
            <>justine-portfolio &rsaquo; {file.d} &rsaquo; <FileIcon f={file} /><span className="crumb-file">{file.n}</span></>
          ) : (
            <span className="cm">justine-portfolio</span>
          )}
        </div>
        </>
        )}

        <div className={split ? "editor-split" : "editor-single"} style={split ? ({gridTemplateColumns: (()=>{ const n=panes.length; const sizes = panes.map((_,i)=> splitSizes[i] ?? (100/n)); const total=sizes.reduce((a,b)=>a+b,0)||100; const norm=sizes.map(s=> (s/total)*100); const gaps=Math.max(0,n-1)*4; return norm.map((s,i)=>{ const pane=`minmax(0, calc((100% - ${gaps}px) * ${s/100}))`; return i===norm.length-1 ? pane : `${pane} 4px`; }).join(' '); })()} as CSSProperties) : undefined}>
        {(() => {
          const renderPanes = panes.map((p, i) => {
            const aid = p.tabs.includes(p.active) ? p.active : (p.tabs[0] || "");
            const af = FILES.find((x)=>x.id===aid) ?? FILES[0];
            return { no: (i+1), paneIndex: i, tabs: p.tabs, aid, afile: af };
          });
          const out: JSX.Element[] = [];
          renderPanes.forEach((p, idx) => {
          const paneActive = p.aid;
          const paneFile = p.afile;
          out.push(
        <div key={p.paneIndex} className={"editor-pane" + ((focused===p.paneIndex) ? " focused" : "")} onMouseDown={() => setFocusedPane(p.paneIndex)}>
        {split && (
          <>
          <div className="tabs-row pane-tabs-row">
            <div className="tabs pane-tabs">
              {p.tabs.map((id) => {
                const f = FILES.find((x) => x.id === id);
                if (!f) return null;
                return (
                  <button
                    key={f.id}
                    className={"tab" + (paneActive === f.id ? " on" : "")}
                    onClick={() => go(f.id, true, p.paneIndex)}
                    onMouseDown={(e) => { if (e.button === 1) { e.preventDefault(); closeTab(f.id, p.paneIndex); } }}
                    onContextMenu={(e) => { e.preventDefault(); setTabMenu({ id: f.id, x: e.clientX, y: e.clientY, pane: p.paneIndex }); }}
                    title={f.n}
                  >
                    <FileIcon f={f} />
                    <span className="tab-name">{f.n}{pinned[f.id] ? " •" : ""}</span>
                    <span className="x" role="button" aria-label={`Close ${f.n}`} title="Close" onClick={(e) => { e.stopPropagation(); closeTab(f.id, p.paneIndex); }}>×</span>
                  </button>
                );
              })}
            </div>
            <div className="editor-actions">
              <button className="ea-btn" title="Split Editor Right" aria-label="Split Editor Right" onClick={splitEditorRight}>
                <Columns2 size={16} strokeWidth={1.6} />
              </button>
              <div className="ea-wrap">
                <button className="ea-btn" title="More Actions..." aria-label="More Actions" aria-expanded={editorMenu && focused===p.paneIndex} onClick={() => { setFocusedPane(p.paneIndex); setEditorMenu((v) => focused===p.paneIndex ? !v : true); }}>
                  <MoreHorizontal size={16} strokeWidth={1.6} />
                </button>
                {editorMenu && focused===p.paneIndex && (
                  <div className="ea-menu" role="menu">
                    <button onClick={() => { splitEditorRight(); setEditorMenu(false); }}>Split Editor Right</button>
                    <button onClick={() => { setPanes((prev)=> prev.length>1 ? prev.filter((_,i)=>i!==p.paneIndex) : prev); setFocusedPane(0); setEditorMenu(false); pushStatus("Closed editor group"); }}>Close Editor Group</button>
                    <button onClick={() => { closeAllTabs(p.paneIndex); setEditorMenu(false); }}>Close All Editors</button>
                    <button onClick={() => { const keep = paneActive; if(keep) closeOtherTabs(keep, p.paneIndex); setEditorMenu(false); }}>Close Other Editors</button>
                  </div>
                )}
              </div>
            </div>
          </div>
          <div className="crumb pane-crumb">
            {p.tabs.includes(paneActive) ? (
              <>justine-portfolio &rsaquo; {paneFile.d} &rsaquo; <FileIcon f={paneFile} /><span className="crumb-file">{paneFile.n}</span></>
            ) : (
              <span className="cm">justine-portfolio</span>
            )}
          </div>
          </>
        )}
        <div className="scroll" ref={p.no===1 ? scrollRef : undefined} style={{minHeight:0}}>
          <div className="wrap">
            <div className="gut">{GUT}</div>

            {(p.tabs.length === 0) && (
              <section className="pane on empty-pane">
                <div className="empty-editor">
                  <div className="empty-watermark">JMH</div>
                  <p>Show All Commands <span>Ctrl+Shift+P</span></p>
                  <p>Go to File <span>Ctrl+P</span></p>
                  <p>Open File from Explorer</p>
                </div>
              </section>
            )}
            {/* WELCOME */}
            <section className={"pane" + (paneActive === "welcome" && p.tabs.includes("welcome") ? " on" : "")} id="welcome">
              <div className="welcome-bg" style={{ backgroundImage: `url(${process.env.PUBLIC_URL + "/assets/justinem/background.jpg"})` }} aria-hidden="true" />
              <div className="hero welcome-hero">
                <div>
                  <div className="cm">
                    import {"{ "}
                    <b>Developer</b>
                    {" }"} from "@bulacan/ph";
                  </div>
                  <div className="cm mt">{"// Hello, World! I’m"}</div>
                  <div className="name name-with-mark">
                    <span className="name-text">Justine M. Hilario</span>
                  </div>
                  <div className="tp">
                    &lt;<span><b>{typed}</b></span>
                    <i className="caret" />
                    /&gt;
                  </div>
                  <p className="lead">
                    <b>Full Stack Developer with 3+ years of hands-on experience in building and maintaining scalable
                    web applications using React, TypeScript, Laravel, and MySQL. Experienced in end-to-end system development, collaborating with teams and delivering internal and client-facing business systems.
                    Focused on clean code, performance and continuous learning.</b>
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
              </div>
            </section>

            {/* PROJECTS */}
            <section className={"pane" + (paneActive === "projects" && p.tabs.includes("projects") ? " on" : "")} id="projects">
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
              className={"pane" + (paneActive === "supportive" && p.tabs.includes("supportive") ? " on" : "")}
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
            <section className={"pane tech" + (paneActive === "tech" && p.tabs.includes("tech") ? " on" : "")} id="tech">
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
            <section className={"pane" + (paneActive === "github" && p.tabs.includes("github") ? " on" : "")} id="github">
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
            <section className={"pane md" + (paneActive === "about" && p.tabs.includes("about") ? " on" : "")} id="about">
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
            <section className={"pane" + (paneActive === "contact" && p.tabs.includes("contact") ? " on" : "")} id="contact">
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
          );
          if (split && idx < panes.length - 1) {
            out.push(
              <div
                key={"sash" + idx}
                className="split-sash"
                title="Drag to resize. Double-click to reset."
                onMouseDown={(e) => {
                  const wrap = (e.currentTarget.parentElement as HTMLDivElement | null);
                  if (!wrap) return;
                  const rectW = wrap.getBoundingClientRect().width || 1;
                  const sizes = panes.map((_,i)=> splitSizes[i] ?? (100/panes.length));
                  splitDrag.current = { idx, startX: e.clientX, sizes, wrapW: rectW };
                  const onMove = (ev: MouseEvent) => {
                    const d = splitDrag.current; if (!d) return;
                    const dxPct = ((ev.clientX - d.startX) / d.wrapW) * 100;
                    const next = [...d.sizes];
                    const a = d.idx; const b = d.idx + 1;
                    const total = next[a] + next[b];
                    const left = Math.min(80, Math.max(20, next[a] + dxPct));
                    next[a] = left; next[b] = total - left;
                    setSplitSizes(next);
                  };
                  const onUp = () => { splitDrag.current = null; window.removeEventListener('mousemove', onMove); window.removeEventListener('mouseup', onUp); };
                  window.addEventListener('mousemove', onMove);
                  window.addEventListener('mouseup', onUp);
                  e.preventDefault();
                }}
                onDoubleClick={() => setSplitSizes([])}
              />
            );
          }
          });
          return out;
        })()}
        </div>
      </div>

      <div className={"panel" + (collapsed ? " panel-collapsed" : "")}>
        <div className="pt">
          <span className={panelTab === "problems" ? "on" : ""} onClick={() => { setPanelTab("problems"); setCollapsed(false); }}>PROBLEMS</span>
          <span className={panelTab === "output" ? "on" : ""} onClick={() => { setPanelTab("output"); setCollapsed(false); }}>OUTPUT</span>
          <span className={panelTab === "terminal" ? "on" : ""} onClick={() => { setPanelTab("terminal"); setCollapsed(false); }}>TERMINAL</span>
          <div className="ic">
            <button title="New terminal" onClick={() => { setCollapsed(false); setPanelTab("terminal"); setOut((o)=>[...o,{t:"--- new terminal ---", c:"cm"}]); pushStatus("New terminal"); }}>
              <Plus size={16} strokeWidth={1.6} />
            </button>
            <button id="clr" title="Clear" onClick={() => { setOut([]); pushStatus("Terminal cleared"); }}>
              <Trash2 size={16} strokeWidth={1.6} />
            </button>
            <button title="Toggle panel" onClick={() => setCollapsed((c) => !c)}>
              {collapsed ? <ChevronUp size={16} strokeWidth={1.6} /> : <ChevronDown size={16} strokeWidth={1.6} />}
            </button>
          </div>
        </div>
        {!collapsed && (
          <>
            <div className="term" ref={termRef} style={{ display: panelTab === "terminal" ? "block" : "none" }}>
              <div id="out">
                {out.map((o, i) => (
                  <div key={i} className={o.c}>
                    {o.t}
                  </div>
                ))}
              </div>
              <div className="term-line">
                <b>justine@portfolio:~$</b>{" "}
                <input
                  value={termVal}
                  onChange={(e) => setTermVal(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key !== "Enter") return;
                    runCommand(termVal);
                    setTermVal("");
                    setTimeout(() => { if (termRef.current) termRef.current.scrollTop = termRef.current.scrollHeight; }, 0);
                  }}
                  placeholder="type a command..."
                  autoComplete="off"
                  spellCheck={false}
                />
              </div>
            </div>
            <div className="term panel-pad" style={{ display: panelTab === "problems" ? "block" : "none" }}>
              <div className="cm">No problems have been detected in the workspace.</div>
            </div>
            <div className="term panel-pad" style={{ display: panelTab === "output" ? "block" : "none" }}>
              <div><b>[portfolio]</b> Active file: {file.n}</div>
              <div><b>[portfolio]</b> Theme: {(THEMES[themeIndex] ?? THEMES[0])[0]}</div>
              <div><b>[portfolio]</b> Icons: {(ICON_THEMES[iconIndex] ?? ICON_THEMES[0])[0]}</div>
              <div><b>[portfolio]</b> Status: {status}</div>
            </div>
          </>
        )}
      </div>

      <div className="foot">
        <div>
          <button className="fb fb-btn" onClick={() => { window.open(SOCIALS.github, "_blank"); }} title="Open GitHub">&#x2387; main*</button>
          <button className="fb fb-btn" onClick={() => setPanelTab("problems")} title="Problems">&#x2298; 0  &#x26A0; 0</button>
          <span className="fb status-msg">{status}</span>
        </div>
        <div>
          <span className="fb">Ln 1, Col 1</span>
          <button className="fb fb-btn" onClick={() => { setSpaces((s)=> s===2?4:2); pushStatus("Tab size changed"); }} title="Select Indentation">Spaces: {spaces}</button>
          <span className="fb">UTF-8</span>
          <button className="fb fb-btn" onClick={() => { setEol((v)=> v==="LF"?"CRLF":"LF"); pushStatus("End of line changed"); }} title="Select End of Line Sequence">{eol}</button>
          <button className="fb fb-btn" id="lang" onClick={() => setPicker("commands")} title="Select Language Mode">{`{ } ${file.l}`}</button>
          <button className="fb fb-btn" onClick={() => pushStatus("Prettier: formatting ready")} title="Prettier">Prettier</button>
          <button className="fb fb-btn" onClick={() => pushStatus("No new notifications")} title="Notifications">&#x1F514;</button>
        </div>
      </div>

      {picker && (picker === "theme" || picker === "icons") && (
        <Picker
          title={picker === "theme" ? "Select Color Theme (Up/Down to Preview)" : "Select File Icon Theme"}
          items={(picker === "theme" ? THEMES : ICON_THEMES) as unknown as [string, string][]}
          current={picker === "theme" ? themeIndex : iconIndex}
          onPick={(i) => {
            if (picker === "theme") { setThemeIndex(i); pushStatus(`Theme: ${THEMES[i][0]}`); }
            else { setIconIndex(i); pushStatus(`Icon theme: ${ICON_THEMES[i][0]}`); }
            setPicker(null);
          }}
          onCancel={() => setPicker(null)}
        />
      )}
      {picker && picker === "commands" && (
        <ActionPicker
          title="Type a command or file name"
          items={commands}
          onPick={(fn) => { fn(); setPicker(null); }}
          onCancel={() => setPicker(null)}
        />
      )}
      {picker && picker === "settings" && (
        <ActionPicker
          title="Search settings"
          items={settingsItems}
          onPick={(fn) => { fn(); }}
          onCancel={() => setPicker(null)}
        />
      )}
      {picker && picker === "profiles" && (
        <ActionPicker
          title="Select a Profile"
          items={profileItems}
          onPick={(fn) => { fn(); }}
          onCancel={() => setPicker(null)}
        />
      )}

      {tabMenu && (
        <>
          <div style={{ position: "fixed", inset: 0, zIndex: 69 }} onMouseDown={() => setTabMenu(null)} onContextMenu={(e)=>{e.preventDefault(); setTabMenu(null);}} />
          <div className="cmenu on" style={{ left: tabMenu.x, top: tabMenu.y, zIndex: 70, minWidth: 220 }}>
            <div onClick={() => { setPinned((p)=>({ ...p, [tabMenu.id]: !p[tabMenu.id] })); pushStatus(pinned[tabMenu.id] ? "Unpinned" : "Pinned"); setTabMenu(null); }}>{pinned[tabMenu.id] ? "Unpin" : "Pin"}</div>
            <div className="sep" />
            <div onClick={() => { closeTab(tabMenu.id, tabMenu.pane); setTabMenu(null); }}>Close</div>
            <div onClick={() => { closeOtherTabs(tabMenu.id, tabMenu.pane); setTabMenu(null); }}>Close Others</div>
            <div onClick={() => { closeTabsToRight(tabMenu.id, tabMenu.pane); setTabMenu(null); }}>Close to the Right</div>
            <div onClick={() => { closeAllTabs(tabMenu.pane); setTabMenu(null); }}>Close All</div>
            <div className="sep" />
            <div onClick={() => { splitEditorRight(); setTabMenu(null); }}>Split Right</div>
            <div className="sep" />
            <div onClick={() => { const f = FILES.find(x=>x.id===tabMenu.id); if(f) navigator.clipboard?.writeText(f.n); pushStatus("Copied file name"); setTabMenu(null); }}>Copy File Name</div>
          </div>
        </>
      )}

      {lb && <Lightbox lb={lb} setLb={setLb} />}
    </div>
  );
}
