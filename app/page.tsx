"use client";

import { motion, useInView, AnimatePresence, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { useRef, useState, useEffect, type MouseEvent as ReactMouseEvent } from "react";
import Image from "next/image";
import {
  ArrowRight, Shield, Star,
  ChevronDown, Check,
  Phone, Clock, MapPin, Play,
  Home, Wrench, Droplets, HardHat, CloudRain, Zap, AlertTriangle, Search,
} from "lucide-react";

const ease = [0.16, 1, 0.3, 1] as const;

const px = (id: number, w = 800) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

const IMAGES = {
  heroMain:   px(18815467),       // Pitched roof of house against clear blue sky
  heroFloat:  px(7788264, 600),   // Construction worker on the roof
  service:    px(6432077),        // Close-up terracotta roof tiles
  lifestyle1: px(4394224, 600),   // House roof with chimney & attic windows
  lifestyle2: px(10963032, 600),  // Aerial view of a rooftop
  lifestyle3: px(3030272, 600),   // Aerial photo of residential roofs
  howto1:     px(13572282, 400),  // Weathered building with roof tiles
  howto2:     px(7788264, 400),   // Worker on roof (survey step)
  howto3:     px(18815467, 400),  // Finished pitched roof house
  cta:        px(3030272, 1200),  // Aerial residential roofs — wide CTA
};

const BADGE_CLAIMS = ["Pitched Roofing", "Flat Roofing", "UPVC & Guttering", "Chimney Repairs"];
const TRUST_ITEMS  = ["Fully Insured", "30+ Years Exp.", "Checkatrade Verified", "No Call-Out Charge"];

const PROCESS_STAGES = [
  { period: "Enquiry",   desc: "Call, text or email — we respond fast, 7 days a week" },
  { period: "Survey",    desc: "Free site visit and full roof inspection, no charge" },
  { period: "Quote",     desc: "Detailed no-obligation written quote within 24 hours" },
  { period: "Schedule",  desc: "We agree a date and time that suits you" },
  { period: "Complete",  desc: "Professional work completed to the highest standard" },
  { period: "Guarantee", desc: "Fully guaranteed — quality and longevity assured" },
];

const PAIN_POINTS = [
  { icon: CloudRain,     title: "Leaking Roof",            desc: "Water ingress left unchecked can cause thousands in structural damage. A missing tile or failed flashing won't fix itself — and it won't get cheaper with time." },
  { icon: Zap,           title: "Storm Damage",            desc: "One bad storm can leave your roof exposed overnight. We respond fast — often within the hour — 7 days a week, no call-out charge." },
  { icon: AlertTriangle, title: "Dodgy Contractors",       desc: "Roofers who overcharge, cut corners or disappear after taking a deposit. We're Checkatrade verified with over 30 years in the trade." },
  { icon: Clock,         title: "Overdue Maintenance",     desc: "Roofs don't last forever. If yours hasn't been inspected in years, a proper survey now could save you from a full replacement later." },
];

const SERVICES = [
  { icon: Home,     name: "Pitched Roofing",     badge: "Most common",   detail: "Slates, tiles, re-felting and complete re-roofs. Residential and commercial pitched roofwork to the highest standard." },
  { icon: Droplets, name: "GRP / Flat Roofing",  badge: "Fully sealed",  detail: "Fibreglass GRP, felt and single-ply flat roofing systems. Long-lasting, watertight, and fully guaranteed." },
  { icon: Wrench,   name: "UPVC Fascia & Gutters", badge: "Clean finish", detail: "Fascia, soffit, guttering and cladding replacement. Stop water ingress at the roofline before it reaches the walls." },
  { icon: HardHat,  name: "Chimney Repairs",     badge: "Specialist work", detail: "Re-pointing, flashing replacement, pot resetting. Chimneys are the most common source of hidden leaks." },
  { icon: Shield,   name: "Leadworks",            badge: "Decades of life", detail: "Valley, flashing and soaker leadwork. Done right with the correct gauge, lead lasts the lifetime of the roof." },
  { icon: Search,   name: "Drone Inspection",     badge: "See everything", detail: "Full roof survey by drone. Know exactly what needs doing before committing to any work or cost." },
];

const TESTIMONIALS = [
  { quote: "Brilliant job after storm damage. Called in the morning, they were up there by lunchtime. House is bone dry — couldn't fault the work at all.", name: "Mark T.", location: "Portsmouth", stars: 5 },
  { quote: "Had them replace all the fascia and guttering on a Victorian terrace. Clean job, tidy team, and well priced. Best quote we got from any roofer.", name: "Karen L.", location: "Fareham", stars: 5 },
  { quote: "Used J&A for a full re-roof on a rental property. Checkatrade verified so I knew they were legit. On time, on budget, no stress whatsoever.", name: "Tom H.", location: "Havant", stars: 5 },
];

const FAQS = [
  { q: "Which areas do you cover?", a: "We cover Portsmouth, Fareham, Havant, Eastleigh, and surrounding areas across Hampshire. Call 07917 866602 to confirm if we cover your location." },
  { q: "Do you charge a call-out fee?", a: "Never. All quotes and site visits are completely free with no obligation to proceed. What you're quoted is what you pay." },
  { q: "How quickly can you respond to an emergency?", a: "We aim to be on site within the hour for emergency call-outs. We're available 7 days a week including weekends and bank holidays." },
  { q: "Do I need to be home during the work?", a: "Not necessarily. For most roofing work we only need access to the exterior. We'll discuss access requirements when booking." },
  { q: "Are you insured and accredited?", a: "Yes — fully insured public liability. We're Checkatrade verified, City and Guilds certified, and recognised by Three Best Rated." },
  { q: "What guarantee do you offer?", a: "All work is fully guaranteed for quality and longevity. We stand behind every job — if something isn't right, we'll come back and fix it." },
];

/* ─── PARTICLE FIELD ─── */
function ParticleField() {
  const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i, x: Math.random() * 100, y: Math.random() * 100,
    size: 1 + Math.random() * 1.5, duration: 7 + Math.random() * 8, delay: Math.random() * 6,
  }));
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {particles.map((p) => (
        <motion.div key={p.id} className="absolute rounded-full bg-orange-400"
          style={{ left: `${p.x}%`, top: `${p.y}%`, width: p.size, height: p.size }}
          animate={{ opacity: [0, 0.2, 0], y: [0, -60, -120], scale: [0, 1, 0] }}
          transition={{ duration: p.duration, repeat: Infinity, delay: p.delay, ease: "easeOut" }}
        />
      ))}
    </div>
  );
}

