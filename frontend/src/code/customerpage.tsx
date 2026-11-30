"use client";

import * as React from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, animate, motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";
import { addPropertyControls, ControlType } from "@/deframer";

interface Props {
  heading?: string;
  description?: string;
  showSearch?: boolean;
  showFilters?: boolean;
  showDescriptions?: boolean;
  style?: React.CSSProperties;
}

interface ApiClient {
  id: number;
  name: string;
  detail?: string | null;
  is_published?: boolean | number;
  sort_order?: number;
}

interface ApiSector {
  id: number;
  name: string;
  description?: string | null;
  is_published?: boolean | number;
  sort_order?: number;
  clients?: ApiClient[];
}

interface Sector {
  id: number;
  name: string;
  description: string;
  clients: Client[];
}

interface Client {
  id: number;
  name: string;
  detail: string;
  sortOrder: number;
}

const API_URL = "https://api.beonlineict.com/api/clients";

/* Same palette as the service pages. */
const C = {
  ink: "#06182C", // deep navy
  black: "#03080F",
  azure: "#1F6FEB",
  light: "#8EC5FF", // light blue
  sky: "#EEF5FD",
  white: "#FFFFFF",
  text: "#445A72",
  muted: "#7C90A6",
  border: "#D9E5F2",
};

const EASE = [0.22, 1, 0.36, 1] as const;

function isPublished(value?: boolean | number) {
  return value !== false && value !== 0;
}

/** Counts up once when scrolled into view. */
function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = !!useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setValue(to);
      return;
    }
    const controls = animate(0, to, {
      duration: 1.6,
      ease: EASE,
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to, reduce]);

  return (
    <span ref={ref}>
      {value}
      {suffix}
    </span>
  );
}

