"use client";

import { motion } from "framer-motion";
import {
  Stethoscope,
  Train,
  Building2,
  GraduationCap,
  Fingerprint,
  Shield,
  Sparkles,
  Network,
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
  },
  {
    icon: Train,
    title: "Smart Transit",
    subtitle: "Metro & Airport",
    color: "#FF5F00",
    angle: 45,
  },
  {
    icon: Building2,
    title: "Public Services",
    subtitle: "Citizen Stations",
    color: "#0055aa",
    angle: 135,
  },
  {
    icon: GraduationCap,
    title: "Education",
    subtitle: "EduPay",
    color: "#F79E1B",
    angle: 225,
  },
];

const bullets = [
  {
    icon: Fingerprint,
    title: "Identity-First",
    desc: "Frictionless biometric authentication via VNeID integration.",
    position: "left",
  },
  {
    icon: Network,
    title: "Unified UX",
    desc: "One digital profile for all essential life services.",
    position: "left",
  },
  {
    icon: Shield,
    title: "Secured by Design",
    desc: "Bridging government-grade security with global payment standards.",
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
          <span className="text-[10px] font-black text-[#F79E1B] tracking-[0.4em] uppercase">
            Ecosystem Architecture
          </span>
          <Sparkles size={16} className="text-[#F79E1B]" />
        </motion.div>

        <motion.h2 variants={fadeUp} className="text-5xl font-black text-white mb-3 tracking-tighter uppercase">
          The Ecosystem
        </motion.h2>

        <motion.p variants={fadeUp} className="text-lg text-slate-400 font-light">
          Unified Digital Identity & Payments — Integrating National Identity with Global Financial Standards
        </motion.p>
      </motion.div>

      {/* Main Content: Hub Diagram + Bullets */}
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="relative z-10 flex-1 flex items-center justify-center mt-8"
      >
        {/* Left Bullets */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2 space-y-6 w-64">
          {bullets.filter(b => b.position === "left").map((bullet, idx) => (
            <motion.div
              key={bullet.title}
              variants={fadeUp}
              className="p-5 bg-white/[0.03] border border-white/10 rounded-2xl hover:bg-white/[0.06] transition-all group"
            >
              <div className="flex items-center gap-3 mb-2">
                <bullet.icon size={18} className="text-[#0055aa]" />
                <h4 className="text-sm font-black text-white uppercase tracking-tight">{bullet.title}</h4>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">{bullet.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Central Hub Diagram */}
        <div className="relative w-[420px] h-[420px]">
          {/* Outer MasterCard Ring */}
          <motion.div
            variants={expandOut}
            className="absolute inset-0 rounded-full border-2 border-dashed border-[#FF5F00]/30"
            style={{
              boxShadow: "0 0 60px rgba(255, 95, 0, 0.1), inset 0 0 60px rgba(255, 95, 0, 0.05)",
            }}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
              className="absolute inset-0"
            >
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-black border border-[#FF5F00]/50 rounded-full">
                <span className="text-[8px] font-black text-[#FF5F00] tracking-widest uppercase">
                  MasterCard Network
                </span>
              </div>
            </motion.div>
          </motion.div>

          {/* Inner Ring */}
          <motion.div
            variants={expandOut}
            className="absolute inset-8 rounded-full border border-white/10"
          />

          {/* Connection Lines & Nodes */}
          {nodes.map((node, idx) => {
            const radius = 150;
            const angleRad = (node.angle * Math.PI) / 180;
            const x = Math.cos(angleRad) * radius;
            const y = Math.sin(angleRad) * radius;

            return (
              <motion.div
                key={node.title}
                variants={scaleIn}
                className="absolute"
                style={{
                  left: `calc(50% + ${x}px - 40px)`,
                  top: `calc(50% + ${y}px - 40px)`,
                }}
              >
                {/* Connection Line */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.8 + idx * 0.1, duration: 0.5 }}
                  className="absolute w-16 h-px bg-gradient-to-r from-white/20 to-transparent"
                  style={{
                    left: "50%",
                    top: "50%",
                    transformOrigin: node.angle > 90 && node.angle < 270 ? "right" : "left",
                    transform: `rotate(${node.angle + 180}deg)`,
                  }}
                />

                {/* Node */}
                <div className="relative w-20 h-20 group cursor-pointer">
                  <div
                    className="absolute inset-0 rounded-2xl bg-black border border-white/20 flex flex-col items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:border-white/40"
                    style={{ boxShadow: `0 0 30px ${node.color}20` }}
                  >
                    <node.icon size={24} style={{ color: node.color }} />
                  </div>
                  <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 text-center whitespace-nowrap">
                    <p className="text-[10px] font-black text-white uppercase tracking-tight">
                      {node.title}
                    </p>
                    <p className="text-[8px] text-slate-500">{node.subtitle}</p>
                  </div>
                </div>
              </motion.div>
            );
          })}

          {/* Central Identity Orb */}
          <motion.div
            variants={scaleIn}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          >
            {/* Pulse rings */}
            <motion.div
              animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeOut" }}
              className="absolute inset-0 rounded-full bg-[#0055aa]/20"
              style={{ width: 120, height: 120, marginLeft: -60, marginTop: -60 }}
            />
            <motion.div
              animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0, 0.3] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeOut", delay: 0.5 }}
              className="absolute inset-0 rounded-full bg-[#0055aa]/30"
              style={{ width: 100, height: 100, marginLeft: -50, marginTop: -50 }}
            />

            {/* Core Orb */}
            <div
              className="relative w-24 h-24 rounded-full flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, #0055aa 0%, #003366 100%)",
                boxShadow: "0 0 60px rgba(0, 85, 170, 0.5), inset 0 0 30px rgba(255, 255, 255, 0.1)",
              }}
            >
              <div className="text-center">
                <Fingerprint size={28} className="text-white mx-auto mb-1" />
                <span className="text-[8px] font-black text-white/80 uppercase tracking-wider">
                  VNeID
                </span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Bullet */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 space-y-6 w-64">
          {bullets.filter(b => b.position === "right").map((bullet) => (
            <motion.div
              key={bullet.title}
              variants={fadeUp}
              className="p-5 bg-white/[0.03] border border-white/10 rounded-2xl hover:bg-white/[0.06] transition-all group"
            >
              <div className="flex items-center gap-3 mb-2">
                <bullet.icon size={18} className="text-[#FF5F00]" />
                <h4 className="text-sm font-black text-white uppercase tracking-tight">{bullet.title}</h4>
              </div>
              <p className="text-xs text-slate-500 leading-relaxed">{bullet.desc}</p>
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
          <p className="text-2xl font-black text-white italic tracking-tight">
            "One Identity. One Ecosystem.{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0055aa] via-[#FF5F00] to-[#F79E1B]">
              Infinite Possibilities.
            </span>
            "
          </p>
          <p className="text-sm text-slate-500 mt-2">
            We don't just process payments — we verify lives.
          </p>
        </div>
      </motion.div>
    </SlideTemplate>
  );
}