/* ─── FLOATING ORBS ─── */
function FloatingOrbs() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      <motion.div animate={{ y: [0, -40, 0], x: [0, 20, 0] }} transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-20 -left-20 w-[500px] h-[500px] bg-orange-600 rounded-full opacity-[0.04] blur-[120px] will-change-transform" />
      <motion.div animate={{ y: [0, 30, 0], x: [0, -25, 0] }} transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute top-1/3 -right-32 w-[550px] h-[550px] bg-amber-500 rounded-full opacity-[0.04] blur-[140px] will-change-transform" />
      <motion.div animate={{ y: [0, -25, 0], x: [0, 30, 0] }} transition={{ duration: 13, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        className="absolute bottom-10 left-1/4 w-96 h-96 bg-orange-800 rounded-full opacity-[0.03] blur-[100px] will-change-transform" />
    </div>
  );
}

/* ─── PULSING BADGE ─── */
function PulsingBadge() {
  const [idx, setIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setIdx((p) => (p + 1) % BADGE_CLAIMS.length), 2200);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-3 py-1 mb-6">
      <div className="relative">
        <div className="w-1.5 h-1.5 rounded-full bg-[var(--orange)]" />
        <div className="absolute inset-0 w-1.5 h-1.5 rounded-full bg-[var(--orange)] animate-ping" />
      </div>
      <AnimatePresence mode="wait">
        <motion.span key={idx} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3 }} className="text-[11px] font-medium text-[var(--orange)] tracking-wide font-mono">
          {BADGE_CLAIMS[idx]}
        </motion.span>
      </AnimatePresence>
    </div>
  );
}

/* ─── 3D TILT CARD ─── */
function TiltCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0); const y = useMotionValue(0);
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [6, -6]), { stiffness: 200, damping: 20 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-6, 6]), { stiffness: 200, damping: 20 });
  function handleMouse(e: ReactMouseEvent<HTMLDivElement>) {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width - 0.5);
    y.set((e.clientY - r.top) / r.height - 0.5);
  }
  function handleLeave() { x.set(0); y.set(0); }
  return (
    <motion.div ref={ref} onMouseMove={handleMouse} onMouseLeave={handleLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }} className={className}>
      {children}
    </motion.div>
  );
}

/* ─── HERO IMAGE COLLAGE ─── */
function HeroCollage() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [30, -30]);

  return (
    <div ref={ref} className="relative h-[520px] sm:h-[600px]">
      {/* Ambient glow */}
      <motion.div animate={{ scale: [1, 1.06, 1], opacity: [0.12, 0.28, 0.12] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0 rounded-2xl bg-gradient-to-br from-orange-500/20 via-transparent to-amber-600/15 blur-2xl pointer-events-none" />

      {/* Main image */}
      <TiltCard className="perspective-1000 absolute inset-0">
        <motion.div style={{ y }} className="relative h-full rounded-2xl overflow-hidden border border-white/[0.08] shadow-2xl shadow-black/40">
          <motion.div className="absolute inset-0 z-20 bg-gradient-to-r from-transparent via-white/[0.06] to-transparent -skew-x-12 pointer-events-none"
            animate={{ x: ["-150%", "250%"] }} transition={{ duration: 3, repeat: Infinity, repeatDelay: 7, ease: "easeInOut" }} />
          <div className="absolute inset-0 z-10 pointer-events-none"
            style={{ background: "radial-gradient(circle at 60% 30%, rgba(249,115,22,0.06) 0%, transparent 60%)" }} />
          <Image src={IMAGES.heroMain} alt="Portsmouth property with pitched roof by J&A Roofing Specialists"
            fill className="object-cover" priority sizes="(max-width: 768px) 100vw, 50vw" />
          <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-black/70 via-black/20 to-transparent z-20" />
          {/* Trust badge — bottom right */}
          <motion.div initial={{ opacity: 0, scale: 0.8, y: 10 }} animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 1.3, type: "spring", stiffness: 200 }}
            className="absolute bottom-5 right-5 z-30 bg-black/50 backdrop-blur-md border border-white/20 rounded-xl px-4 py-2.5">
            <div className="flex items-center gap-1 mb-0.5">
              {[1,2,3,4,5].map(n => <Star key={n} className="w-3 h-3 fill-orange-400 text-orange-400" />)}
            </div>
            <span className="text-xs font-bold text-white">Checkatrade Verified &middot; 30+ yrs</span>
          </motion.div>
        </motion.div>
      </TiltCard>

      {/* Floating action image — bottom left */}
      <motion.div initial={{ opacity: 0, x: -20, y: 20 }} animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ delay: 0.9, duration: 0.7, ease }}
        className="absolute -bottom-5 -left-5 w-44 sm:w-52 z-30 rounded-xl overflow-hidden border border-white/20 shadow-2xl shadow-black/50">
        <Image src={IMAGES.heroFloat} alt="J&A Roofing specialist working on a roof"
          width={300} height={300} className="w-full aspect-square object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
        <div className="absolute bottom-2.5 left-3 flex items-center gap-1.5">
          <div className="w-1.5 h-1.5 rounded-full bg-orange-400 animate-pulse" />
          <span className="text-[10px] font-semibold text-white tracking-wide">On Site</span>
        </div>
      </motion.div>

      {/* Floating chip — top left */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: [0, -5, 0] }}
        transition={{ delay: 1.0, duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-3 left-6 z-30 bg-orange-500/20 backdrop-blur-md border border-orange-500/30 rounded-full px-3.5 py-1.5">
        <span className="text-xs font-semibold text-orange-300">Checkatrade Verified ✓</span>
      </motion.div>

      {/* Floating service chip — right middle */}
      <motion.div initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 1.15, duration: 0.6, ease }}
        className="absolute top-[42%] -right-4 z-30 bg-[var(--bg-card)] border border-white/[0.1] rounded-xl px-3 py-2.5 shadow-xl shadow-black/40">
        <div className="flex items-center gap-2 mb-1">
          <Phone className="w-3.5 h-3.5 text-[var(--orange)]" />
          <span className="text-[11px] font-semibold text-white">Emergency Cover</span>
        </div>
        <div className="flex items-center gap-1">
          <div className="w-1 h-1 rounded-full bg-orange-400" />
          <span className="text-[9px] text-[var(--text-secondary)]">7 days a week</span>
        </div>
      </motion.div>
    </div>
  );
}