/** IT-infrastructure topology: core, distribution and edge nodes with data packets flowing along links. */
function NetworkCanvas({ reduce }: { reduce: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    type Kind = "core" | "router" | "server" | "db" | "ap";
    type Node = { x: number; y: number; kind: Kind; label: string; pulse: number; seed: number };
    type Link = { a: number; b: number; pts: [number, number][]; segs: number[]; len: number };
    type Packet = { link: number; t: number; dir: 1 | -1; speed: number };

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const LIGHT = "142,197,255";
    let w = 0;
    let h = 0;
    let nodes: Node[] = [];
    let links: Link[] = [];
    let adj: number[][] = [];
    let packets: Packet[] = [];
    let raf = 0;
    let running = true;
    let last = performance.now();
    let spawn = 0;
    let hover = -1;
    const mouse = { x: -9999, y: -9999 };

    const makeLink = (a: number, b: number): Link => {
      const A = nodes[a];
      const B = nodes[b];
      const midY = (A.y + B.y) / 2;
      const pts: [number, number][] =
        Math.abs(A.y - B.y) < 6
          ? [[A.x, A.y], [B.x, B.y]]
          : [[A.x, A.y], [A.x, midY], [B.x, midY], [B.x, B.y]];
      const segs: number[] = [];
      let len = 0;
      for (let i = 1; i < pts.length; i++) {
        const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
        segs.push(d);
        len += d;
      }
      return { a, b, pts, segs, len };
    };

    const pointAt = (l: Link, t: number): [number, number] => {
      let d = Math.max(0, Math.min(1, t)) * l.len;
      for (let i = 0; i < l.segs.length; i++) {
        if (d <= l.segs[i] || i === l.segs.length - 1) {
          const k = l.segs[i] ? d / l.segs[i] : 0;
          return [l.pts[i][0] + (l.pts[i + 1][0] - l.pts[i][0]) * k, l.pts[i][1] + (l.pts[i + 1][1] - l.pts[i][1]) * k];
        }
        d -= l.segs[i];
      }
      return l.pts[l.pts.length - 1];
    };

    const build = () => {
      const small = w < 640;
      nodes = [];
      links = [];
      const jitter = (n: number) => (Math.random() - 0.5) * n;
      nodes.push({ x: w * 0.62, y: h * 0.2, kind: "core", label: "CORE", pulse: 0, seed: Math.random() * 6 });

      const dKinds: [Kind, string][] = [["router", "FW"], ["router", "RTR"], ["router", "LB"], ["router", "SW"]];
      const dCount = small ? 3 : 4;
      for (let i = 0; i < dCount; i++) {
        const x = w * 0.2 + ((w * 0.72) / (dCount - 1)) * i;
        nodes.push({ x, y: h * 0.5 + jitter(h * 0.05), kind: dKinds[i][0], label: dKinds[i][1], pulse: 0, seed: Math.random() * 6 });
      }

      const eKinds: [Kind, string][] = [["server", "SRV"], ["db", "DB"], ["ap", "AP"], ["server", "VM"], ["db", "NAS"], ["server", "SRV"], ["ap", "AP"], ["db", "DB"], ["server", "APP"]];
      const eCount = small ? 5 : 9;
      const eStart = nodes.length;
      for (let i = 0; i < eCount; i++) {
        const x = w * 0.08 + ((w * 0.86) / (eCount - 1)) * i;
        nodes.push({ x, y: h * 0.8 + jitter(h * 0.05), kind: eKinds[i][0], label: eKinds[i][1], pulse: 0, seed: Math.random() * 6 });
      }

      for (let i = 1; i <= dCount; i++) links.push(makeLink(0, i));
      for (let i = 1; i < dCount; i++) links.push(makeLink(i, i + 1));
      const parentOf = new Array(eCount).fill(-1);
      for (let e = 0; e < eCount; e++) {
        let best = 1;
        for (let d = 1; d <= dCount; d++) if (Math.abs(nodes[d].x - nodes[eStart + e].x) < Math.abs(nodes[best].x - nodes[eStart + e].x)) best = d;
        parentOf[e] = best;
        links.push(makeLink(best, eStart + e));
        // some edge nodes also dual-home to a neighbouring distribution node
        if (e % 3 === 1) {
          const alt = best < dCount ? best + 1 : best - 1;
          links.push(makeLink(alt, eStart + e));
        }
      }
      adj = nodes.map(() => []);
      links.forEach((l, i) => {
        adj[l.a].push(i);
        adj[l.b].push(i);
      });
      packets = [];
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = rect.width;
      h = rect.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      build();
    };

    const send = (from: number) => {
      if (!adj[from]?.length) return;
      const li = adj[from][Math.floor(Math.random() * adj[from].length)];
      packets.push({ link: li, t: 0, dir: links[li].a === from ? 1 : -1, speed: 110 + Math.random() * 90 });
    };

    const drawNode = (n: Node, time: number, hot: boolean) => {
      const p = n.pulse;
      const alpha = 0.4 + p * 0.35 + (hot ? 0.2 : 0);
      ctx.save();
      ctx.translate(n.x, n.y);
      if (p > 0.05 || hot) {
        ctx.shadowColor = `rgba(${LIGHT},0.6)`;
        ctx.shadowBlur = 4 + p * 9 + (hot ? 6 : 0);
      }
      ctx.fillStyle = "rgba(6,24,44,0.92)";
      ctx.strokeStyle = `rgba(${LIGHT},${Math.min(alpha, 1)})`;
      ctx.lineWidth = 1.2;
      const s = hot ? 1.18 : 1;
      ctx.scale(s, s);

      if (n.kind === "core") {
        ctx.beginPath();
        ctx.arc(0, 0, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, 0, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${LIGHT},${0.7 + p * 0.3})`;
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.setLineDash([3, 5]);
        ctx.lineDashOffset = -time * 8;
        ctx.strokeStyle = `rgba(${LIGHT},0.22)`;
        ctx.beginPath();
        ctx.arc(0, 0, 21, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
      } else if (n.kind === "router") {
        ctx.beginPath();
        ctx.arc(0, 0, 9, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(-4, 0); ctx.lineTo(4, 0); ctx.moveTo(0, -4); ctx.lineTo(0, 4);
        ctx.stroke();
      } else if (n.kind === "server") {
        ctx.beginPath();
        ctx.roundRect(-10, -8, 20, 16, 3);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(-6, -2); ctx.lineTo(3, -2); ctx.moveTo(-6, 3); ctx.lineTo(3, 3);
        ctx.stroke();
        const led = 0.4 + 0.6 * Math.abs(Math.sin(time * 2 + n.seed));
        ctx.fillStyle = `rgba(${LIGHT},${led})`;
        ctx.beginPath();
        ctx.arc(6.5, -2, 1.4, 0, Math.PI * 2);
        ctx.fill();
      } else if (n.kind === "db") {
        ctx.beginPath();
        ctx.ellipse(0, -6, 9, 3.4, 0, 0, Math.PI * 2);
        ctx.moveTo(-9, -6); ctx.lineTo(-9, 6);
        ctx.moveTo(9, -6); ctx.lineTo(9, 6);
        ctx.ellipse(0, 6, 9, 3.4, 0, 0, Math.PI);
        ctx.fill();
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(0, 0, 9, 3.4, 0, 0, Math.PI);
        ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.arc(0, 4, 2, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${LIGHT},0.9)`;
        ctx.fill();
        for (let r = 6; r <= 12; r += 6) {
          ctx.beginPath();
          ctx.arc(0, 4, r, Math.PI * 1.25, Math.PI * 1.75);
          ctx.stroke();
        }
      }
      ctx.restore();
    };

    const draw = (time: number, dt: number) => {
      ctx.clearRect(0, 0, w, h);

      // links
      ctx.lineWidth = 1;
      for (const l of links) {
        ctx.strokeStyle = `rgba(${LIGHT},0.11)`;
        ctx.beginPath();
        l.pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
        ctx.stroke();
      }

      // packets
      if (!reduce) {
        spawn -= dt;
        if (spawn <= 0 && packets.length < 28) {
          send(Math.random() < 0.45 ? 0 : Math.floor(Math.random() * nodes.length));
          spawn = 0.18 + Math.random() * 0.3;
        }
        for (let i = packets.length - 1; i >= 0; i--) {
          const pk = packets[i];
          const l = links[pk.link];
          pk.t += (pk.speed * dt) / l.len;
          if (pk.t >= 1) {
            const dest = pk.dir === 1 ? l.b : l.a;
            nodes[dest].pulse = 1;
            packets.splice(i, 1);
            if (Math.random() < 0.75) {
              const options = adj[dest].filter((x) => x !== pk.link);
              if (options.length) {
                const li = options[Math.floor(Math.random() * options.length)];
                packets.push({ link: li, t: 0, dir: links[li].a === dest ? 1 : -1, speed: pk.speed });
              }
            }
            continue;
          }
          const tt = pk.dir === 1 ? pk.t : 1 - pk.t;
          for (let k = 4; k >= 0; k--) {
            const tk = pk.dir === 1 ? Math.max(0, tt - k * 0.012) : Math.min(1, tt + k * 0.012);
            const [x, y] = pointAt(l, tk);
            ctx.fillStyle = `rgba(${k === 0 ? "205,228,255" : LIGHT},${k === 0 ? 0.7 : 0.26 - k * 0.045})`;
            if (k === 0) {
              ctx.shadowColor = `rgba(${LIGHT},0.7)`;
              ctx.shadowBlur = 6;
            } else ctx.shadowBlur = 0;
            ctx.beginPath();
            ctx.arc(x, y, k === 0 ? 2.2 : 1.6, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.shadowBlur = 0;
        }
      }

      // nodes + labels
      ctx.font = "9px ui-monospace, SFMono-Regular, Menlo, monospace";
      ctx.textAlign = "center";
      nodes.forEach((n, i) => {
        n.pulse = Math.max(0, n.pulse - dt * 1.4);
        const hot = i === hover;
        drawNode(n, time, hot);
        ctx.fillStyle = hot ? "rgba(235,245,255,0.85)" : `rgba(${LIGHT},${0.28 + n.pulse * 0.3})`;
        ctx.fillText(n.label, n.x, n.y + (n.kind === "core" ? 36 : 24));
        if (hot) {
          ctx.strokeStyle = `rgba(${LIGHT},0.4)`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(n.x, n.y, 22, 0, Math.PI * 2);
          ctx.stroke();
        }
      });
    };

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (running) draw(now / 1000, dt);
      raf = requestAnimationFrame(loop);
    };

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      let best = -1;
      let bd = 34;
      nodes.forEach((n, i) => {
        const d = Math.hypot(n.x - mouse.x, n.y - mouse.y);
        if (d < bd) {
          bd = d;
          best = i;
        }
      });
      if (best !== hover) {
        hover = best;
        if (best >= 0 && !reduce) {
          nodes[best].pulse = 1;
          for (let k = 0; k < 3; k++) send(best);
        }
      }
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    const io = new IntersectionObserver(([entry]) => (running = entry.isIntersecting));
    io.observe(canvas);
    window.addEventListener("pointermove", onMove);

    if (reduce) draw(0, 0);
    else raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, [reduce]);

  return <canvas ref={ref} className="bo-network" aria-hidden="true" />;
}

/** Small, elegant client-name rail with a focus lens: names grow and glow as they pass the centre. */
function NameRail({ items, reduce }: { items: string[]; reduce: boolean }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  let list = [...items];
  while (list.length > 0 && list.length < 14) list = list.concat(items);

  useEffect(() => {
    const wrap = wrapRef.current;
    const track = trackRef.current;
    if (!wrap || !track || reduce || !items.length) return;

    const lis = Array.from(track.querySelectorAll<HTMLElement>("li"));
    const BASE = 36;
    let x = 0;
    let speed = BASE;
    let target = BASE;
    let raf = 0;
    let running = true;
    let last = performance.now();
    let cw = 0;
    let half = 0;

    const measure = () => {
      cw = wrap.clientWidth;
      half = track.scrollWidth / 2;
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(wrap);
    const io = new IntersectionObserver(([entry]) => (running = entry.isIntersecting));
    io.observe(wrap);

    const from = [52, 74, 98];
    const to = [31, 111, 235];

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      speed += (target - speed) * Math.min(1, dt * 5);
      if (running && half > 0) {
        x -= speed * dt;
        if (-x >= half) x += half;
        track.style.transform = `translate3d(${x}px,0,0)`;
        const c = cw / 2;
        for (const li of lis) {
          const mid = li.offsetLeft + li.offsetWidth / 2 + x;
          const k = Math.max(0, 1 - Math.abs(mid - c) / (cw * 0.24));
          const e = k * k * (3 - 2 * k);
          li.style.transform = `scale(${1 + 0.3 * e})`;
          li.style.opacity = String(0.82 + 0.18 * e);
          li.style.color = `rgb(${from.map((f, i) => Math.round(f + (to[i] - f) * e)).join(",")})`;
        }
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const slow = () => (target = 0);
    const go = () => (target = BASE);
    wrap.addEventListener("pointerenter", slow);
    wrap.addEventListener("pointerleave", go);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      wrap.removeEventListener("pointerenter", slow);
      wrap.removeEventListener("pointerleave", go);
    };
  }, [items, reduce]);

  if (!items.length) return null;

  return (
    <div className={`bo-rail ${reduce ? "static" : ""}`} ref={wrapRef}>
      {!reduce && <span className="bo-rail-lens" aria-hidden="true" />}
      <div className="bo-rail-track" ref={trackRef}>
        {(reduce ? [0] : [0, 1]).map((copy) => (
          <ul className="bo-rail-list" key={copy} aria-hidden={copy === 1}>
            {(reduce ? items : list).map((name, i) => (
              <li key={`${copy}-${i}`}>{name}</li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

/* Replace with your own photos in /public/images. Any file that is missing hides itself. */
const photos = [
  { src: "/images/clients-1.jpg", alt: "BeOnline engineers and a client team reviewing a project plan together" },
  { src: "/images/clients-2.jpg", alt: "Ethiopian IT professional configuring network equipment on site" },
  { src: "/images/clients-3.jpg", alt: "Colleagues in a workshop at a modern Ethiopian office" },
];

function PhotoBand({ reduce }: { reduce: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y0 = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [50, -50]);
  const y1 = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [110, -110]);
  const y2 = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [30, -30]);
  const ys = [y0, y1, y2];

  return (
    <div className="bo-photos" ref={ref}>
      {photos.map((ph, i) => (
        <motion.figure
          key={ph.src}
          className={`bo-photo bo-photo-${i}`}
          style={{ y: ys[i] }}
        >
          <motion.div
            className="bo-photo-clip"
            initial={reduce ? { opacity: 0 } : { clipPath: "inset(100% 0 0 0)" }}
            whileInView={reduce ? { opacity: 1 } : { clipPath: "inset(0% 0 0 0)" }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: reduce ? 0.2 : 1.2, ease: EASE, delay: reduce ? 0 : i * 0.14 }}
          >
            <img
              src={ph.src}
              alt={ph.alt}
              loading="lazy"
              onError={(e) => {
                const fig = e.currentTarget.closest("figure");
                if (fig) (fig as HTMLElement).style.display = "none";
              }}
            />
          </motion.div>
        </motion.figure>
      ))}
    </div>
  );
}

export default function BeOnlineClients(
  props: Props & {
    [
      DefaultPropKey in
        | "heading"
        | "description"
        | "showSearch"
        | "showFilters"
        | "showDescriptions"
    ]-?: Props[DefaultPropKey] extends infer DefaultPropValue
      ? DefaultPropValue extends undefined
        ? never
        : DefaultPropValue
      : never;
  },
) {
  const [search, setSearch] = useState("");
  const [activeSector, setActiveSector] = useState("All");
  const [sectors, setSectors] = useState<Sector[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const reduce = !!useReducedMotion();

  useEffect(() => {
    const controller = new AbortController();

    async function fetchCustomers() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(API_URL, {
          method: "GET",
          headers: { Accept: "application/json" },
          cache: "no-store",
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(`API request failed: ${response.status}`);
        }

        const result = await response.json();

        if (!result.success || !Array.isArray(result.data)) {
          throw new Error("Unexpected customers API response.");
        }

        // Normalize the nested Laravel response.
        const normalizedSectors: Sector[] = (result.data as ApiSector[])
          .filter((sector) => isPublished(sector.is_published) && typeof sector.name === "string")
          .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))
          .map((sector) => ({
            id: sector.id,
            name: sector.name,
            description: sector.description ?? "",
            clients: (sector.clients ?? [])
              .filter((client) => isPublished(client.is_published) && typeof client.name === "string")
              .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))
              .map((client) => ({
                id: client.id,
                name: client.name,
                detail: client.detail ?? "",
                sortOrder: client.sort_order ?? 0,
              })),
          }));

        setSectors(normalizedSectors);
      } catch (err) {
        if (controller.signal.aborted) return;
        console.error("Customers API error:", err);
        setError(err instanceof Error ? err.message : "Unable to load customers.");
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchCustomers();
    return () => controller.abort();
  }, []);

  // Dynamic organization count.
  const totalClients = useMemo(
    () => sectors.reduce((total, sector) => total + sector.clients.length, 0),
    [sectors],
  );

  // Client names for the scrolling rows.
  const names = useMemo(() => sectors.flatMap((sector) => sector.clients.map((c) => c.name)), [sectors]);
  const { scrollYProgress } = useScroll();

  // Dynamic sector filters.
  const sectorOptions = useMemo(() => ["All", ...sectors.map((sector) => sector.name)], [sectors]);

  // Reset filter if the selected sector is no longer available.
  useEffect(() => {
    if (activeSector !== "All" && !sectors.some((sector) => sector.name === activeSector)) {
      setActiveSector("All");
    }
  }, [sectors, activeSector]);

  // Search and filter organizations.
  const visibleGroups = useMemo(() => {
    const query = search.trim().toLowerCase();

    return sectors
      .filter((sector) => activeSector === "All" || sector.name === activeSector)
      .map((sector) => ({
        ...sector,
        clients: sector.clients.filter((client) => {
          return (
            !query ||
            client.name.toLowerCase().includes(query) ||
            client.detail.toLowerCase().includes(query) ||
            sector.name.toLowerCase().includes(query) ||
            sector.description.toLowerCase().includes(query)
          );
        }),
      }))
      .filter((sector) => sector.clients.length > 0);
  }, [sectors, search, activeSector]);

  const styles = `
    .bo-clients, .bo-clients * { box-sizing: border-box; }

    .bo-clients {
      --serif: "Times New Roman", Times, "Liberation Serif", serif;
      --ease: cubic-bezier(0.22, 1, 0.36, 1);
      width: 100%;
      background: ${C.white};
      color: ${C.ink};
      font-family: Inter, sans-serif;
      font-weight: 400;
      padding: 0 0 88px;
      overflow: clip;
      -webkit-font-smoothing: antialiased;
    }
    .bo-clients-inner { max-width: 1196px; margin: 0 auto; padding: 0 48px; position: relative; }

    /* ---------- Hero (deep blue, moving light) ---------- */
    .bo-clients-hero {
      position: relative;
      isolation: isolate;
      overflow: hidden;
      padding: 112px 0 84px;
      color: ${C.white};
      background: linear-gradient(160deg, ${C.black} 0%, ${C.ink} 55%, #0B2A52 100%);
    }
    .bo-clients-hero::after {
      content: ""; position: absolute; left: 0; right: 0; bottom: 0; height: 1px; z-index: 1;
      background: linear-gradient(90deg, transparent, rgba(142, 197, 255, 0.55), transparent);
      background-size: 200% 100%; animation: bo-sweep 6s linear infinite;
    }
    @keyframes bo-sweep { from { background-position: 200% 0; } to { background-position: -200% 0; } }
    .bo-aurora { position: absolute; z-index: -2; border-radius: 50%; filter: blur(70px); will-change: transform; }
    .bo-aurora-a { width: 620px; height: 620px; left: -160px; top: -260px; background: rgba(31, 111, 235, 0.38); animation: bo-drift-a 16s ease-in-out infinite alternate; }
    .bo-aurora-b { width: 520px; height: 520px; right: -140px; top: -80px; background: rgba(142, 197, 255, 0.16); animation: bo-drift-b 20s ease-in-out infinite alternate; }
    .bo-aurora-c { width: 420px; height: 420px; left: 38%; bottom: -260px; background: rgba(31, 111, 235, 0.26); animation: bo-drift-a 24s ease-in-out infinite alternate-reverse; }
    @keyframes bo-drift-a { to { transform: translate(140px, 90px) scale(1.18); } }
    @keyframes bo-drift-b { to { transform: translate(-160px, 120px) scale(0.88); } }
    .bo-hero-grid {
      position: absolute; inset: 0; z-index: -1;
      background-image:
        linear-gradient(rgba(142, 197, 255, 0.045) 1px, transparent 1px),
        linear-gradient(90deg, rgba(142, 197, 255, 0.045) 1px, transparent 1px);
      background-size: 72px 72px;
      mask-image: radial-gradient(ellipse at 25% 30%, #000 10%, transparent 72%);
      -webkit-mask-image: radial-gradient(ellipse at 25% 30%, #000 10%, transparent 72%);
      animation: bo-grid 50s linear infinite;
    }
    @keyframes bo-grid { to { background-position: 72px 72px, 72px 72px; } }

    .bo-clients-head { display: grid; grid-template-columns: 1.2fr 1fr; gap: 72px; align-items: end; }
    .bo-clients-heading {
      margin: 0 0 24px; font-family: var(--serif); font-size: clamp(42px, 5.6vw, 76px);
      font-weight: 400; line-height: 1.02; letter-spacing: -0.02em; color: ${C.white};
    }
    .bo-word { display: inline-block; overflow: hidden; vertical-align: top; padding: 0 0.04em 0.14em; margin-right: 0.2em; }
    .bo-word > span { display: inline-block; will-change: transform; }
    .bo-clients-description { max-width: 500px; margin: 0; color: #B7CDE6; font-size: 16px; line-height: 1.75; text-wrap: pretty; }
    .bo-clients-stats { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); }
    .bo-clients-stat { padding: 0 0 0 24px; border-left: 1px solid rgba(142, 197, 255, 0.25); }
    .bo-clients-stat:first-child { padding-left: 0; border-left: 0; }
    .bo-clients-stat-value {
      font-family: var(--serif); font-size: clamp(34px, 3.8vw, 52px); font-weight: 400; line-height: 1;
      font-variant-numeric: lining-nums tabular-nums;
      background: linear-gradient(180deg, ${C.white} 20%, ${C.light} 100%);
      -webkit-background-clip: text; background-clip: text; color: transparent;
    }
    .bo-clients-stat-label { margin-top: 12px; color: #8FB0D4; font-size: 12px; letter-spacing: 0.06em; text-transform: uppercase; }

    /* ---------- Controls ---------- */
    .bo-clients-controls {
      position: sticky; top: 0; z-index: 5;
      display: flex; align-items: center; justify-content: space-between; gap: 32px; flex-wrap: wrap;
      margin: 0 -48px; padding: 0 48px;
      background: rgba(255, 255, 255, 0.88);
      backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px);
      border-bottom: 1px solid ${C.border};
    }
    .bo-clients-filters { display: flex; flex-wrap: wrap; gap: 28px; }
    .bo-clients-filter {
      position: relative; padding: 22px 0; border: 0; background: none; color: ${C.muted};
      font: 400 14px/1 Inter, sans-serif; cursor: pointer; transition: color 300ms ease;
    }
    .bo-clients-filter:hover, .bo-clients-filter.active { color: ${C.azure}; }
    .bo-clients-filter:focus-visible { outline: 2px solid ${C.azure}; outline-offset: -2px; }
    .bo-clients-filter-pill {
      position: absolute; left: 0; right: 0; bottom: -1px; height: 2px;
      background: linear-gradient(90deg, ${C.azure}, ${C.light}); box-shadow: 0 0 14px rgba(31, 111, 235, 0.55);
    }
    .bo-clients-search-wrap { position: relative; width: 260px; flex: 0 1 260px; }
    .bo-clients-search-icon { position: absolute; left: 0; top: 50%; transform: translateY(-50%); width: 16px; height: 16px; color: ${C.azure}; pointer-events: none; }
    .bo-clients-search { width: 100%; height: 58px; padding: 0 0 0 28px; border: 0; border-radius: 0; background: transparent; color: ${C.ink}; font: inherit; font-size: 14px; outline: none; }
    .bo-clients-search::placeholder { color: ${C.muted}; }
    .bo-clients-search-wrap::after {
      content: ""; position: absolute; left: 0; right: 0; bottom: 12px; height: 1px;
      background: linear-gradient(90deg, ${C.azure}, ${C.light});
      transform: scaleX(0); transform-origin: left; transition: transform 600ms var(--ease);
    }
    .bo-clients-search-wrap:focus-within::after { transform: scaleX(1); }

    /* ---------- Groups ---------- */
    .bo-clients-list { padding-top: 24px; }
    .bo-clients-group { padding: 56px 0 8px; }
    .bo-clients-group-header { display: grid; grid-template-columns: 1fr auto; align-items: baseline; gap: 24px; margin-bottom: 28px; }
    .bo-clients-group-title { margin: 0; font-family: var(--serif); font-size: clamp(26px, 3vw, 38px); font-weight: 400; letter-spacing: -0.01em; line-height: 1.15; color: ${C.ink}; }
    .bo-clients-group-description { margin: 10px 0 0; max-width: 560px; color: ${C.muted}; font-size: 14px; line-height: 1.7; }
    .bo-clients-group-count { color: ${C.azure}; font-size: 12px; letter-spacing: 0.06em; text-transform: uppercase; white-space: nowrap; }

    .bo-clients-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); border-top: 1px solid ${C.ink}; }
    .bo-client-card {
      --mx: 50%; --my: 50%;
      position: relative; padding: 30px 26px 28px; border-bottom: 1px solid ${C.border}; cursor: default; overflow: hidden;
      transition: border-color 300ms ease;
    }
    /* navy fill sweeps up on hover */
    .bo-client-card::before {
      content: ""; position: absolute; inset: 0; z-index: 0;
      background: linear-gradient(180deg, #0B2A52, ${C.ink});
      transform: scaleY(0); transform-origin: bottom; transition: transform 650ms var(--ease);
    }
    /* light follows the cursor */
    .bo-client-card::after {
      content: ""; position: absolute; inset: 0; z-index: 1; pointer-events: none; opacity: 0; transition: opacity 400ms ease;
      background: radial-gradient(260px circle at var(--mx) var(--my), rgba(142, 197, 255, 0.34), transparent 70%);
    }
    .bo-client-card:hover::before { transform: scaleY(1); }
    .bo-client-card:hover::after { opacity: 1; }
    .bo-client-name, .bo-client-detail { position: relative; z-index: 2; }
    .bo-client-name {
      margin: 0; font-family: var(--serif); font-size: 22px; font-weight: 400; line-height: 1.3; overflow-wrap: anywhere;
      transition: transform 600ms var(--ease), color 400ms ease;
    }
    .bo-client-card:hover .bo-client-name { transform: translateX(8px); color: ${C.white}; }
    .bo-client-detail { margin: 8px 0 0; color: ${C.text}; font-size: 13.5px; line-height: 1.7; transition: transform 600ms var(--ease), color 400ms ease; }
    .bo-client-card:hover .bo-client-detail { transform: translateX(8px); color: ${C.light}; }

    /* ---------- States ---------- */
    .bo-clients-empty, .bo-clients-status { padding: 72px 24px; text-align: center; color: ${C.text}; font-size: 15px; line-height: 1.7; border-top: 1px solid ${C.ink}; border-bottom: 1px solid ${C.border}; }
    .bo-clients-empty-title { color: ${C.ink}; font-family: var(--serif); font-size: 26px; margin-bottom: 8px; }
    .bo-clients-retry { margin-top: 18px; }
    .bo-clients-retry .bo-clients-filter { padding: 10px 0; border-bottom: 1px solid ${C.azure}; color: ${C.azure}; }
    .bo-skeleton {
      height: 92px; border-bottom: 1px solid ${C.border};
      background: linear-gradient(100deg, transparent 30%, ${C.sky} 50%, transparent 70%); background-size: 220% 100%;
      animation: bo-shimmer 1.6s linear infinite;
    }
    @keyframes bo-shimmer { to { background-position: -120% 0; } }

    /* ---------- Closing block ---------- */
    .bo-clients-cta {
      position: relative; isolation: isolate; overflow: hidden; margin-top: 96px; padding: 88px 48px; text-align: center;
      border-radius: 28px; color: ${C.white};
      background: linear-gradient(160deg, ${C.black}, ${C.ink} 60%, #0B2A52);
    }
    .bo-clients-cta::before {
      content: ""; position: absolute; z-index: -1; width: 520px; height: 520px; left: 50%; top: -260px; margin-left: -260px; border-radius: 50%;
      background: radial-gradient(circle, rgba(31, 111, 235, 0.7), transparent 65%); filter: blur(30px);
      animation: bo-cta 10s ease-in-out infinite alternate;
    }
    @keyframes bo-cta { to { transform: translate(180px, 40px) scale(1.2); } }
    .bo-clients-cta::after {
      content: ""; position: absolute; inset: 0; border-radius: inherit; padding: 1px; pointer-events: none;
      background: conic-gradient(from var(--bo-angle, 0deg), transparent 0 70%, ${C.light} 90%, transparent);
      -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor;
      mask: linear-gradient(#000 0 0) content-box exclude, linear-gradient(#000 0 0);
      animation: bo-spin 7s linear infinite;
    }
    @property --bo-angle { syntax: "<angle>"; initial-value: 0deg; inherits: false; }
    @keyframes bo-spin { to { --bo-angle: 360deg; } }
    .bo-clients-cta-title { margin: 0 auto 16px; max-width: 640px; font-family: var(--serif); font-size: clamp(30px, 4vw, 50px); font-weight: 400; letter-spacing: -0.015em; line-height: 1.12; }
    .bo-clients-cta-description { margin: 0 auto; max-width: 460px; color: #B7CDE6; font-size: 15px; line-height: 1.75; }
    .bo-clients-cta-rule { display: block; width: 56px; height: 2px; background: linear-gradient(90deg, ${C.azure}, ${C.light}); margin: 32px auto 0; }

    /* ---------- Life: image, network, marquee, photos, progress ---------- */
    .bo-progress {
      position: fixed; top: 0; left: 0; right: 0; height: 2px; z-index: 60; transform-origin: left;
      background: linear-gradient(90deg, ${C.azure}, ${C.light});
    }
    .bo-hero-img {
      position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; z-index: -4;
      opacity: 0.2; filter: saturate(0.8) contrast(1.05);
      animation: bo-kenburns 30s ease-in-out infinite alternate;
    }
    @keyframes bo-kenburns { from { transform: scale(1.04) translate(0, 0); } to { transform: scale(1.16) translate(-2%, -2%); } }
    .bo-network {
      position: absolute; inset: 0; width: 100%; height: 100%; z-index: -1;
      opacity: 0.8; mask-image: linear-gradient(90deg, rgba(0,0,0,0.35), #000 55%); -webkit-mask-image: linear-gradient(90deg, rgba(0,0,0,0.35), #000 55%);
    }

    .bo-marquee { position: relative; overflow: hidden; border-bottom: 1px solid ${C.border}; background: linear-gradient(180deg, ${C.sky}, ${C.white}); }
    .bo-rail { position: relative; height: 96px; overflow: hidden; display: flex; align-items: center; cursor: default;
      mask-image: linear-gradient(90deg, transparent, #000 14%, #000 86%, transparent); -webkit-mask-image: linear-gradient(90deg, transparent, #000 14%, #000 86%, transparent); }
    .bo-rail-track { display: flex; width: max-content; will-change: transform; }
    .bo-rail-list { display: flex; align-items: center; margin: 0; padding: 0; list-style: none; }
    .bo-rail-list li {
      position: relative; padding: 0 32px; white-space: nowrap; font-family: var(--serif); font-size: 18px; letter-spacing: 0.01em;
      color: #344A62; opacity: 0.85; transform-origin: center; will-change: transform, opacity;
    }
    .bo-rail-list li::after { content: ""; position: absolute; right: 0; top: 50%; width: 1px; height: 16px; margin-top: -8px; background: #BFD0E3; }
    .bo-rail.static { overflow-x: auto; scrollbar-width: none; }
    .bo-rail.static .bo-rail-list li { opacity: 1; }
    .bo-rail-lens {
      position: absolute; left: 50%; top: 50%; width: 280px; height: 54px; margin: -27px 0 0 -140px; z-index: 2; pointer-events: none;
      border-radius: 999px; border: 1px solid rgba(31, 111, 235, 0.35);
      background: radial-gradient(closest-side, rgba(31, 111, 235, 0.10), transparent 80%);
      box-shadow: 0 0 22px rgba(31, 111, 235, 0.12), inset 0 0 14px rgba(142, 197, 255, 0.2);
      animation: bo-lens 4.5s ease-in-out infinite;
    }
    .bo-rail-lens::before, .bo-rail-lens::after {
      content: ""; position: absolute; left: 50%; width: 1px; height: 10px; margin-left: -0.5px; background: ${C.azure}; opacity: 0.6;
    }
    .bo-rail-lens::before { top: -14px; }
    .bo-rail-lens::after { bottom: -14px; }
    @keyframes bo-lens { 50% { box-shadow: 0 0 44px rgba(31, 111, 235, 0.3), inset 0 0 20px rgba(142, 197, 255, 0.4); border-color: rgba(31, 111, 235, 0.6); } }

    .bo-photos { display: grid; grid-template-columns: 1fr 1.25fr 1fr; gap: 20px; align-items: start; margin-top: 96px; padding-bottom: 60px; }
    .bo-photo { margin: 0; will-change: transform; }
    .bo-photo-clip { overflow: hidden; border-radius: 22px; background: ${C.sky}; }
    .bo-photo img { display: block; width: 100%; height: 100%; object-fit: cover; transition: transform 1.2s var(--ease); }
    .bo-photo:hover img { transform: scale(1.06); }
    .bo-photo-0 .bo-photo-clip { aspect-ratio: 4 / 5; }
    .bo-photo-1 .bo-photo-clip { aspect-ratio: 3 / 4; border-radius: 22px 22px 120px 22px; }
    .bo-photo-2 .bo-photo-clip { aspect-ratio: 4 / 5; }
    .bo-photo-0, .bo-photo-2 { margin-top: 56px; }

    /* ---------- Responsive ---------- */
    @media (max-width: 1000px) {
      .bo-clients-inner { padding: 0 32px; }
      .bo-clients-controls { margin: 0 -32px; padding: 0 32px; }
      .bo-clients-hero { padding: 88px 0 64px; }
      .bo-clients-head { grid-template-columns: 1fr; gap: 44px; }
      .bo-clients-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
    }
    @media (max-width: 640px) {
      .bo-clients { padding-bottom: 56px; }
      .bo-clients-inner { padding: 0 20px; }
      .bo-clients-hero { padding: 64px 0 48px; }
      .bo-clients-description { font-size: 15px; }
      .bo-clients-stat { padding-left: 14px; }
      .bo-clients-stat-label { font-size: 10px; }
      .bo-clients-controls { margin: 0 -20px; padding: 0 20px; flex-direction: column; align-items: stretch; gap: 0; }
      .bo-clients-search-wrap { width: 100%; flex: none; order: -1; }
      .bo-clients-filters { flex-wrap: nowrap; overflow-x: auto; gap: 24px; scrollbar-width: none; }
      .bo-clients-filters::-webkit-scrollbar { display: none; }
      .bo-clients-filter { flex: none; padding: 16px 0; }
      .bo-clients-group { padding-top: 40px; }
      .bo-clients-group-header { grid-template-columns: 1fr; gap: 8px; }
      .bo-clients-grid { grid-template-columns: 1fr; }
      .bo-clients-cta { margin-top: 64px; padding: 56px 24px; border-radius: 22px; }
      .bo-rail { height: 76px; }
      .bo-rail-lens { width: 220px; margin-left: -110px; height: 46px; margin-top: -23px; }
      .bo-rail-list li { font-size: 15px; padding: 0 22px; }
      .bo-photos { grid-template-columns: 1fr 1fr; margin-top: 64px; }
      .bo-photo-1 { grid-column: 1 / -1; grid-row: 1; }
      .bo-photo-1 .bo-photo-clip { aspect-ratio: 4 / 3; }
      .bo-photo-0, .bo-photo-2 { margin-top: 0; }
    }
    @media (hover: none) {
      .bo-client-card::before { display: none; }
    }
    @media (prefers-reduced-motion: reduce) {
      .bo-clients *, .bo-clients *::before, .bo-clients *::after { transition: none !important; animation: none !important; }
    }
  `;

  const fadeUp = (delay = 0) => ({
    initial: reduce ? { opacity: 0 } : { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.3 },
    transition: { duration: reduce ? 0.2 : 0.8, ease: EASE, delay: reduce ? 0 : delay },
  });

  return (
    <div className="bo-clients" style={props.style}>
      <style>{styles}</style>

      <motion.div className="bo-progress" style={{ scaleX: scrollYProgress }} aria-hidden="true" />

      <section className="bo-clients-hero">
        <img
          className="bo-hero-img"
          src="/images/clients-hero.jpg"
          alt=""
          aria-hidden="true"
          onError={(e) => {
            e.currentTarget.style.display = "none";
          }}
        />
        <span className="bo-aurora bo-aurora-a" aria-hidden="true" />
        <span className="bo-aurora bo-aurora-b" aria-hidden="true" />
        <span className="bo-aurora bo-aurora-c" aria-hidden="true" />
        <span className="bo-hero-grid" aria-hidden="true" />
        <NetworkCanvas reduce={reduce} />
        <div className="bo-clients-inner">
        <header className="bo-clients-head">
          <div>
            <h2 className="bo-clients-heading" aria-label={props.heading}>
              {String(props.heading)
                .split(" ")
                .map((word, i) => (
                  <span className="bo-word" key={i} aria-hidden="true">
                    <motion.span
                      initial={reduce ? { opacity: 0 } : { y: "115%" }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: reduce ? 0.2 : 1.1, ease: EASE, delay: reduce ? 0 : 0.15 + i * 0.1 }}
                    >
                      {word}
                    </motion.span>
                  </span>
                ))}
            </h2>
            <motion.p className="bo-clients-description" {...fadeUp(0.45)}>
              {props.description}
            </motion.p>
          </div>

          <motion.div className="bo-clients-stats" {...fadeUp(0.15)}>
            <div className="bo-clients-stat">
              <div className="bo-clients-stat-value">
                {loading ? "—" : <CountUp to={totalClients} suffix="+" />}
              </div>
              <div className="bo-clients-stat-label">Organizations listed</div>
            </div>
            <div className="bo-clients-stat">
              <div className="bo-clients-stat-value">
                {loading ? "—" : <CountUp to={sectors.length} suffix="+" />}
              </div>
              <div className="bo-clients-stat-label">Client sectors</div>
            </div>
            <div className="bo-clients-stat">
              <div className="bo-clients-stat-value">
                <CountUp to={15} suffix="+" />
              </div>
              <div className="bo-clients-stat-label">Years of experience</div>
            </div>
          </motion.div>
        </header>
        </div>
      </section>

      {!loading && !error && names.length > 0 && (
        <motion.div
          className="bo-marquee"
          aria-label="Our clients"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
        >
          <NameRail items={names} reduce={reduce} />
        </motion.div>
      )}

      <div className="bo-clients-inner">

        {!loading && !error && (props.showSearch || props.showFilters) && (
          <div className="bo-clients-controls">
            {props.showSearch && (
              <div className="bo-clients-search-wrap">
                <svg
                  className="bo-clients-search-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="m20 20-4-4" />
                </svg>
                <input
                  className="bo-clients-search"
                  type="search"
                  placeholder="Search organizations..."
                  aria-label="Search organizations"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                />
              </div>
            )}

            {props.showFilters && (
              <div className="bo-clients-filters" role="group" aria-label="Filter by sector">
                {sectorOptions.map((sector) => (
                  <button
                    key={sector}
                    type="button"
                    className={`bo-clients-filter ${activeSector === sector ? "active" : ""}`}
                    aria-pressed={activeSector === sector}
                    onClick={() => setActiveSector(sector)}
                  >
                    {activeSector === sector && (
                      <motion.span
                        layoutId="bo-filter-pill"
                        className="bo-clients-filter-pill"
                        transition={{ type: "spring", stiffness: 420, damping: 36 }}
                      />
                    )}
                    {sector}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        <div className="bo-clients-list">
          {loading ? (
            <div className="bo-clients-grid" aria-busy="true" aria-label="Loading organizations">
              {Array.from({ length: 6 }).map((_, i) => (
                <div className="bo-skeleton" key={i} />
              ))}
            </div>
          ) : error ? (
            <div className="bo-clients-status" role="alert">
              <div className="bo-clients-empty-title">Unable to load organizations</div>
              {error}
              <div className="bo-clients-retry">
                <button type="button" className="bo-clients-filter" onClick={() => window.location.reload()}>
                  Try again
                </button>
              </div>
            </div>
          ) : totalClients === 0 && sectors.length === 0 ? (
            <div className="bo-clients-empty">
              <div className="bo-clients-empty-title">No organizations available</div>
              Organizations will appear here when they are published in the admin portal.
            </div>
          ) : visibleGroups.length > 0 ? (
            visibleGroups.map((group) => (
              <section className="bo-clients-group" key={group.id}>
                <motion.div className="bo-clients-group-header" {...fadeUp()}>
                  <div>
                    <h3 className="bo-clients-group-title">{group.name}</h3>
                    {group.description && <p className="bo-clients-group-description">{group.description}</p>}
                  </div>
                  <span className="bo-clients-group-count">
                    {group.clients.length} {group.clients.length === 1 ? "organization" : "organizations"}
                  </span>
                </motion.div>

                <div className="bo-clients-grid">
                  <AnimatePresence initial={false} mode="popLayout">
                    {group.clients.map((client, i) => (
                      <motion.article
                        className="bo-client-card"
                        key={client.id}
                        onMouseMove={(e) => {
                          const r = e.currentTarget.getBoundingClientRect();
                          e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
                          e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
                        }}
                        layout={!reduce}
                        initial={reduce ? { opacity: 0 } : { opacity: 0, y: 16 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, scale: reduce ? 1 : 0.96 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ duration: reduce ? 0.2 : 0.9, ease: EASE, delay: reduce ? 0 : Math.min(i % 3, 2) * 0.1 }}
                      >
                        <h4 className="bo-client-name">{client.name}</h4>
                        {props.showDescriptions && client.detail && (
                          <p className="bo-client-detail">{client.detail}</p>
                        )}
                      </motion.article>
                    ))}
                  </AnimatePresence>
                </div>
              </section>
            ))
          ) : (
            <div className="bo-clients-empty">
              <div className="bo-clients-empty-title">No organizations found</div>
              Try another search term or select a different sector.
            </div>
          )}
        </div>

        <PhotoBand reduce={reduce} />

        <motion.footer className="bo-clients-cta" {...fadeUp()}>
          <h2 className="bo-clients-cta-title">Building better technology partnerships.</h2>
          <p className="bo-clients-cta-description">
            Join the organizations that trust BeOnline ICT with their technology needs.
          </p>
          <span className="bo-clients-cta-rule" />
        </motion.footer>
      </div>
    </div>
  );
}

BeOnlineClients.defaultProps = {
  heading: "Trusted by organizations. Built on experience.",
  description:
    "We work with organizations across public institutions, finance, international development, education, and enterprise to support their technology needs.",
  showSearch: true,
  showFilters: true,
  showDescriptions: true,
} as Partial<Props>;

addPropertyControls(BeOnlineClients, {
  heading: {
    type: ControlType.String,
    title: "Heading",
    defaultValue: "Trusted by organizations. Built on experience.",
  },
  description: {
    type: ControlType.String,
    title: "Description",
    defaultValue:
      "We work with organizations across public institutions, finance, international development, education, and enterprise to support their technology needs.",
    displayTextArea: true,
  },
  showSearch: { type: ControlType.Boolean, title: "Show Search", defaultValue: true },
  showFilters: { type: ControlType.Boolean, title: "Show Filters", defaultValue: true },
  showDescriptions: { type: ControlType.Boolean, title: "Show Descriptions", defaultValue: true },
});