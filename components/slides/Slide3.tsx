"use client";

import { motion } from "framer-motion";
import {
  Stethoscope,
  Train,
  Building2,
  GraduationCap,
  ScanFace,
  Shield,
  Sparkles,
  Network,
  Building,
  CreditCard,
} from "lucide-react";
import SlideTemplate from "../SlideTemplate";

const stagger = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.8, ease: "easeOut" as const } },
};

const expandOut = {
  hidden: { opacity: 0, scale: 0.8, pathLength: 0 },
  show: {
    opacity: 1,
    scale: 1,
    pathLength: 1,
    transition: { duration: 1, ease: "easeOut" as const, delay: 0.5 },
  },
};

const nodes = [
  {
    icon: Stethoscope,
    title: "Healthcare",
    subtitle: "MediPay",
    color: "#EB001B",
    angle: -45,
    logo: "/images/MediPay_logo.png",
  },
  {
    icon: Building,
    title: "Smart Living",
    subtitle: "Transit, Metro, Buildings",
    color: "#FF5F00",
    angle: 45,
    logo: null,
  },
  {
    icon: Building2,
    title: "Public Services",
    subtitle: "Citizen Stations",
    color: "#0055aa",
    angle: 135,
    logo: null,
  },
  {
    icon: GraduationCap,
    title: "Education",
    subtitle: "EduPay",
    color: "#F79E1B",
    angle: 225,
    logo: "/images/EduPay_logo.png",
  },
];

const bullets = [
  {
    icon: ScanFace,
    title: "Identity-First",
    desc: "Biometric authentication (Face ID, Fingerprint) verified against Vietnam National Population Database (RAR-C06). Users authenticate once, access everywhere.",
    position: "left",
  },
  {
    icon: Network,
    title: "Unified UX",
    desc: "One digital profile for all essential life services: healthcare, education, transit, public services. Seamless cross-platform experience on mobile, kiosk & web.",
    position: "left",
  },
  {
    icon: Shield,
    title: "Secured by Design",
    desc: "Government-grade security with Pentest certification. Biometric PAD certified ISO/IEC 30107-3:2023 Level 1 on Android, iOS, Windows PC, 2D Print & 3D Scan attacks.",
    position: "right",
  },
];