/* ─── SERVICE ICON STRIP ─── */
function ServiceStrip() {
  const services = [
    { icon: Home,     label: "Pitched Roofing" },
    { icon: Droplets, label: "Flat Roofing" },
    { icon: Wrench,   label: "UPVC & Gutters" },
    { icon: HardHat,  label: "Chimney Repairs" },
  ];
  return (
    <div className="relative z-10 max-w-3xl mx-auto px-6 py-2">
      <div className="flex items-center justify-center gap-2 sm:gap-6">
        {services.map((s, i) => {
          const Icon = s.icon;
          return (
            <motion.div key={s.label} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.5, ease }} viewport={{ once: true }}
              className="flex flex-col items-center gap-1.5 group cursor-default">
              <motion.div animate={{ y: [0, -4, 0] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }}
                className="w-9 h-9 rounded-xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-center group-hover:bg-orange-500/10 group-hover:border-orange-500/20 transition-colors">
                <Icon className="w-4 h-4 text-[var(--orange)]" />
              </motion.div>
              <span className="text-[9px] font-medium text-[var(--text-tertiary)] tracking-wide uppercase hidden sm:block">{s.label}</span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

/* ─── PROCESS TIMELINE ─── */
function ProcessTimeline() {
  const [activeIdx, setActiveIdx] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setActiveIdx((p) => (p + 1) % PROCESS_STAGES.length), 2800);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="relative overflow-hidden rounded-xl border border-white/[0.06] bg-[var(--bg-card)] shadow-2xl shadow-black/30">
      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-white/[0.06] bg-white/[0.02]">
        <div className="relative">
          <div className="w-1.5 h-1.5 rounded-full bg-[var(--orange)]" />
          <div className="absolute inset-0 w-1.5 h-1.5 rounded-full bg-[var(--orange)] animate-ping" />
        </div>
        <span className="text-[10px] font-mono text-[var(--text-tertiary)] tracking-wider uppercase">How It Works</span>
        <span className="text-[10px] font-mono text-[var(--text-tertiary)] ml-auto">6 steps</span>
      </div>
      <div className="p-1.5 space-y-0.5">
        {PROCESS_STAGES.map((stage, i) => (
          <motion.div key={stage.period} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 + i * 0.1, duration: 0.4, ease }}
            onClick={() => setActiveIdx(i)}
            className={`flex items-center gap-2.5 p-2.5 rounded-lg cursor-pointer transition-all duration-300 ${
              activeIdx === i ? "bg-white/[0.05] border-l-2 border-l-[var(--orange)]" : "border-l-2 border-l-transparent hover:bg-white/[0.02]"
            }`}>
            <div className="flex-1 min-w-0">
              <p className={`text-[12px] font-semibold transition-colors duration-300 ${activeIdx === i ? "text-[var(--orange-bright)]" : "text-[var(--text-primary)]"}`}>
                {stage.period}
              </p>
              <p className="text-[11px] text-[var(--text-secondary)] mt-0.5">{stage.desc}</p>
            </div>
            {activeIdx === i && (
              <motion.div initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }}
                className="shrink-0 flex items-center gap-1 text-[8px] text-[var(--orange)] bg-white/[0.06] px-1.5 py-0.5 rounded">
                <motion.div animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 1.5, repeat: Infinity }}>
                  <Play className="w-2.5 h-2.5 fill-current" />
                </motion.div>
                <span>Active</span>
              </motion.div>
            )}
          </motion.div>
        ))}
      </div>
      {/* Bottom bar — animated roof ridge */}
      <div className="px-4 py-3 border-t border-white/[0.04] overflow-hidden">
        <div className="relative h-4 flex gap-0.5 rounded overflow-hidden">
          {Array.from({ length: 24 }).map((_, i) => (
            <motion.div key={i} className="flex-1 rounded-sm bg-orange-500/20"
              animate={{ opacity: [0.2, 0.7, 0.2], scaleY: [0.6, 1, 0.6] }}
              transition={{ duration: 1.2 + Math.random() * 0.8, repeat: Infinity, delay: i * 0.08, ease: "easeInOut" }} />
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── SCROLL PROGRESS ─── */
function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });
  return <motion.div style={{ scaleX }} className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-orange-700 via-orange-400 to-orange-700 z-[60] origin-left" />;
}

