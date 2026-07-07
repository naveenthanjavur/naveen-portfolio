import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  AnimatePresence,
  useInView,
} from "framer-motion";
import {
  Play,
  ArrowUpRight,
  Download,
  Mouse,
  Film,
  Palette,
  Sparkles,
  Camera,
  Wand2,
  Instagram,
  Youtube,
  Linkedin,
  Facebook,
  Github,
  Twitter,
  MessageCircle,
  Phone,
  Mail,
  MapPin,
  Send,
  Star,
  Plus,
  Minus,
  Clock,
  Rocket,
  CheckCircle2,
  XCircle,
  Upload,
  Sliders,
  MessagesSquare,
  RefreshCw,
  PackageCheck,
} from "lucide-react";
import { Toaster, toast } from "sonner";

import naveenPortraitAsset from "@/assets/naveen-portrait.jpg.asset.json";

import heroBg from "@/assets/hero-bg.jpg";
import workWedding from "@/assets/work-wedding.jpg";
import workBrand from "@/assets/work-brand.jpg";
import workReel from "@/assets/work-reel.jpg";
import workPoster from "@/assets/work-poster.jpg";
import workCorp from "@/assets/work-corp.jpg";
import workThumb from "@/assets/work-thumb.jpg";

const naveenPortrait = naveenPortraitAsset.url;
const naveenResumeUrl = "https://drive.google.com/file/d/1djoDrMuYCxHwwaQqpPaoAZVMbFHeCqi4/view?usp=sharing";

function trackResumeDownload() {
  try {
    const w = window as unknown as {
      dataLayer?: Array<Record<string, unknown>>;
      gtag?: (...args: unknown[]) => void;
      plausible?: (event: string, opts?: Record<string, unknown>) => void;
      umami?: { track: (event: string) => void };
    };
    w.dataLayer?.push({ event: "resume_download", file: "Naveen_Kumar_Resume.pdf" });
    w.gtag?.("event", "resume_download", { file_name: "Naveen_Kumar_Resume.pdf" });
    w.plausible?.("Resume Download");
    w.umami?.track("resume_download");
    window.dispatchEvent(new CustomEvent("resume_download"));
    const key = "naveen_resume_downloads";
    const n = Number(localStorage.getItem(key) ?? "0") + 1;
    localStorage.setItem(key, String(n));
  } catch {
    /* noop */
  }
}

export const Route = createFileRoute("/")({
  component: PortfolioPage,
});

/* ============================================================
   HELPERS
   ============================================================ */
function useMounted() {
  const [m, setM] = useState(false);
  useEffect(() => setM(true), []);
  return m;
}

function Reveal({
  children,
  delay = 0,
  y = 30,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y, filter: "blur(8px)" }}
      animate={inView ? { opacity: 1, y: 0, filter: "blur(0px)" } : {}}
      transition={{ duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Counter({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [val, setVal] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const duration = 1600;
    const start = performance.now();
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(to * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);
  return (
    <span ref={ref}>
      {val}
      {suffix}
    </span>
  );
}

/* ============================================================
   LOADER
   ============================================================ */
function CinematicLoader({ onDone }: { onDone: () => void }) {
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const start = performance.now();
    const total = 2400;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / total);
      setPct(Math.round(p * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(onDone, 300);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onDone]);
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-background"
      exit={{ opacity: 0, scale: 1.05, filter: "blur(20px)" }}
      transition={{ duration: 0.8, ease: [0.7, 0, 0.3, 1] }}
    >
      <div className="absolute inset-0 bg-mesh opacity-40" />
      <motion.div
        className="relative flex flex-col items-center gap-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        <svg width="220" height="60" viewBox="0 0 220 60" className="text-secondary">
          <motion.path
            d="M 5 30 L 40 30 L 55 12 L 75 48 L 95 20 L 115 40 L 135 25 L 155 35 L 215 30"
            stroke="currentColor"
            strokeWidth="1.5"
            fill="none"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0.4 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.8, ease: "easeInOut" }}
            style={{ filter: "drop-shadow(0 0 6px oklch(0.82 0.13 155))" }}
          />
        </svg>
        <div className="text-center">
          <div className="font-display text-3xl font-bold tracking-tight">
            NAVEEN <span className="text-gradient">KUMAR</span>
          </div>
          <div className="mt-1 font-mono text-[10px] uppercase tracking-[0.35em] text-muted-foreground">
            Loading cinematic experience
          </div>
        </div>
        <div className="w-64">
          <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/10">
            <motion.div
              className="h-full bg-gradient-primary"
              style={{ width: `${pct}%` }}
              transition={{ ease: "linear" }}
            />
          </div>
          <div className="mt-2 flex justify-between font-mono text-[10px] text-muted-foreground">
            <span>00:00</span>
            <span>{pct}%</span>
            <span>00:03</span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ============================================================
   CUSTOM CURSOR
   ============================================================ */
function CustomCursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 500, damping: 40 });
  const sy = useSpring(y, { stiffness: 500, damping: 40 });
  const [hover, setHover] = useState<"default" | "link" | "button">("default");

  useEffect(() => {
    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const target = e.target as HTMLElement;
      if (target.closest("button, [data-cursor='button']")) setHover("button");
      else if (target.closest("a, [data-cursor='link']")) setHover("link");
      else setHover("default");
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);

  const isCoarse =
    typeof window !== "undefined" &&
    window.matchMedia?.("(pointer: coarse)").matches;
  if (isCoarse) return null;

  return (
    <>
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[90] -translate-x-1/2 -translate-y-1/2 mix-blend-difference"
        style={{ x: sx, y: sy }}
      >
        <motion.div
          animate={{
            width: hover === "default" ? 12 : hover === "button" ? 56 : 40,
            height: hover === "default" ? 12 : hover === "button" ? 56 : 40,
          }}
          transition={{ type: "spring", stiffness: 400, damping: 28 }}
          className="flex items-center justify-center rounded-full border border-white bg-white/90"
        >
          {hover === "button" && <Play className="h-4 w-4 fill-black text-black" />}
          {hover === "link" && <ArrowUpRight className="h-4 w-4 text-black" />}
        </motion.div>
      </motion.div>
      <motion.div
        className="pointer-events-none fixed left-0 top-0 z-[89] h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          x: sx,
          y: sy,
          background:
            "radial-gradient(circle, oklch(0.82 0.13 155 / 0.35), transparent 70%)",
        }}
      />
    </>
  );
}

/* ============================================================
   BACKGROUND FX
   ============================================================ */