export default function Slide3() {
  return (
    <SlideTemplate id="slide-3">
      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-blue-600/5 blur-[150px] rounded-full" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-[#FF5F00]/5 blur-[100px] rounded-full" />
      </div>

      {/* Header */}
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="relative z-10 text-center"
      >
        <motion.div variants={fadeUp} className="flex items-center justify-center gap-4 mb-4">
          <Sparkles size={16} className="text-[#F79E1B]" />
          <span className="text-xs font-black text-[#F79E1B] tracking-[0.4em] uppercase">
            Ecosystem Architecture
          </span>
          <Sparkles size={16} className="text-[#F79E1B]" />
        </motion.div>

        <motion.h2 variants={fadeUp} className="text-6xl font-black text-white mb-3 tracking-tighter uppercase">
          The Ecosystem
        </motion.h2>

        <motion.p variants={fadeUp} className="text-xl text-slate-300 font-light">
          Unified Digital Identity & Payments — Integrating National Identity with Global Financial Standards
        </motion.p>
      </motion.div>

      {/* Main Content: Hub Diagram + Bullets */}
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="relative z-10 flex-1 flex items-center justify-center mt-4"
      >
        {/* Left Bullets */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2 space-y-5 w-[340px]">
          {bullets.filter(b => b.position === "left").map((bullet, idx) => (
            <motion.div
              key={bullet.title}
              variants={fadeUp}
              className="p-7 bg-white/[0.03] border border-white/10 rounded-2xl hover:bg-white/[0.06] transition-all group"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-[#0055aa]/20 flex items-center justify-center shrink-0">
                  <bullet.icon size={26} className="text-[#0055aa]" />
                </div>
                <h4 className="text-xl font-black text-white uppercase tracking-tight">{bullet.title}</h4>
              </div>
              <p className="text-base text-slate-300 leading-relaxed">{bullet.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Central Hub Diagram - Extra Large */}
        <div className="relative w-[620px] h-[620px]">
          {/* Outer MasterCard Ring */}
          <motion.div
            variants={expandOut}
            className="absolute inset-0 rounded-full border-2 border-dashed border-[#FF5F00]/30"
            style={{
              boxShadow: "0 0 100px rgba(255, 95, 0, 0.2), inset 0 0 100px rgba(255, 95, 0, 0.1)",
            }}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0"
            >
              <div className="absolute -top-5 left-1/2 -translate-x-1/2 px-5 py-2 bg-black border border-[#FF5F00]/50 rounded-full">
                <span className="text-xs font-black text-[#FF5F00] tracking-widest uppercase">
                  MasterCard Network
                </span>
              </div>
            </motion.div>
          </motion.div>

          {/* Inner Ring */}
          <motion.div
            variants={expandOut}
            className="absolute inset-16 rounded-full border border-white/10"
          />

          {/* Connection Lines & Nodes */}
          {nodes.map((node, idx) => {
            const radius = 240;
            const angleRad = (node.angle * Math.PI) / 180;
            const x = Math.cos(angleRad) * radius;
            const y = Math.sin(angleRad) * radius;

            return (
              <motion.div
                key={node.title}
                variants={scaleIn}
                className="absolute"
                style={{
                  left: `calc(50% + ${x}px - 56px)`,
                  top: `calc(50% + ${y}px - 56px)`,
                }}
              >
                {/* Connection Line */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.8 + idx * 0.1, duration: 0.5 }}
                  className="absolute w-24 h-px bg-gradient-to-r from-white/30 to-transparent"
                  style={{
                    left: "50%",
                    top: "50%",
                    transformOrigin: node.angle > 90 && node.angle < 270 ? "right" : "left",
                    transform: `rotate(${node.angle + 180}deg)`,
                  }}
                />

                {/* Node */}
                <div className="relative w-28 h-28 group cursor-pointer">
                  <div
                    className="absolute inset-0 rounded-2xl bg-black border border-white/20 flex flex-col items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:border-white/40 overflow-hidden"
                    style={{ boxShadow: `0 0 50px ${node.color}30` }}
                  >
                    {node.logo ? (
                      <img src={node.logo} alt={node.title} className="w-20 h-20 object-contain" />
                    ) : (
                      <node.icon size={40} style={{ color: node.color }} />
                    )}
                  </div>
                  <div className="absolute -bottom-14 left-1/2 -translate-x-1/2 text-center whitespace-nowrap">
                    <p className="text-base font-black text-white uppercase tracking-tight">
                      {node.title}
                    </p>
                    <p className="text-sm text-slate-400">{node.subtitle}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}

          {/* Central Identity Orb - VNeID + CCCD */}
          <motion.div
            variants={scaleIn}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          >
            {/* Pulse rings */}
            <motion.div
              animate={{ scale: [1, 1.6, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeOut" }}
              className="absolute inset-0 rounded-full bg-[#0055aa]/20"
              style={{ width: 200, height: 200, marginLeft: -100, marginTop: -100 }}
            />
            <motion.div
              animate={{ scale: [1, 1.4, 1], opacity: [0.3, 0, 0.3] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeOut", delay: 0.5 }}
              className="absolute inset-0 rounded-full bg-[#0055aa]/30"
              style={{ width: 180, height: 180, marginLeft: -90, marginTop: -90 }}
            />

            {/* Core Orb - Larger with VNeID + CCCD */}
            <div
              className="relative w-40 h-40 rounded-full flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, #0055aa 0%, #003366 100%)",
                boxShadow: "0 0 100px rgba(0, 85, 170, 0.7), inset 0 0 50px rgba(255, 255, 255, 0.1)",
              }}
            >
              <div className="text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <ScanFace size={36} className="text-white" />
                  <CreditCard size={32} className="text-white/80" />
                </div>
                <span className="text-sm font-black text-white uppercase tracking-wider block">
                  VNeID
                </span>
                <span className="text-xs font-semibold text-white/70 uppercase tracking-wide">
                  + Chip-based ID Card
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Bullet */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 space-y-5 w-[340px]">
          {bullets.filter(b => b.position === "right").map((bullet) => (
            <motion.div
              key={bullet.title}
              variants={fadeUp}
              className="p-7 bg-white/[0.03] border border-white/10 rounded-2xl hover:bg-white/[0.06] transition-all group"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-[#FF5F00]/20 flex items-center justify-center shrink-0">
                  <bullet.icon size={26} className="text-[#FF5F00]" />
                </div>
                <h4 className="text-xl font-black text-white uppercase tracking-tight">{bullet.title}</h4>
              </div>
              <p className="text-base text-slate-300 leading-relaxed">{bullet.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Footer Key Message */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="relative z-10 mt-auto"
      >
        <div className="text-center p-6 bg-gradient-to-r from-transparent via-white/[0.03] to-transparent rounded-2xl">
          <p className="text-3xl font-black text-white italic tracking-tight">
            "One Identity. One Ecosystem.{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0055aa] via-[#FF5F00] to-[#F79E1B]">
              Infinite Possibilities.
            </span>
            "
          </p>
          <p className="text-base text-slate-300 mt-2">
            We don't just process payments — we verify lives.
          </p>
        </div>
      </motion.div>
    </SlideTemplate>
  );
}