/* ─── MAGNETIC BUTTON ─── */
function MagneticButton({ children, className = "", onClick, href }: { children: React.ReactNode; className?: string; onClick?: () => void; href?: string }) {
  const ref = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0); const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 300, damping: 20 });
  const springY = useSpring(y, { stiffness: 300, damping: 20 });
  function handleMouse(e: ReactMouseEvent<HTMLButtonElement>) {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - r.left - r.width / 2) * 0.15);
    y.set((e.clientY - r.top - r.height / 2) * 0.15);
  }
  function handleLeave() { x.set(0); y.set(0); }
  function handleClick() { if (href) window.open(href, "_blank", "noopener,noreferrer"); onClick?.(); }
  return (
    <motion.button ref={ref} onMouseMove={handleMouse} onMouseLeave={handleLeave} onClick={handleClick}
      style={{ x: springX, y: springY }} whileTap={{ scale: 0.95 }} className={className}>
      {children}
    </motion.button>
  );
}

/* ─── LIFESTYLE GALLERY ─── */
function LifestyleGallery() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const images = [
    { src: IMAGES.lifestyle1, label: "Tile Installation", delay: 0 },
    { src: IMAGES.lifestyle2, label: "Roof Repairs",      delay: 0.15 },
    { src: IMAGES.lifestyle3, label: "Finished Results",  delay: 0.3 },
  ];
  return (
    <div ref={ref} className="grid grid-cols-3 gap-3 sm:gap-5">
      {images.map((img) => (
        <motion.div key={img.label} initial={{ opacity: 0, y: 60, scale: 0.9 }}
          animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
          transition={{ delay: img.delay, duration: 0.7, ease }} className="group relative">
          <TiltCard className="perspective-1000">
            <div className="relative rounded-xl overflow-hidden border border-white/[0.06]">
              <motion.div className="absolute inset-0 z-10 bg-gradient-to-r from-transparent via-white/[0.05] to-transparent -skew-x-12 pointer-events-none"
                initial={{ x: "-150%" }} whileHover={{ x: "250%" }} transition={{ duration: 0.8 }} />
              <Image src={img.src} alt={img.label} width={400} height={500}
                className="w-full aspect-[3/4] object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent z-10" />
              <motion.div initial={{ opacity: 0, y: 10 }} animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: img.delay + 0.4 }} className="absolute bottom-3 left-3 z-20">
                <span className="text-[10px] font-mono text-orange-400 tracking-wider uppercase">{img.label}</span>
              </motion.div>
            </div>
          </TiltCard>
        </motion.div>
      ))}
    </div>
  );
}