function BackgroundFX() {
  const particles = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        top: Math.random() * 100,
        size: Math.random() * 3 + 1,
        delay: Math.random() * 6,
        duration: 12 + Math.random() * 20,
      })),
    [],
  );
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 bg-mesh opacity-70" />
      {/* Grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(oklch(0.82 0.13 155) 1px, transparent 1px), linear-gradient(90deg, oklch(0.82 0.13 155) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      {/* Floating particles */}
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-secondary"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: p.size,
            height: p.size,
            boxShadow: "0 0 8px oklch(0.82 0.13 155)",
          }}
          animate={{ y: [-20, -100, -20], opacity: [0.2, 0.9, 0.2] }}
          transition={{ duration: p.duration, delay: p.delay, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
      {/* Noise / grain */}
      <div className="noise-overlay absolute inset-0 opacity-[0.15] mix-blend-overlay" />
      {/* Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,black_100%)] opacity-70" />
    </div>
  );
}

/* ============================================================
   SCROLL PROGRESS
   ============================================================ */
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scale = useSpring(scrollYProgress, { stiffness: 200, damping: 30 });
  return (
    <motion.div
      className="fixed left-0 top-0 z-[70] h-[2px] w-full origin-left bg-gradient-primary"
      style={{ scaleX: scale }}
    />
  );
}

/* ============================================================
   NAVBAR
   ============================================================ */
const NAV = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "portfolio", label: "Portfolio" },
  { id: "process", label: "Process" },
  { id: "reviews", label: "Reviews" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Contact" },
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      // active section
      let cur = "home";
      for (const s of NAV) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= 140) cur = s.id;
      }
      setActive(cur);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.2, duration: 0.6 }}
      className={`fixed left-1/2 top-4 z-[60] w-[calc(100%-1.5rem)] max-w-6xl -translate-x-1/2 rounded-2xl transition-all duration-500 ${
        scrolled ? "glass-strong shadow-elegant" : "bg-transparent"
      }`}
    >
      <div className="flex items-center justify-between px-4 py-3 md:px-6">
        <a href="#home" className="flex items-center gap-2 font-display font-bold">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-primary text-primary-foreground shadow-glow">
            <Film className="h-4 w-4" />
          </span>
          <span className="text-sm tracking-tight">
            NAVEEN<span className="text-secondary">.</span>
          </span>
        </a>
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV.map((s) => (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                className="group relative rounded-lg px-3 py-2 text-xs font-medium uppercase tracking-wider text-muted-foreground transition-colors hover:text-foreground"
              >
                <span className={active === s.id ? "text-secondary" : ""}>{s.label}</span>
                {active === s.id && (
                  <motion.span
                    layoutId="nav-indicator"
                    className="absolute inset-0 -z-10 rounded-lg bg-secondary/10"
                    style={{ boxShadow: "0 0 20px oklch(0.82 0.13 155 / 0.5)" }}
                  />
                )}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="hidden items-center gap-1.5 rounded-lg bg-secondary px-4 py-2 text-xs font-semibold uppercase tracking-wider text-secondary-foreground transition-transform hover:scale-105 md:flex"
        >
          Hire me <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
        <button
          className="grid h-9 w-9 place-items-center rounded-lg glass lg:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          <div className="flex flex-col gap-1">
            <span className="h-0.5 w-4 bg-foreground" />
            <span className="h-0.5 w-4 bg-foreground" />
          </div>
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden lg:hidden"
          >
            <ul className="flex flex-col gap-1 border-t border-white/10 p-3">
              {NAV.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-4 py-3 text-sm uppercase tracking-wider text-muted-foreground hover:bg-white/5 hover:text-secondary"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

/* ============================================================
   HERO
   ============================================================ */
function Hero() {
  const [device, setDevice] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setDevice((d) => (d + 1) % 3), 3400);
    return () => clearInterval(id);
  }, []);
  const wrap = useRef<HTMLDivElement>(null);
  const rotX = useMotionValue(0);
  const rotY = useMotionValue(0);
  const srx = useSpring(rotX, { stiffness: 120, damping: 20 });
  const sry = useSpring(rotY, { stiffness: 120, damping: 20 });
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      rotY.set(px * 8);
      rotX.set(-py * 6);
    };
    el.addEventListener("mousemove", onMove);
    return () => el.removeEventListener("mousemove", onMove);
  }, [rotX, rotY]);

  return (
    <section
      id="home"
      ref={wrap}
      className="relative flex min-h-screen items-center overflow-hidden pt-28"
    >
      <img
        src={heroBg}
        alt=""
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-40 mix-blend-screen"
      />
      <div className="absolute inset-x-0 top-1/2 h-px bg-gradient-to-r from-transparent via-secondary/30 to-transparent" />
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 md:px-8 lg:grid-cols-12">
        {/* LEFT */}
        <motion.div
          style={{ rotateX: srx, rotateY: sry, transformPerspective: 1200 }}
          className="lg:col-span-7"
        >
          <Reveal delay={0.1}>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full glass px-3 py-1.5">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-secondary opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-secondary" />
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                Available for freelance projects
              </span>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <h1 className="font-display text-[clamp(2.75rem,8vw,6.5rem)] font-bold leading-[0.95] tracking-tight">
              NAVEEN
              <br />
              <span className="text-gradient">KUMAR</span>
            </h1>
          </Reveal>
          <Reveal delay={0.35}>
            <div className="mt-4 flex flex-wrap items-center gap-3 font-mono text-xs uppercase tracking-[0.25em] text-muted-foreground">
              <span className="rounded-md border border-secondary/30 bg-secondary/10 px-2 py-1 text-secondary">
                Video Editor
              </span>
              <span>×</span>
              <span className="rounded-md border border-secondary/30 bg-secondary/10 px-2 py-1 text-secondary">
                Graphics Designer
              </span>
            </div>
          </Reveal>
          <Reveal delay={0.5}>
            <p className="mt-6 max-w-xl text-lg text-foreground/80 md:text-xl">
              Creative mind turning ideas into impactful visuals.{" "}
              <span className="text-secondary">Fast, reliable & obsessed with quality.</span>
            </p>
          </Reveal>
          <Reveal delay={0.6}>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Creative and detail-oriented Video Editor, Graphic Designer, and Social Media
              Marketer with 3+ years of experience crafting engaging visual content. Proficient
              in video editing and marketing strategy to elevate brand identity and grow
              audiences.
            </p>
          </Reveal>
          <Reveal delay={0.75}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#portfolio"
                className="group relative flex items-center gap-2 overflow-hidden rounded-xl bg-secondary px-5 py-3 text-sm font-semibold text-secondary-foreground shadow-glow transition-transform hover:scale-[1.03]"
              >
                <Play className="h-4 w-4 fill-secondary-foreground" />
                View Portfolio
                <span className="absolute inset-0 -translate-x-full bg-white/20 transition-transform duration-700 group-hover:translate-x-full" />
              </a>
              <a
                href="#contact"
                className="flex items-center gap-2 rounded-xl border border-white/15 glass px-5 py-3 text-sm font-semibold transition-colors hover:border-secondary/50"
              >
                Hire Me <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={naveenResumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={trackResumeDownload}
                className="flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-muted-foreground transition-colors hover:text-secondary"
              >
                <Download className="h-4 w-4" /> Download Resume
              </a>
            </div>
          </Reveal>
          <Reveal delay={0.9}>
            <div className="mt-12 grid max-w-lg grid-cols-3 gap-6">
              {[
                { n: 350, s: "+", l: "Videos Delivered" },
                { n: 70, s: "+", l: "Happy Clients" },
                { n: 3, s: "+", l: "Years Experience" },
              ].map((s) => (
                <div key={s.l} className="border-l-2 border-secondary/40 pl-4">
                  <div className="font-display text-3xl font-bold text-secondary md:text-4xl">
                    <Counter to={s.n} suffix={s.s} />
                  </div>
                  <div className="mt-1 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                    {s.l}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </motion.div>

        {/* RIGHT: floating devices */}
        <motion.div
          style={{ rotateX: srx, rotateY: sry, transformPerspective: 1200 }}
          className="relative hidden h-[520px] lg:col-span-5 lg:block"
        >
          <FloatingDevices device={device} />
        </motion.div>
      </div>

      {/* scroll indicator */}
      <div className="absolute inset-x-0 bottom-6 flex flex-col items-center gap-2 text-muted-foreground">
        <span className="font-mono text-[10px] uppercase tracking-[0.4em]">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity }}
        >
          <Mouse className="h-5 w-5" />
        </motion.div>
      </div>
    </section>
  );
}

function FloatingDevices({ device }: { device: number }) {
  return (
    <div className="relative h-full w-full">
      {/* Glow */}
      <div
        className="absolute inset-10 rounded-[40%] bg-secondary/30 blur-3xl"
        style={{ animation: "glow-pulse 4s ease-in-out infinite" }}
      />
      {/* Macbook */}
      <motion.div
        className="absolute left-2 top-8 w-[85%]"
        animate={{ y: [0, -12, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="glass-strong overflow-hidden rounded-t-xl border-b-0 shadow-elegant">
          <div className="flex items-center gap-1.5 border-b border-white/10 bg-black/40 px-3 py-2">
            <span className="h-2 w-2 rounded-full bg-red-500/70" />
            <span className="h-2 w-2 rounded-full bg-yellow-500/70" />
            <span className="h-2 w-2 rounded-full bg-green-500/70" />
            <span className="ml-3 font-mono text-[9px] uppercase tracking-widest text-muted-foreground">
              davinci resolve • project.drp
            </span>
          </div>
          <div className="relative aspect-video overflow-hidden bg-black">
            <AnimatePresence mode="wait">
              <motion.img
                key={device}
                src={[workWedding, workCorp, workBrand][device]}
                alt=""
                initial={{ opacity: 0, scale: 1.1 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.6 }}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute bottom-2 left-2 right-2 flex items-center gap-1.5">
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className="h-1 flex-1 overflow-hidden rounded-full bg-white/10"
                >
                  <div
                    className="h-full bg-secondary"
                    style={{ width: `${(i + 1) * 14}%` }}
                  />
                </div>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-3 gap-1 border-t border-white/10 bg-black/60 p-2">
            {[...Array(15)].map((_, i) => (
              <div
                key={i}
                className="h-1 rounded-sm"
                style={{
                  background:
                    i % 3 === 0
                      ? "oklch(0.82 0.13 155)"
                      : i % 3 === 1
                      ? "oklch(0.36 0.09 155)"
                      : "oklch(1 0 0 / 0.15)",
                }}
              />
            ))}
          </div>
        </div>
        <div className="mx-auto h-1.5 w-[102%] -translate-x-[1%] rounded-b-2xl bg-gradient-to-b from-white/20 to-white/5" />
      </motion.div>

      {/* Phone */}
      <motion.div
        className="absolute -right-2 top-16 w-[36%]"
        animate={{ y: [0, 14, 0], rotate: [4, 6, 4] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="glass-strong overflow-hidden rounded-[24px] border-white/20 shadow-elegant">
          <div className="relative aspect-[9/19] overflow-hidden bg-black">
            <img src={workReel} alt="" className="h-full w-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60" />
            <div className="absolute right-2 top-1/2 flex -translate-y-1/2 flex-col items-center gap-3 text-white">
              <div className="grid h-8 w-8 place-items-center rounded-full bg-white/10 backdrop-blur">
                <Star className="h-3 w-3 fill-white" />
              </div>
              <div className="grid h-8 w-8 place-items-center rounded-full bg-white/10 backdrop-blur">
                <MessageCircle className="h-3 w-3" />
              </div>
            </div>
            <div className="absolute bottom-2 left-2 right-14 text-[9px] text-white">
              <div className="font-semibold">@naveenedits</div>
              <div className="opacity-80">Cinematic Reel • 15s</div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Poster/tablet */}
      <motion.div
        className="absolute bottom-2 left-6 w-[46%]"
        animate={{ y: [0, -8, 0], rotate: [-4, -6, -4] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="glass-strong overflow-hidden rounded-2xl shadow-elegant">
          <div className="relative aspect-[4/5] overflow-hidden bg-black">
            <img src={workPoster} alt="" className="h-full w-full object-cover" />
            <div className="absolute inset-0 ring-1 ring-inset ring-white/10" />
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/* ============================================================
   MARQUEE
   ============================================================ */
function Marquee({ items }: { items: string[] }) {
  const doubled = [...items, ...items];
  return (
    <div className="relative overflow-hidden border-y border-white/10 bg-black/40 py-6">
      <div className="flex animate-marquee gap-14 whitespace-nowrap">
        {doubled.map((t, i) => (
          <div
            key={i}
            className="flex items-center gap-14 font-display text-2xl font-bold uppercase tracking-tight text-muted-foreground md:text-3xl"
          >
            <span className={i % 3 === 1 ? "text-gradient" : ""}>{t}</span>
            <Sparkles className="h-4 w-4 text-secondary" />
          </div>
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   ABOUT
   ============================================================ */
function About() {
  return (
    <section id="about" className="relative py-28">
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-16 px-4 md:px-8 lg:grid-cols-2">
        <Reveal>
          <div className="relative mx-auto max-w-md">
            <div className="absolute -inset-4 rounded-3xl bg-gradient-primary opacity-30 blur-2xl" />
            <motion.div
              whileHover={{ rotateX: 4, rotateY: -6, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              style={{ transformPerspective: 900 }}
              className="glass-strong relative overflow-hidden rounded-3xl border-white/20 p-3 shadow-elegant"
            >
              <div className="relative overflow-hidden rounded-2xl">
                <img
                  src={naveenPortrait}
                  alt="Naveen Kumar"
                  loading="lazy"
                  className="h-[520px] w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <div>
                    <div className="font-mono text-[10px] uppercase tracking-widest text-secondary">
                      Editor / Designer
                    </div>
                    <div className="font-display text-lg font-bold">S. Naveen Kumar</div>
                  </div>
                  <div className="rounded-lg glass px-2.5 py-1 font-mono text-[10px] text-secondary">
                    REC ●
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <SectionLabel n="01" title="About" />
            <h2 className="mt-4 font-display text-4xl font-bold leading-tight md:text-5xl">
              Cinematic storytelling meets <span className="text-gradient">obsessive craft.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-5 text-base leading-relaxed text-muted-foreground">
              I'm Naveen — a Video Editor, Graphic Designer, and Social Media Marketer based in
              Thanjavur, Tamil Nadu. For 3+ years I've helped creators, brands and couples turn raw
              footage into stories that hold attention, drive engagement, and feel unmistakably
              premium.
            </p>
          </Reveal>
          <Reveal delay={0.25}>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              From wedding films and corporate promos to short-form reels and brand identity
              systems — every project ships polished, on time, and true to the brand voice.
            </p>
          </Reveal>


        </div>
      </div>
    </section>
  );
}

/* ============================================================
   SECTION HELPERS
   ============================================================ */
function SectionLabel({ n, title }: { n: string; title: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-secondary">
        {n} —
      </span>
      <span className="font-mono text-[10px] uppercase tracking-[0.4em] text-muted-foreground">
        {title}
      </span>
      <span className="h-px flex-1 bg-gradient-to-r from-secondary/40 to-transparent" />
    </div>
  );
}

function SectionHeading({
  n,
  label,
  title,
  sub,
}: {
  n: string;
  label: string;
  title: React.ReactNode;
  sub?: string;
}) {
  return (
    <div className="mx-auto max-w-3xl">
      <Reveal>
        <SectionLabel n={n} title={label} />
      </Reveal>
      <Reveal delay={0.1}>
        <h2 className="mt-4 font-display text-4xl font-bold leading-tight md:text-5xl">
          {title}
        </h2>
      </Reveal>
      {sub && (
        <Reveal delay={0.2}>
          <p className="mt-4 text-base text-muted-foreground">{sub}</p>
        </Reveal>
      )}
    </div>
  );
}

/* ============================================================
   SERVICES (Bento)
   ============================================================ */
const SERVICES = [
  {
    icon: Film,
    title: "Video Editing",
    desc: "Corporate, wedding, promos, teasers, highlights, brand & podcast edits.",
    tags: ["Premiere Pro", "DaVinci Resolve"],
    span: "md:col-span-2 md:row-span-2",
  },
  {
    icon: Youtube,
    title: "YouTube & Long-form",
    desc: "Retention-optimised cuts, chapters, sound design, thumbnails.",
    tags: ["Long-form", "Podcast"],
    span: "",
  },
  {
    icon: Instagram,
    title: "Reels & Shorts",
    desc: "Scroll-stopping short-form, captions, motion titles & trends.",
    tags: ["Reels", "Shorts", "TikTok"],
    span: "",
  },
  {
    icon: Palette,
    title: "Color Grading",
    desc: "Cinematic looks, custom LUTs, skin-tone perfect grading.",
    tags: ["DaVinci Resolve"],
    span: "",
  },
  {
    icon: Wand2,
    title: "Motion Graphics",
    desc: "Kinetic type, logo stings, transitions, VFX & compositing.",
    tags: ["After Effects"],
    span: "",
  },
  {
    icon: Camera,
    title: "Graphic Design",
    desc: "Posts, carousels, flyers, posters, invitations, thumbnails.",
    tags: ["Photoshop", "Canva"],
    span: "md:col-span-2",
  },
  {
    icon: Sparkles,
    title: "Brand & Freelance",
    desc: "Brand identity, resume design, LinkedIn optimisation, content strategy.",
    tags: ["Brand", "Content"],
    span: "",
  },
];

function Services() {
  return (
    <section id="services" className="relative py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <SectionHeading
          n="02"
          label="Services"
          title={
            <>
              Everything you need to <span className="text-gradient">ship premium content.</span>
            </>
          }
          sub="One creative partner across video, motion and design — so your brand looks consistent from a 15-second reel to a full corporate film."
        />
        <div className="mt-14 grid grid-cols-1 gap-4 md:grid-cols-3 md:auto-rows-[220px]">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.05}>
              <ServiceCard {...s} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({
  icon: Icon,
  title,
  desc,
  tags,
  span,
}: (typeof SERVICES)[number]) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl glass p-6 transition-all hover:border-secondary/40 hover:shadow-glow ${span}`}
    >
      <div
        className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-secondary/20 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
      />
      <div>
        <div className="mb-5 grid h-11 w-11 place-items-center rounded-xl bg-gradient-primary shadow-glow">
          <Icon className="h-5 w-5 text-primary-foreground" />
        </div>
        <h3 className="font-display text-xl font-semibold">{title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{desc}</p>
      </div>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {tags.map((t) => (
          <span
            key={t}
            className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground"
          >
            {t}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

/* ============================================================
   SOFTWARE
   ============================================================ */
const SI_BASE = "https://cdn.jsdelivr.net/npm/simple-icons@11/icons";
const SOFTWARE = [
  { name: "DaVinci Resolve", slug: "davinciresolve", color: "#FFFFFF" },
  { name: "Adobe Premiere Pro", slug: "adobepremierepro", color: "#EA77FF" },
  { name: "Adobe After Effects", slug: "adobeaftereffects", color: "#9999FF" },
  { name: "Adobe Photoshop", slug: "adobephotoshop", color: "#31A8FF" },
  { name: "Adobe Lightroom", slug: "adobelightroom", color: "#31A8FF" },
  { name: "Canva", slug: "canva", color: "#00C4CC" },
];

function Software() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <SectionHeading
          n="03"
          label="Software"
          title={
            <>
              The tools inside my <span className="text-gradient">editing studio.</span>
            </>
          }
        />
        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {SOFTWARE.map((s, i) => (
            <Reveal key={s.name} delay={i * 0.05}>
              <motion.div
                whileHover={{ y: -8, rotate: 2 }}
                animate={{ y: [0, -6, 0] }}
                transition={{
                  y: { duration: 4 + (i % 3), repeat: Infinity, ease: "easeInOut", delay: i * 0.2 },
                  rotate: { type: "spring", stiffness: 200, damping: 15 },
                }}
                className="group relative flex aspect-square flex-col items-center justify-center gap-4 rounded-2xl glass p-5 text-center transition-all hover:border-secondary/40 hover:shadow-glow"
              >
                <div
                  className="pointer-events-none absolute -inset-1 rounded-2xl opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-70"
                  style={{ background: `radial-gradient(circle, ${s.color}, transparent 70%)` }}
                />
                <div
                  className="relative grid h-14 w-14 place-items-center rounded-xl bg-white/5 ring-1 ring-white/10 transition-transform duration-500 group-hover:scale-110"
                  style={{ boxShadow: `0 0 24px ${s.color}44` }}
                >
                  <div
                    aria-label={`${s.name} logo`}
                    className="h-8 w-8"
                    style={{
                      backgroundColor: s.color,
                      WebkitMaskImage: `url(${SI_BASE}/${s.slug}.svg)`,
                      maskImage: `url(${SI_BASE}/${s.slug}.svg)`,
                      WebkitMaskRepeat: "no-repeat",
                      maskRepeat: "no-repeat",
                      WebkitMaskPosition: "center",
                      maskPosition: "center",
                      WebkitMaskSize: "contain",
                      maskSize: "contain",
                    }}
                  />
                </div>
                <span className="relative font-mono text-[10px] uppercase tracking-widest text-muted-foreground group-hover:text-secondary">
                  {s.name}
                </span>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   PORTFOLIO
   ============================================================ */
const PROJECTS = [
  { img: workWedding, title: "Aurora Wedding Film", cat: "Wedding", client: "Private client", year: "2024", software: "Premiere Pro · Resolve", h: "row-span-2" },
  { img: workBrand, title: "Emerald Spirits Promo", cat: "Brand", client: "Emerald Co.", year: "2024", software: "After Effects · Resolve", h: "" },
  { img: workReel, title: "Neon Nights Reel", cat: "Reels", client: "Personal", year: "2025", software: "CapCut · AE", h: "row-span-2" },
  { img: workCorp, title: "Vantage Corporate", cat: "Promos", client: "Vantage Group", year: "2024", software: "Premiere Pro", h: "" },
  { img: workPoster, title: "Naversary Poster Set", cat: "Graphics", client: "Studio Pool", year: "2024", software: "Photoshop", h: "" },
  { img: workThumb, title: "YouTube Cover Series", cat: "Graphics", client: "Creator brand", year: "2025", software: "Photoshop", h: "" },
];
const FILTERS = ["All", "Wedding", "Brand", "Reels", "Promos", "Graphics"];

function Portfolio() {
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState<(typeof PROJECTS)[number] | null>(null);
  const list = filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.cat === filter);
  return (
    <section id="portfolio" className="relative py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <SectionHeading
          n="04"
          label="Selected Work"
          title={
            <>
              A reel of recent <span className="text-gradient">projects & edits.</span>
            </>
          }
        />
        <Reveal delay={0.2}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
            {FILTERS.map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`rounded-full border px-4 py-1.5 text-xs font-medium uppercase tracking-wider transition-all ${
                  filter === f
                    ? "border-secondary bg-secondary text-secondary-foreground shadow-glow"
                    : "border-white/10 bg-white/5 text-muted-foreground hover:border-secondary/40 hover:text-foreground"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </Reveal>
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 md:auto-rows-[240px]">
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.button
                layout
                key={p.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: i * 0.05, duration: 0.5 }}
                onClick={() => setOpen(p)}
                className={`group relative overflow-hidden rounded-2xl text-left glass ${p.h}`}
              >
                <img
                  src={p.img}
                  alt={p.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-90" />
                <div className="absolute inset-0 opacity-0 ring-1 ring-inset ring-secondary/50 transition-opacity group-hover:opacity-100" />
                <div className="absolute left-4 top-4">
                  <span className="rounded-full glass px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-secondary">
                    {p.cat}
                  </span>
                </div>
                <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                  <div>
                    <div className="font-display text-lg font-semibold">{p.title}</div>
                    <div className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                      {p.client} · {p.year}
                    </div>
                  </div>
                  <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-secondary text-secondary-foreground opacity-0 transition-all group-hover:opacity-100">
                    <Play className="h-3.5 w-3.5 fill-current" />
                  </div>
                </div>
              </motion.button>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[95] grid place-items-center bg-black/80 p-4 backdrop-blur-md"
            onClick={() => setOpen(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 30 }}
              className="relative w-full max-w-4xl overflow-hidden rounded-2xl glass-strong shadow-elegant"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setOpen(null)}
                className="absolute right-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full glass text-lg"
                aria-label="Close"
              >
                ×
              </button>
              <div className="relative aspect-video overflow-hidden bg-black">
                <img src={open.img} alt={open.title} className="h-full w-full object-cover" />
                <div className="absolute inset-0 grid place-items-center bg-black/40">
                  <div className="grid h-16 w-16 place-items-center rounded-full bg-secondary shadow-glow">
                    <Play className="h-6 w-6 fill-secondary-foreground text-secondary-foreground" />
                  </div>
                </div>
              </div>
              <div className="p-6">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  <span className="text-secondary">{open.cat}</span> · {open.client} · {open.year}
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold">{open.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Software used: <span className="text-foreground">{open.software}</span>
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

/* ============================================================
   SHOWREEL
   ============================================================ */
function Showreel() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <SectionHeading n="05" label="Showreel" title={<>The <span className="text-gradient">2025 reel.</span></>} />
        <Reveal delay={0.2}>
          <div className="relative mt-12">
            <div className="absolute -inset-6 rounded-3xl bg-gradient-primary opacity-30 blur-3xl" />
            <div className="relative overflow-hidden rounded-3xl glass-strong p-2 shadow-elegant">
              <div className="relative aspect-video overflow-hidden rounded-2xl bg-black">
                <img src={workWedding} alt="Showreel" className="h-full w-full object-cover opacity-70" />
                <motion.div
                  className="absolute inset-0"
                  style={{
                    background:
                      "conic-gradient(from 0deg, oklch(0.82 0.13 155 / 0.15), transparent 30%, oklch(0.36 0.09 155 / 0.15), transparent 70%)",
                  }}
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                />
                <button className="group absolute inset-0 grid place-items-center">
                  <motion.div
                    whileHover={{ scale: 1.15 }}
                    className="grid h-24 w-24 place-items-center rounded-full bg-secondary shadow-glow-lg"
                  >
                    <Play className="h-8 w-8 fill-secondary-foreground text-secondary-foreground" />
                  </motion.div>
                </button>
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <div className="font-mono text-xs uppercase tracking-widest text-white">
                    Reel 2025 · 01:42
                  </div>
                  <div className="font-mono text-xs uppercase tracking-widest text-secondary">
                    4K · Dolby
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ============================================================
   BEFORE / AFTER
   ============================================================ */
function BeforeAfter() {
  const [pos, setPos] = useState(50);
  const wrap = useRef<HTMLDivElement>(null);
  const dragging = useRef(false);

  useEffect(() => {
    const onMove = (e: MouseEvent | TouchEvent) => {
      if (!dragging.current || !wrap.current) return;
      const r = wrap.current.getBoundingClientRect();
      const cx = "touches" in e ? e.touches[0].clientX : e.clientX;
      const p = Math.max(0, Math.min(100, ((cx - r.left) / r.width) * 100));
      setPos(p);
    };
    const up = () => (dragging.current = false);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", up);
    window.addEventListener("touchmove", onMove);
    window.addEventListener("touchend", up);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", up);
      window.removeEventListener("touchmove", onMove);
      window.removeEventListener("touchend", up);
    };
  }, []);

  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <SectionHeading
          n="06"
          label="Color Grade"
          title={<>Before <span className="text-gradient">/ After.</span></>}
          sub="Drag the handle to see the raw shot become cinematic."
        />
        <Reveal delay={0.2}>
          <div
            ref={wrap}
            className="relative mt-12 aspect-[16/9] w-full overflow-hidden rounded-2xl glass-strong select-none"
          >
            {/* Original (grayscale) */}
            <img
              src={workCorp}
              alt="Before"
              className="absolute inset-0 h-full w-full object-cover"
              style={{ filter: "grayscale(1) brightness(0.75) contrast(0.9)" }}
            />
            {/* Edited */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 0 0 ${pos}%)` }}
            >
              <img src={workCorp} alt="After" className="h-full w-full object-cover" />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, oklch(0.82 0.13 155 / 0.15), transparent 50%, oklch(0.36 0.09 155 / 0.25))",
                }}
              />
            </div>
            <div className="pointer-events-none absolute left-4 top-4 rounded-md glass px-2 py-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              Original
            </div>
            <div className="pointer-events-none absolute right-4 top-4 rounded-md bg-secondary px-2 py-1 font-mono text-[10px] uppercase tracking-widest text-secondary-foreground">
              Graded
            </div>
            <div
              className="absolute inset-y-0 flex items-center"
              style={{ left: `${pos}%`, transform: "translateX(-50%)" }}
            >
              <div className="h-full w-0.5 bg-secondary shadow-glow" />
              <button
                onMouseDown={() => (dragging.current = true)}
                onTouchStart={() => (dragging.current = true)}
                className="absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-secondary text-secondary-foreground shadow-glow-lg"
                aria-label="Drag to compare"
              >
                <Sliders className="h-4 w-4" />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ============================================================
   WORKFLOW / PROCESS
   ============================================================ */
const STEPS = [
  { icon: Upload, t: "Drop Your Footage", d: "Google Drive · Dropbox · WeTransfer" },
  { icon: Wand2, t: "Editing Magic", d: "Resolve · Premiere · After Effects" },
  { icon: Palette, t: "Color & Motion", d: "Custom LUTs · Fusion templates" },
  { icon: MessagesSquare, t: "Feedback", d: "Timestamped review notes" },
  { icon: RefreshCw, t: "Revision", d: "Fast, unlimited within scope" },
  { icon: PackageCheck, t: "Delivery", d: "4K masters + social cuts" },
];

function Workflow() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const width = useTransform(scrollYProgress, [0.1, 0.9], ["0%", "100%"]);
  return (
    <section id="process" className="relative py-28" ref={ref}>
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <SectionHeading
          n="07"
          label="Process"
          title={<>How every project <span className="text-gradient">gets shipped.</span></>}
          sub="A calm, transparent editing timeline — from raw upload to final master."
        />
        <div className="relative mt-16">
          <div className="absolute inset-x-0 top-8 h-px bg-white/10" />
          <motion.div
            className="absolute left-0 top-8 h-px bg-gradient-to-r from-secondary to-transparent"
            style={{ width }}
          />
          <div className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-6">
            {STEPS.map((s, i) => (
              <Reveal key={s.t} delay={i * 0.08}>
                <div className="relative flex flex-col items-center pt-14 text-center">
                  <span className="absolute top-4 h-8 w-8 -translate-y-1/2 rounded-full border border-secondary bg-background">
                    <span className="grid h-full w-full place-items-center rounded-full bg-secondary text-secondary-foreground shadow-glow">
                      <s.icon className="h-3.5 w-3.5" />
                    </span>
                  </span>
                  <div className="font-mono text-[10px] uppercase tracking-widest text-secondary">
                    Step {String(i + 1).padStart(2, "0")}
                  </div>
                  <div className="mt-1 font-display text-sm font-semibold">{s.t}</div>
                  <div className="mt-1 text-xs text-muted-foreground">{s.d}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   WHY CHOOSE ME
   ============================================================ */
function WhyMe() {
  const problems = [
    "Editing takes forever",
    "Miss deadlines",
    "Videos look average",
    "Captions eat your time",
    "Zero brand consistency",
    "No motion graphics polish",
  ];
  const solutions = [
    "Done-for-you editing workflow",
    "Fast, reliable delivery",
    "Premium cinematic cuts",
    "Auto-captions & motion titles",
    "Consistent brand-safe visuals",
    "Custom color grade & LUTs",
  ];
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <SectionHeading
          n="08"
          label="Why Me"
          title={<>Stop the editing headache. <span className="text-gradient">Ship better content.</span></>}
        />
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          <Reveal>
            <div className="rounded-2xl glass p-6 md:p-8">
              <div className="mb-6 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-destructive/80">
                <XCircle className="h-4 w-4" /> Creator problems
              </div>
              <ul className="space-y-3">
                {problems.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-sm text-muted-foreground">
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-destructive/80" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="relative overflow-hidden rounded-2xl glass-strong p-6 shadow-glow md:p-8">
              <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-secondary/30 blur-3xl" />
              <div className="mb-6 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-secondary">
                <CheckCircle2 className="h-4 w-4" /> My solution
              </div>
              <ul className="space-y-3">
                {solutions.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-sm">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-secondary" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   REVIEWS
   ============================================================ */
const REVIEWS = [
  { n: "Devi Rani", r: "Wedding client", t: "The film brought my parents to tears. It captured every emotion beautifully." },
  { n: "Visithra", r: "Content creator", t: "Reels look scroll-stopping. Followers grew 3x in 2 months." },
  { n: "Dhiwakar", r: "Creator, YouTube", t: "Turnaround is unreal. My retention jumped after Naveen took over editing my long-form videos." },
  { n: "Varun", r: "Startup founder", t: "Handled our promo, reels and thumbnails end-to-end. Communication was flawless." },
  { n: "Rose Mary", r: "Brand manager", t: "The color grade alone made our brand feel 10x more premium. Exactly what we needed." },
  { n: "Vaishnavi", r: "Podcast host", t: "Cuts feel invisible, motion titles feel premium. Best editor I've worked with." },
  { n: "Gayathri", r: "Wedding client", t: "Every frame felt like a memory. Absolutely worth every rupee." },
  { n: "Aravind", r: "Creator, YouTube", t: "Motion graphics and pacing are next-level. My channel finally looks pro." },
  { n: "Vishalini", r: "Content creator", t: "The edits doubled my engagement. Naveen just gets short-form." },
  { n: "Priyanka", r: "Brand manager", t: "Delivered ahead of schedule and the quality was unmatched." },
  { n: "Arun Kumar", r: "Startup founder", t: "From storyboard to final master — a genuine creative partner." },
  { n: "Maheswari", r: "Wedding client", t: "The teaser went viral in our family group. Cinematic in every sense." },
  { n: "Pragatheeswaran", r: "Podcast host", t: "Sound design and cuts feel effortless. My audience noticed immediately." },
  { n: "Sagunthala", r: "Creator, Instagram", t: "Best reels editor I've collaborated with. Reliable, fast and premium." },
];

function Reviews() {
  const double = [...REVIEWS, ...REVIEWS];
  return (
    <section id="reviews" className="relative py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <SectionHeading
          n="09"
          label="Words"
          title={<>Kind words from <span className="text-gradient">happy clients.</span></>}
        />
      </div>
      <Reveal delay={0.2}>
        <div className="group relative mt-12 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
          <div className="flex w-max animate-marquee-slow gap-5 group-hover:[animation-play-state:paused]">
            {double.map((r, i) => (
              <div
                key={i}
                className="w-[340px] shrink-0 rounded-2xl glass p-6 transition-all hover:border-secondary/40 hover:shadow-glow"
              >
                <div className="flex gap-0.5 text-secondary">
                  {[...Array(5)].map((_, k) => (
                    <Star key={k} className="h-3.5 w-3.5 fill-secondary" />
                  ))}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-foreground/90">"{r.t}"</p>
                <div className="mt-4 flex items-center gap-3">
                  <div className="grid h-9 w-9 place-items-center rounded-full bg-gradient-primary font-display text-xs font-bold">
                    {r.n[0]}
                  </div>
                  <div>
                    <div className="text-sm font-semibold">{r.n}</div>
                    <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                      {r.r}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ============================================================
   FAQ
   ============================================================ */
const FAQS = [
  { q: "What types of videos do you edit?", a: "Wedding films, corporate promos, brand videos, YouTube long-form, podcasts, interviews, Instagram reels, shorts, teasers, highlights and documentaries." },
  { q: "How fast is delivery?", a: "Reels/shorts turn around in 24–48 hours. Long-form and brand videos typically ship in 3–7 days depending on scope. Rush delivery is available." },
  { q: "Do you also design graphics?", a: "Yes — thumbnails, posters, carousels, flyers, invitations and full brand identity systems in Photoshop and Canva." },
  { q: "Can you manage social media?", a: "Absolutely. I plan, edit and design content that fits your brand voice and posting rhythm." },
  { q: "What software do you use?", a: "DaVinci Resolve, Adobe Premiere Pro, After Effects, Photoshop, Lightroom, Canva and CapCut." },
  { q: "What if I need revisions?", a: "Every project includes rounds of revision within scope. Communication is timestamped and painless." },
];

function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="relative py-28">
      <div className="mx-auto max-w-4xl px-4 md:px-8">
        <SectionHeading n="10" label="FAQ" title={<>Frequently asked <span className="text-gradient">questions.</span></>} />
        <div className="mt-12 space-y-3">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={i * 0.05}>
                <div
                  className={`overflow-hidden rounded-2xl border transition-all ${
                    isOpen ? "border-secondary/50 glass-strong shadow-glow" : "border-white/10 glass"
                  }`}
                >
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left"
                  >
                    <span className="font-display text-base font-semibold md:text-lg">{f.q}</span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-secondary/10 text-secondary"
                    >
                      {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <div className="px-5 pb-5 text-sm leading-relaxed text-muted-foreground">
                          {f.a}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   CONTACT
   ============================================================ */
const CONTACT_ENDPOINT =
  "https://script.google.com/macros/s/AKfycbxZGcUjkvrPps2gxo9JvIGggBnByfSBCnNlt7wLGXUiYFQh2F8d9if468UJooMZta_g/exec";

function Contact() {
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", mobile: "", email: "", project: "" });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;

    const name = form.name.trim();
    const mobile = form.mobile.trim();
    const email = form.email.trim();
    const project = form.project.trim();

    if (!name || !mobile || !email || !project) {
      toast.error("Please fill in all fields before sending.");
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      toast.error("Please enter a valid email address.");
      return;
    }
    if (!/^[0-9+\-\s()]{7,}$/.test(mobile)) {
      toast.error("Please enter a valid mobile number.");
      return;
    }

    setSending(true);
    try {
      await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ name, mobile, email, project }),
      });
      setSending(false);
      setSent(true);
      setForm({ name: "", mobile: "", email: "", project: "" });
      toast.success(
        "Your message has been sent successfully. I'll get back to you within a few hours.",
        { duration: 6000 },
      );
      setTimeout(() => setSent(false), 3500);
    } catch {
      setSending(false);
      toast.error("Something went wrong. Please try again.");
    }
  };
  return (
    <section id="contact" className="relative py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <SectionHeading
          n="11"
          label="Contact"
          title={<>Let's make something <span className="text-gradient">unforgettable.</span></>}
          sub="Tell me about your project — I usually reply within a few hours."
        />

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-5">
          {/* Info card */}
          <Reveal className="lg:col-span-2">
            <div className="relative h-full overflow-hidden rounded-2xl glass-strong p-8 shadow-elegant">
              <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-secondary/30 blur-3xl" />
              <div className="relative">
                <div className="font-mono text-[10px] uppercase tracking-widest text-secondary">
                  Get in touch
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold">
                  Say hi — I read every message.
                </h3>
                <div className="mt-8 space-y-5 text-sm">
                  <a href="tel:+918098680321" className="flex items-start gap-3 hover:text-secondary">
                    <span className="grid h-9 w-9 place-items-center rounded-lg bg-secondary/10 text-secondary">
                      <Phone className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                        Phone
                      </div>
                      <div className="font-semibold">+91 80986 80321</div>
                    </div>
                  </a>
                  <a
                    href="mailto:editornaveentnj@gmail.com"
                    className="flex items-start gap-3 hover:text-secondary"
                  >
                    <span className="grid h-9 w-9 place-items-center rounded-lg bg-secondary/10 text-secondary">
                      <Mail className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                        Email
                      </div>
                      <div className="font-semibold">editornaveentnj@gmail.com</div>
                    </div>
                  </a>
                  <div className="flex items-start gap-3">
                    <span className="grid h-9 w-9 place-items-center rounded-lg bg-secondary/10 text-secondary">
                      <MapPin className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                        Location
                      </div>
                      <div className="font-semibold">Thanjavur, Tamil Nadu, India</div>
                    </div>
                  </div>
                </div>
                <div className="mt-8 border-t border-white/10 pt-6">
                  <div className="mb-3 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                    Follow
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {[
                      { icon: Linkedin, l: "LinkedIn", href: "https://www.linkedin.com/in/naveen-thanjavur/" },
                      { icon: Facebook, l: "Facebook", href: "https://www.facebook.com/naveenkumarthanjavur/" },
                      { icon: Instagram, l: "Instagram", href: "https://www.instagram.com/editor.naveen.tnj/" },
                      { icon: Youtube, l: "YouTube", href: "https://youtube.com/channel/@naveen_thanjavur" },
                      { icon: Github, l: "GitHub", href: "https://github.com/naveenthanjavur" },
                      { icon: MessageCircle, l: "Threads", href: "https://www.threads.com/@naveen_tn49" },
                      { icon: Twitter, l: "X", href: "https://x.com/naveentn49" },
                    ].map((s) => (
                      <a
                        key={s.l}
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={s.l}
                        className="grid h-10 w-10 place-items-center rounded-lg glass transition-all duration-300 hover:-translate-y-0.5 hover:border-secondary/50 hover:text-secondary hover:shadow-glow hover:scale-[1.08]"
                      >
                        <s.icon className="h-4 w-4" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.15} className="lg:col-span-3">
            <form
              onSubmit={submit}
              className="relative h-full overflow-hidden rounded-2xl glass p-8"
            >
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <Field
                  label="Your Name"
                  value={form.name}
                  onChange={(v) => setForm({ ...form, name: v })}
                  placeholder="Full name"
                />
                <Field
                  label="Mobile Number"
                  type="tel"
                  value={form.mobile}
                  onChange={(v) => setForm({ ...form, mobile: v })}
                  placeholder="+91 98765 43210"
                />
              </div>
              <div className="mt-5">
                <Field
                  label="Email Address"
                  type="email"
                  value={form.email}
                  onChange={(v) => setForm({ ...form, email: v })}
                  placeholder="hello@brand.com"
                />
              </div>
              <div className="mt-5">
                <label className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  Tell Me About Your Project
                </label>
                <textarea
                  required
                  value={form.project}
                  onChange={(e) => setForm({ ...form, project: e.target.value })}
                  rows={6}
                  placeholder="Video type, timeline, references…"
                  className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-background/40 px-4 py-3 text-sm outline-none placeholder:text-muted-foreground/60 focus:border-secondary focus:shadow-glow"
                />
              </div>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <p className="max-w-md text-xs text-muted-foreground">
                  By sending this form, you agree to be contacted via your mobile number and email address regarding your project inquiry.
                </p>
                <motion.button
                  type="submit"
                  disabled={sending || sent}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="group relative flex items-center gap-2 overflow-hidden rounded-xl bg-secondary px-6 py-3 text-sm font-semibold text-secondary-foreground shadow-glow disabled:opacity-70"
                >
                  <AnimatePresence mode="wait">
                    {sent ? (
                      <motion.span
                        key="sent"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="flex items-center gap-2"
                      >
                        <CheckCircle2 className="h-4 w-4" /> Message sent!
                      </motion.span>
                    ) : sending ? (
                      <motion.span
                        key="sending"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-2"
                      >
                        <Clock className="h-4 w-4 animate-spin" /> Sending…
                      </motion.span>
                    ) : (
                      <motion.span
                        key="send"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex items-center gap-2"
                      >
                        Send message
                        <motion.span
                          animate={{ x: [0, 4, 0] }}
                          transition={{ duration: 1.4, repeat: Infinity }}
                        >
                          <Send className="h-4 w-4" />
                        </motion.span>
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <div>
      <label className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
        {label}
      </label>
      <input
        required
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="mt-2 w-full rounded-xl border border-white/10 bg-background/40 px-4 py-3 text-sm outline-none placeholder:text-muted-foreground/60 focus:border-secondary focus:shadow-glow"
      />
    </div>
  );
}

/* ============================================================
   FOOTER
   ============================================================ */
function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-white/10 pt-16">
      <svg
        className="absolute inset-x-0 top-0 h-24 w-full text-secondary/20"
        viewBox="0 0 1200 100"
        preserveAspectRatio="none"
      >
        <motion.path
          d="M 0 50 Q 150 10 300 50 T 600 50 T 900 50 T 1200 50 V 100 H 0 Z"
          fill="currentColor"
          animate={{
            d: [
              "M 0 50 Q 150 10 300 50 T 600 50 T 900 50 T 1200 50 V 100 H 0 Z",
              "M 0 50 Q 150 80 300 50 T 600 50 T 900 50 T 1200 50 V 100 H 0 Z",
              "M 0 50 Q 150 10 300 50 T 600 50 T 900 50 T 1200 50 V 100 H 0 Z",
            ],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
      </svg>
      <div className="relative mx-auto max-w-7xl px-4 pb-8 md:px-8">
        <div className="flex flex-col items-center gap-6 text-center">
          <div className="font-display text-4xl font-bold tracking-tight md:text-6xl">
            LET'S <span className="text-gradient">CREATE.</span>
          </div>
          <a
            href="#contact"
            className="group flex items-center gap-2 rounded-xl border border-secondary/40 glass px-5 py-3 text-sm font-semibold transition-all hover:bg-secondary hover:text-secondary-foreground hover:shadow-glow"
          >
            Start a project <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
          </a>
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-muted-foreground md:flex-row">
          <div>© 2026 S. Naveen Kumar — All Rights Reserved.</div>
          <div className="font-mono uppercase tracking-widest">Thanjavur · Tamil Nadu · India</div>
        </div>
      </div>
    </footer>
  );
}

/* ============================================================
   PAGE
   ============================================================ */
function PortfolioPage() {
  const mounted = useMounted();
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    // Hide native cursor for desktop pointer devices
    if (mounted && window.matchMedia?.("(pointer: fine)").matches) {
      document.documentElement.style.cursor = "none";
    }
    return () => {
      document.documentElement.style.cursor = "";
    };
  }, [mounted]);

  return (
    <div className="relative min-h-screen bg-background text-foreground">
      <AnimatePresence>
        {mounted && loading && <CinematicLoader onDone={() => setLoading(false)} />}
      </AnimatePresence>

      <BackgroundFX />
      {mounted && <CustomCursor />}
      <ScrollProgress />
      <Navbar />

      <main className="relative z-10">
        <Hero />
        <Marquee items={["Video Editing", "Motion Graphics", "Color Grading", "Brand Design", "Reels & Shorts", "Cinematic Films"]} />
        <About />
        <Services />
        <Software />
        <Portfolio />
        <Showreel />
        <BeforeAfter />
        <Workflow />
        <WhyMe />
        <Reviews />
        <FAQ />
        <Contact />
        <Footer />
      </main>
      <Toaster
        position="top-center"
        theme="dark"
        richColors
        closeButton
        toastOptions={{
          className: "glass-strong",
          style: {
            background: "oklch(0.16 0.015 160 / 0.85)",
            border: "1px solid oklch(0.82 0.13 155 / 0.35)",
            color: "oklch(0.98 0.005 160)",
            boxShadow: "0 0 40px oklch(0.82 0.13 155 / 0.25)",
          },
        }}
      />
    </div>
  );
}