/* ─── ANIMATED COUNTER ─── */
function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const inc = target / 60;
    const timer = setInterval(() => {
      start += inc;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);
  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

/* ═══════════════════════════════════════════
   MAIN PAGE
═══════════════════════════════════════════ */
export default function LandingPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] overflow-hidden relative">
      <FloatingOrbs />
      <ParticleField />
      <ScrollProgress />

      {/* Scan line */}
      <motion.div className="fixed top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-orange-400/20 to-transparent z-50 pointer-events-none"
        animate={{ y: ["-1px", "100vh"] }} transition={{ duration: 6, repeat: Infinity, repeatDelay: 12, ease: "linear" }} />

      {/* ─── NAV ─── */}
      <motion.nav initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }}
        className="relative z-10 flex items-center justify-between max-w-6xl mx-auto px-6 py-5">
        <motion.div className="flex items-center gap-2.5" whileHover={{ scale: 1.03 }} transition={{ type: "spring", stiffness: 300 }}>
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-400 to-orange-700 flex items-center justify-center shadow-lg shadow-orange-500/20">
            <Home className="w-4 h-4 text-orange-950" />
          </div>
          <div>
            <span className="text-base font-bold text-[var(--text-primary)] font-display leading-none block">J&amp;A Roofing</span>
            <span className="text-[9px] text-[var(--text-tertiary)] tracking-wider">Portsmouth &amp; Hampshire</span>
          </div>
        </motion.div>
        <div className="flex items-center gap-4">
          <a href="tel:07917866602" className="hidden sm:flex items-center gap-1.5 text-[11px] text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors">
            <Phone className="w-3 h-3" /><span className="font-medium">07917 866602</span>
          </a>
          <MagneticButton href="tel:07917866602"
            className="text-sm font-semibold bg-gradient-to-r from-orange-400 to-orange-600 text-orange-950 px-4 py-2 rounded-lg hover:from-orange-300 hover:to-orange-500 transition-all shadow-lg shadow-orange-500/15">
            Free Quote
          </MagneticButton>
        </div>
      </motion.nav>

      {/* ─── HERO ─── */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 pt-6 sm:pt-10 pb-16">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* Left — copy */}
          <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, ease }}>
            <PulsingBadge />
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-[var(--text-primary)] leading-[1.08] tracking-tight">
              <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.6 }} className="block">
                Your roof.
              </motion.span>
              <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.6 }}
                className="block bg-gradient-to-r from-orange-300 via-amber-400 to-orange-500 bg-clip-text text-transparent">
                Protected for good.
              </motion.span>
            </h1>

            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55, duration: 0.6 }}
              className="mt-5 text-[1.05rem] text-[var(--text-secondary)] max-w-md leading-relaxed">
              Over 30 years of roofing expertise across Portsmouth and Hampshire.
              Fully insured. Checkatrade verified.{" "}
              <span className="text-orange-400 font-semibold">No call-out charges.</span>
            </motion.p>

            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.75, duration: 0.5 }}
              className="mt-8 flex items-center gap-3 flex-wrap">
              <MagneticButton href="tel:07917866602"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-400 to-orange-600 text-orange-950 px-6 py-3.5 rounded-xl text-sm font-bold hover:from-orange-300 hover:to-orange-500 transition-all shadow-lg shadow-orange-500/20">
                <Phone className="w-4 h-4" />
                Call 07917 866602
                <motion.span animate={{ x: [0, 4, 0] }} transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}>
                  <ArrowRight className="w-4 h-4" />
                </motion.span>
              </MagneticButton>
              <a href="mailto:info@jandaroofing.co.uk"
                className="text-sm text-[var(--text-tertiary)] hover:text-[var(--text-secondary)] transition-colors">
                or email us →
              </a>
            </motion.div>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.95, duration: 0.6 }}
              className="mt-7 flex items-center gap-2 flex-wrap">
              {TRUST_ITEMS.map((item, i) => (
                <motion.div key={item} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1 + i * 0.08, duration: 0.4, type: "spring", stiffness: 200 }}
                  whileHover={{ scale: 1.05, borderColor: "rgba(249,115,22,0.3)" }}
                  className="flex items-center gap-1.5 bg-white/[0.04] border border-white/[0.08] rounded-md px-2.5 py-1.5 cursor-default">
                  <div className="w-1.5 h-1.5 rounded-full bg-[var(--orange)]" />
                  <span className="text-[11px] text-[var(--text-secondary)]">{item}</span>
                </motion.div>
              ))}
            </motion.div>

            {/* Service areas row */}
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.2, duration: 0.6 }}
              className="mt-6 flex items-center gap-1.5 text-[11px] text-[var(--text-tertiary)]">
              <MapPin className="w-3 h-3 text-orange-700 shrink-0" />
              <span>Portsmouth · Fareham · Havant · Eastleigh · Hampshire</span>
            </motion.div>
          </motion.div>

          {/* Right — image collage */}
          <motion.div initial={{ opacity: 0, x: 50, scale: 0.95 }} animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ delay: 0.25, duration: 0.9, ease }} className="relative lg:pl-4">
            <HeroCollage />
          </motion.div>
        </div>
      </section>

      {/* ─── SERVICE ICON STRIP ─── */}
      <section className="relative z-10 py-8">
        <ServiceStrip />
      </section>

      {/* ─── SOCIAL PROOF TICKER ─── */}
      <section className="border-y border-white/[0.06] bg-white/[0.01] py-5 relative z-10 overflow-hidden">
        <motion.div animate={{ x: [0, -1100] }} transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          className="flex items-center gap-14 whitespace-nowrap">
          {[...Array(3)].map((_, rep) => (
            <div key={rep} className="flex items-center gap-14">
              <div className="flex items-center gap-2">
                <div className="flex -space-x-2">
                  {[1,2,3,4,5].map(n => <div key={n} className="w-6 h-6 rounded-full bg-gradient-to-br from-orange-500 to-orange-700 border-2 border-[var(--bg-primary)]" />)}
                </div>
                <span className="text-sm text-[var(--text-secondary)] font-medium">30+ years trusted service</span>
              </div>
              <div className="flex items-center gap-1">
                {[1,2,3,4,5].map(n => <Star key={n} className="w-3.5 h-3.5 fill-orange-400 text-orange-400" />)}
                <span className="text-sm text-[var(--text-secondary)] ml-1.5">Checkatrade Verified</span>
              </div>
              <span className="text-sm text-[var(--text-tertiary)]">Portsmouth · Fareham · Havant · Eastleigh · Hampshire</span>
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-orange-700" />
                <span className="text-sm text-[var(--text-tertiary)]">Fully insured · No call-out charge</span>
              </div>
            </div>
          ))}
        </motion.div>
      </section>

      {/* ─── PAIN POINTS ─── */}
      <section className="py-20 relative z-10">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
              Sound familiar?{" "}
              <span className="bg-gradient-to-r from-orange-300 to-amber-500 bg-clip-text text-transparent">We fix that.</span>
            </h2>
            <p className="text-[var(--text-secondary)] mt-3 max-w-sm mx-auto text-sm">The most common reasons people call us — and why they keep coming back.</p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PAIN_POINTS.map((point, i) => {
              const Icon = point.icon;
              return (
                <TiltCard key={point.title} className="perspective-1000">
                  <motion.div initial={{ opacity: 0, y: 30, rotateX: 10 }} whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                    transition={{ delay: i * 0.12, duration: 0.6, ease }} viewport={{ once: true }}
                    whileHover={{ y: -4, borderColor: "rgba(249,115,22,0.2)" }}
                    className="bg-[var(--bg-card)] rounded-xl border border-white/[0.06] p-5 group transition-all h-full">
                    <motion.div whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }} transition={{ duration: 0.4 }}
                      className="w-10 h-10 rounded-xl bg-white/[0.06] flex items-center justify-center text-[var(--orange)] mb-3 group-hover:bg-orange-500/10 transition-colors">
                      <Icon className="w-5 h-5" />
                    </motion.div>
                    <h3 className="text-sm font-semibold text-[var(--text-primary)] mb-1.5">{point.title}</h3>
                    <p className="text-[12px] text-[var(--text-secondary)] leading-relaxed">{point.desc}</p>
                  </motion.div>
                </TiltCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── SERVICES SHOWCASE ─── */}
      <section className="py-20 relative z-10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease }} viewport={{ once: true }}>
              <div className="relative rounded-2xl overflow-hidden border border-white/[0.06] shadow-2xl shadow-black/30">
                <motion.div className="absolute inset-0 z-20 bg-gradient-to-r from-transparent via-white/[0.05] to-transparent -skew-x-12 pointer-events-none"
                  animate={{ x: ["-150%", "250%"] }} transition={{ duration: 3, repeat: Infinity, repeatDelay: 7, ease: "easeInOut" }} />
                <Image src={IMAGES.service} alt="Roof tiles — J&A Roofing Specialists" width={800} height={600}
                  className="w-full aspect-[4/3] object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-4 left-4 z-30">
                  <div className="bg-black/50 backdrop-blur-md border border-white/15 rounded-lg px-3 py-2">
                    <span className="text-xs font-semibold text-white">Expert roofing · Portsmouth &amp; Hampshire</span>
                  </div>
                </div>
              </div>
            </motion.div>

            <div>
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease }} viewport={{ once: true }}>
                <span className="inline-block font-mono text-[11px] text-[var(--orange-dark)] tracking-wider bg-white/[0.04] px-2.5 py-1 rounded mb-3">
                  What We Do
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)] mb-6">
                  Every roofing service,{" "}
                  <span className="bg-gradient-to-r from-orange-300 via-amber-400 to-orange-500 bg-clip-text text-transparent">done properly.</span>
                </h2>
              </motion.div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SERVICES.map((svc, i) => {
                  const Icon = svc.icon;
                  return (
                    <motion.div key={svc.name} initial={{ opacity: 0, y: 20, scale: 0.95 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }} transition={{ delay: 0.1 + i * 0.1, duration: 0.5, ease }}
                      viewport={{ once: true }} whileHover={{ y: -2, scale: 1.02 }}
                      className="bg-[var(--bg-card)] rounded-xl border border-white/[0.06] p-4 hover:border-orange-500/20 transition-all cursor-default">
                      <div className="flex items-center gap-2 mb-2">
                        <motion.div whileHover={{ rotate: 360 }} transition={{ duration: 0.6 }}
                          className="w-7 h-7 rounded-lg bg-white/[0.06] flex items-center justify-center">
                          <Icon className="w-3.5 h-3.5 text-[var(--orange)]" />
                        </motion.div>
                        <span className="text-xs font-semibold text-[var(--text-primary)]">{svc.name}</span>
                      </div>
                      <span className="text-[9px] px-1.5 py-0.5 rounded bg-orange-500/10 text-[var(--orange)] border border-orange-500/20">
                        {svc.badge}
                      </span>
                      <p className="text-[11px] text-[var(--text-secondary)] leading-relaxed mt-2">{svc.detail}</p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── LIFESTYLE GALLERY ─── */}
      <section className="py-20 relative z-10">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease }} viewport={{ once: true }} className="text-center mb-10">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
              Built for{" "}
              <span className="bg-gradient-to-r from-orange-300 via-amber-400 to-orange-500 bg-clip-text text-transparent">every roof.</span>
            </h2>
          </motion.div>
          <LifestyleGallery />
        </div>
      </section>

      {/* ─── HOW IT WORKS ─── */}
      <section className="max-w-6xl mx-auto px-6 py-20 relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease }} viewport={{ once: true }} className="text-center mb-12">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
            Simple as{" "}
            <span className="bg-gradient-to-r from-orange-300 via-amber-400 to-orange-500 bg-clip-text text-transparent">1, 2, 3</span>
          </h2>
        </motion.div>
        <div className="grid sm:grid-cols-3 gap-6 relative">
          <div className="hidden sm:block absolute top-[4.5rem] left-[16.66%] right-[16.66%] h-px">
            <motion.div initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }}
              transition={{ duration: 1.2, delay: 0.3, ease }} viewport={{ once: true }}
              className="h-full bg-gradient-to-r from-orange-500/25 via-orange-400/10 to-orange-500/25 origin-left" />
          </div>
          {[
            { n: "01", icon: Phone,  title: "Get a Quote",     desc: "Call 07917 866602 or send a message. Free, no-obligation quote — no call-out charge, ever.", img: IMAGES.howto1 },
            { n: "02", icon: Search, title: "We Survey",       desc: "We visit, inspect your roof fully, and explain exactly what needs doing and why — before anything starts.", img: IMAGES.howto2 },
            { n: "03", icon: Home,   title: "Job Done Right",  desc: "Professional work completed on time, fully guaranteed. We leave a clean site and a weathertight roof.", img: IMAGES.howto3 },
          ].map((step, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15, duration: 0.6, ease }} viewport={{ once: true }}
              className="relative text-center sm:text-left group">
              <div className="relative rounded-xl overflow-hidden mb-4 border border-white/[0.06]">
                <Image src={step.img} alt={step.title} width={400} height={250}
                  className="w-full aspect-video object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <motion.div initial={{ scale: 0 }} whileInView={{ scale: 1 }}
                  transition={{ delay: 0.3 + i * 0.15, type: "spring", stiffness: 200 }} viewport={{ once: true }}
                  className="absolute top-3 left-3 w-8 h-8 rounded-full bg-orange-500/25 backdrop-blur-md border border-orange-400/40 flex items-center justify-center">
                  <span className="text-[11px] font-bold text-orange-300 font-mono">{step.n}</span>
                </motion.div>
              </div>
              <div className="flex items-center gap-2 justify-center sm:justify-start">
                <step.icon className="w-5 h-5 text-[var(--orange)]" />
                <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">{step.title}</h3>
              </div>
              <p className="text-sm text-[var(--text-secondary)] mt-2 leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ─── STATS BAR ─── */}
      <section className="border-y border-white/[0.06] bg-white/[0.01] py-12 relative z-10">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 sm:grid-cols-4 gap-8">
          {[
            { value: 30, suffix: "+",    label: "Years Experience" },
            { value: 7,  suffix: " days", label: "A Week, Always" },
            { value: 0,  suffix: " fee",  label: "Call-Out Charges" },
            { value: 100, suffix: "%",   label: "Workmanship Guaranteed" },
          ].map((stat, i) => (
            <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.5, ease }} viewport={{ once: true }} className="text-center">
              <p className="font-display text-3xl sm:text-4xl font-bold bg-gradient-to-r from-orange-300 via-amber-400 to-orange-500 bg-clip-text text-transparent">
                <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              </p>
              <p className="text-xs text-[var(--text-tertiary)] mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ─── PROCESS TIMELINE + GUARANTEE ─── */}
      <section className="py-20 relative z-10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease }} viewport={{ once: true }}>
                <span className="inline-block font-mono text-[11px] text-[var(--orange-dark)] tracking-wider bg-white/[0.04] px-2.5 py-1 rounded mb-3">
                  The Process
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)] mb-2">
                  From first call to{" "}
                  <span className="bg-gradient-to-r from-orange-300 via-amber-400 to-orange-500 bg-clip-text text-transparent">finished roof.</span>
                </h2>
                <p className="text-sm text-[var(--text-secondary)] mb-6 max-w-sm">No surprises. No hidden fees. Just straight-talking tradespeople who do what they say.</p>
              </motion.div>
              <ProcessTimeline />
            </div>

            <div className="space-y-4">
              <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease }} viewport={{ once: true }}>
                <span className="inline-block font-mono text-[11px] text-[var(--orange-dark)] tracking-wider bg-white/[0.04] px-2.5 py-1 rounded mb-3">
                  Why J&amp;A
                </span>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)] mb-6">
                  The only roofer you&apos;ll{" "}
                  <span className="bg-gradient-to-r from-orange-300 via-amber-400 to-orange-500 bg-clip-text text-transparent">ever need.</span>
                </h2>
              </motion.div>
              {[
                { icon: Shield,    title: "Fully Insured",             desc: "Full public liability insurance on every job, every time. You're protected." },
                { icon: Check,     title: "Checkatrade Verified",       desc: "One of Hampshire's verified and approved roofing contractors — background checked and rated." },
                { icon: HardHat,   title: "City & Guilds Certified",   desc: "Professionally qualified. Not just experienced — certificated to prove it." },
                { icon: Clock,     title: "Response Often Under 1 Hour", desc: "For emergencies, we move fast. Storm damage at 7pm on a Sunday — we still respond." },
              ].map((item, i) => {
                const Icon = item.icon;
                return (
                  <motion.div key={item.title} initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1, duration: 0.5, ease }} viewport={{ once: true }}
                    className="flex items-start gap-3 bg-[var(--bg-card)] rounded-xl border border-white/[0.06] p-4 hover:border-orange-500/15 transition-all">
                    <div className="w-8 h-8 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center shrink-0 mt-0.5">
                      <Icon className="w-4 h-4 text-[var(--orange)]" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[var(--text-primary)]">{item.title}</p>
                      <p className="text-[12px] text-[var(--text-secondary)] mt-0.5 leading-relaxed">{item.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─── */}
      <section className="py-20 relative z-10">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease }} viewport={{ once: true }} className="text-center mb-12">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
              What our customers{" "}
              <span className="bg-gradient-to-r from-orange-300 via-amber-400 to-orange-500 bg-clip-text text-transparent">say.</span>
            </h2>
          </motion.div>
          <div className="grid sm:grid-cols-3 gap-5">
            {TESTIMONIALS.map((t, i) => (
              <TiltCard key={t.name} className="perspective-1000">
                <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.12, duration: 0.6, ease }} viewport={{ once: true }}
                  whileHover={{ y: -4, borderColor: "rgba(249,115,22,0.2)" }}
                  className="bg-[var(--bg-card)] rounded-xl border border-white/[0.06] p-5 h-full transition-all flex flex-col">
                  <div className="flex items-center gap-0.5 mb-3">
                    {Array.from({ length: t.stars }).map((_, n) => (
                      <Star key={n} className="w-3.5 h-3.5 fill-orange-400 text-orange-400" />
                    ))}
                  </div>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed flex-1 italic">&ldquo;{t.quote}&rdquo;</p>
                  <div className="mt-4 flex items-center gap-2">
                    <div className="w-7 h-7 rounded-full bg-gradient-to-br from-orange-500 to-orange-700 flex items-center justify-center">
                      <span className="text-[10px] font-bold text-white">{t.name[0]}</span>
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-[var(--text-primary)]">{t.name}</p>
                      <p className="text-[10px] text-[var(--text-tertiary)]">{t.location}</p>
                    </div>
                  </div>
                </motion.div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section className="py-20 relative z-10">
        <div className="max-w-3xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease }} viewport={{ once: true }} className="text-center mb-10">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--text-primary)]">
              Common{" "}
              <span className="bg-gradient-to-r from-orange-300 via-amber-400 to-orange-500 bg-clip-text text-transparent">questions.</span>
            </h2>
          </motion.div>
          <div className="space-y-2">
            {FAQS.map((faq, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, duration: 0.5, ease }} viewport={{ once: true }}
                className="bg-[var(--bg-card)] rounded-xl border border-white/[0.06] overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-4 text-left hover:bg-white/[0.02] transition-colors">
                  <span className="text-sm font-semibold text-[var(--text-primary)] pr-4">{faq.q}</span>
                  <motion.div animate={{ rotate: openFaq === i ? 180 : 0 }} transition={{ duration: 0.3 }} className="shrink-0">
                    <ChevronDown className="w-4 h-4 text-[var(--text-tertiary)]" />
                  </motion.div>
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease }}>
                      <p className="px-4 pb-4 text-sm text-[var(--text-secondary)] leading-relaxed border-t border-white/[0.04] pt-3">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section className="py-20 relative z-10">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }} viewport={{ once: true }}
            className="relative rounded-2xl overflow-hidden border border-white/[0.06]">
            <Image src={IMAGES.cta} alt="Hampshire house — J&A Roofing Specialists" fill
              className="object-cover opacity-20" sizes="100vw" />
            <div className="absolute inset-0 bg-gradient-to-r from-[var(--bg-primary)] via-[var(--bg-primary)]/90 to-[var(--bg-primary)]/60" />
            <div className="relative z-10 p-10 sm:p-16">
              <motion.div animate={{ scale: [1, 1.05, 1], opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="inline-block mb-4 text-[11px] font-mono text-orange-400 tracking-widest uppercase">
                Ready to get started?
              </motion.div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-[var(--text-primary)] mb-4 max-w-xl">
                Get a free quote today.{" "}
                <span className="bg-gradient-to-r from-orange-300 via-amber-400 to-orange-500 bg-clip-text text-transparent">No call-out charge. Ever.</span>
              </h2>
              <p className="text-[var(--text-secondary)] mb-8 max-w-md">
                Call or email — we respond fast, 7 days a week. Portsmouth, Fareham, Havant, Eastleigh and Hampshire-wide.
              </p>
              <div className="flex items-center gap-4 flex-wrap">
                <MagneticButton href="tel:07917866602"
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-400 to-orange-600 text-orange-950 px-7 py-4 rounded-xl text-sm font-bold hover:from-orange-300 hover:to-orange-500 transition-all shadow-lg shadow-orange-500/20">
                  <Phone className="w-4 h-4" />
                  Call 07917 866602
                  <ArrowRight className="w-4 h-4" />
                </MagneticButton>
                <a href="mailto:info@jandaroofing.co.uk"
                  className="text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors underline underline-offset-4 decoration-white/20">
                  info@jandaroofing.co.uk
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="border-t border-white/[0.06] py-12 relative z-10">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid sm:grid-cols-3 gap-8 mb-8">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-orange-400 to-orange-700 flex items-center justify-center">
                  <Home className="w-3.5 h-3.5 text-orange-950" />
                </div>
                <span className="text-sm font-bold text-[var(--text-primary)] font-display">J&amp;A Roofing Specialists</span>
              </div>
              <p className="text-xs text-[var(--text-tertiary)] leading-relaxed max-w-[200px]">
                Over 30 years of trusted roofing across Portsmouth and Hampshire.
              </p>
            </div>
            {/* Contact */}
            <div>
              <p className="text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider mb-3">Contact</p>
              <div className="space-y-1.5 text-xs text-[var(--text-tertiary)]">
                <a href="tel:07917866602" className="flex items-center gap-1.5 hover:text-[var(--text-secondary)] transition-colors">
                  <Phone className="w-3 h-3 text-orange-700" /> 07917 866602
                </a>
                <a href="mailto:info@jandaroofing.co.uk" className="flex items-center gap-1.5 hover:text-[var(--text-secondary)] transition-colors">
                  <MapPin className="w-3 h-3 text-orange-700" /> info@jandaroofing.co.uk
                </a>
                <p className="flex items-start gap-1.5">
                  <MapPin className="w-3 h-3 text-orange-700 mt-0.5 shrink-0" /> 35 Magdalen Road, Hilsea, Portsmouth, PO2 9HS
                </p>
              </div>
            </div>
            {/* Accreditations */}
            <div>
              <p className="text-xs font-semibold text-[var(--text-secondary)] uppercase tracking-wider mb-3">Accreditations</p>
              <div className="flex flex-col gap-2">
                {["Checkatrade Verified", "City & Guilds Certified", "Three Best Rated", "Fully Insured"].map((badge) => (
                  <div key={badge} className="flex items-center gap-1.5">
                    <div className="w-1 h-1 rounded-full bg-orange-600" />
                    <span className="text-xs text-[var(--text-tertiary)]">{badge}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="border-t border-white/[0.04] pt-6 flex flex-col sm:flex-row items-center justify-between gap-2">
            <p className="text-[11px] text-[var(--text-tertiary)]">
              &copy; {new Date().getFullYear()} J&amp;A Roofing Specialists. All rights reserved.
            </p>
            <p className="text-[11px] text-[var(--text-tertiary)]">
              Portsmouth · Fareham · Havant · Eastleigh · Hampshire
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
