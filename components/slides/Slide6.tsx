"use client";

import { motion } from "framer-motion";
import {
  ShieldCheck,
  Cpu,
  Fingerprint,
  Lock,
  Database,
  CreditCard,
  ScanFace,
  CheckCircle2,
  Zap,
} from "lucide-react";
import SlideTemplate from "../SlideTemplate";

const stagger = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.2 },
  },
};

const fadeInRight = {
  hidden: { opacity: 0, x: 40 },
  show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const layerReveal = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: "easeOut" as const } },
};

const techBullets = [
  {
    icon: ShieldCheck,
    title: "Government-Grade eKYC",
    desc: "Native integration with the National Population Database for 100% identity accuracy and real-time verification.",
    color: "#0055aa",
  },
  {
    icon: ScanFace,
    title: "Multi-modal Biometrics",
    desc: "Face and palm authentication (in partnership with Qualcomm, Telpo) deployed at Metro, Van Don Airport, and residential buildings in Ho Chi Minh City.",
    color: "#00d4ff",
  },
  {
    icon: Lock,
    title: "Digital Signing via eID & Biometrics",
    desc: "Enable digital signatures through biometric and ID-based authentication for secure transactions.",
    color: "#EB001B",
  },
  {
    icon: CheckCircle2,
    title: "National Security & PCI-DSS",
    desc: "Compliant with Vietnam's national security standards; PCI-DSS certification in progress.",
    color: "#F79E1B",
  },
];

const stackLayers = [
  {
    label: "MasterCard Payment Rail",
    sublabel: "Global Transaction Network",
    color: "from-[#EB001B] to-[#FF5F00]",
    borderColor: "border-[#FF5F00]/50",
    icon: CreditCard,
    glow: "shadow-[0_0_40px_rgba(255,95,0,0.3)]",
  },
  {
    label: "Biometric Verification",
    sublabel: "Face Recognition & Fingerprint",
    color: "from-cyan-500 to-cyan-400",
    borderColor: "border-cyan-400/50",
    icon: Fingerprint,
    glow: "shadow-[0_0_40px_rgba(0,212,255,0.3)]",
    scanning: true,
  },
  {
    label: "VNeID & Chip-ID Auth",
    sublabel: "Digital Identity Layer",
    color: "from-[#0055aa] to-[#0077cc]",
    borderColor: "border-[#0055aa]/50",
    icon: ShieldCheck,
    glow: "shadow-[0_0_40px_rgba(0,85,170,0.3)]",
  },
  {
    label: "National Population Database",
    sublabel: "Government Data Foundation",
    color: "from-slate-600 to-slate-500",
    borderColor: "border-slate-500/50",
    icon: Database,
    glow: "shadow-[0_0_20px_rgba(100,116,139,0.2)]",
  },
];

export default function Slide6() {
  return (
    <SlideTemplate id="slide-6">
      {/* Background Effects - Circuit Pattern */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Circuit board pattern overlay */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(255,255,255,0.1) 1px, transparent 1px)
            `,
            backgroundSize: "40px 40px",
          }}
        />
        <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/5 blur-[150px] rounded-full" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-[#0055aa]/10 blur-[120px] rounded-full" />
      </div>

      {/* Header */}
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="relative z-10"
      >
        <motion.div variants={fadeInRight} className="flex items-center gap-4 mb-4">
          <div className="flex items-center gap-3">
            <Cpu size={18} className="text-cyan-400" />
            <span className="text-xs font-black text-cyan-400 tracking-[0.4em] uppercase">
              Security Architecture
            </span>
          </div>
        </motion.div>

        <motion.h2 variants={fadeInRight} className="text-6xl font-black text-white mb-3 tracking-tighter uppercase">
          Technology Core
        </motion.h2>

        <motion.p variants={fadeInRight} className="text-xl text-slate-300 font-light max-w-2xl">
          National Digital ID & Biometric Trust — Establishing Ironclad Trust through Government-Verified Identity
        </motion.p>
      </motion.div>

      {/* Main Content: 2-Column Layout */}
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="relative z-10 flex-1 grid grid-cols-2 gap-12 items-center mt-6"
      >
        {/* Left Column: Security Stack Visualization */}
        <motion.div variants={layerReveal} className="relative">
          <div className="relative perspective-[1000px]">
            {/* Stack Container */}
            <div className="relative flex flex-col gap-3">
              {stackLayers.map((layer, idx) => (
                <motion.div
                  key={layer.label}
                  initial={{ opacity: 0, y: 40, rotateX: -15 }}
                  whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + (stackLayers.length - 1 - idx) * 0.15, duration: 0.6 }}
                  className={`relative group`}
                >
                  {/* Layer Card */}
                  <div
                    className={`relative p-5 rounded-2xl border ${layer.borderColor} bg-gradient-to-r ${layer.color} bg-opacity-10 backdrop-blur-sm overflow-hidden transition-all duration-300 hover:scale-[1.02] ${layer.glow}`}
                    style={{
                      background: `linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%)`,
                    }}
                  >
                    {/* Gradient overlay */}
                    <div
                      className={`absolute inset-0 bg-gradient-to-r ${layer.color} opacity-10`}
                    />

                    {/* Scanning effect for Biometric layer */}
                    {layer.scanning && (
                      <motion.div
                        animate={{ x: ["-100%", "200%"] }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        className="absolute inset-y-0 w-20 bg-gradient-to-r from-transparent via-cyan-400/30 to-transparent"
                      />
                    )}

                    {/* Content */}
                    <div className="relative z-10 flex items-center gap-4">
                      <div
                        className={`w-12 h-12 rounded-xl bg-gradient-to-br ${layer.color} flex items-center justify-center shadow-lg`}
                      >
                        <layer.icon size={22} className="text-white" />
                      </div>
                      <div className="flex-1">
                        <h4 className="text-xl font-black text-white uppercase tracking-tight">
                          {layer.label}
                        </h4>
                        <p className="text-base text-white/70">{layer.sublabel}</p>
                      </div>
                      {idx === 0 && (
                        <div className="flex items-center gap-1">
                          <div className="relative w-6 h-4">
                            <div className="absolute left-0 w-4 h-4 rounded-full bg-[#EB001B]" />
                            <div className="absolute right-0 w-4 h-4 rounded-full bg-[#F79E1B] opacity-90" />
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Connection line to next layer */}
                    {idx < stackLayers.length - 1 && (
                      <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-px h-3 bg-gradient-to-b from-white/20 to-transparent" />
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Data Flow Arrow */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1.2 }}
              className="absolute -right-8 top-1/2 -translate-y-1/2 flex flex-col items-center gap-2"
            >
              <motion.div
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                <Zap size={20} className="text-cyan-400" />
              </motion.div>
              <span className="text-[10px] text-cyan-400/80 uppercase tracking-widest [writing-mode:vertical-lr] rotate-180">
                Data Flow
              </span>
            </motion.div>
          </div>

          {/* Trust Foundation Label */}
          <motion.div
            variants={layerReveal}
            className="mt-6 text-center"
          >
            <div className="inline-flex items-center gap-3 px-6 py-3 bg-white/[0.03] border border-white/10 rounded-full">
              <Lock size={14} className="text-[#F79E1B]" />
              <span className="text-xs font-black text-white/70 uppercase tracking-[0.3em]">
                Zero-Fraud Architecture
              </span>
            </div>
          </motion.div>
        </motion.div>

        {/* Right Column: Technical Bullet Points */}
        <div className="space-y-5">
          {techBullets.map((bullet, idx) => (
            <motion.div
              key={bullet.title}
              variants={fadeInRight}
              className="group flex gap-5 p-5 bg-white/[0.02] border border-white/5 rounded-2xl hover:bg-white/[0.05] hover:border-white/15 transition-all duration-300"
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center border border-white/10 bg-black shrink-0 group-hover:scale-110 transition-transform"
                style={{ boxShadow: `0 0 25px ${bullet.color}20` }}
              >
                <bullet.icon size={22} style={{ color: bullet.color }} />
              </div>
              <div>
                <h4 className="text-lg font-black text-white uppercase tracking-tight italic mb-2">
                  {bullet.title}
                </h4>
                <p className="text-lg text-slate-300 leading-relaxed">{bullet.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Footer Key Message */}
      <motion.div
        variants={fadeInRight}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="relative z-10 mt-auto"
      >
        <div className="p-6 bg-white/[0.02] border border-white/10 rounded-2xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/20 to-[#0055aa]/20 flex items-center justify-center border border-cyan-500/30">
                <ShieldCheck size={24} className="text-cyan-400" />
              </div>
              <div>
                <p className="text-xl font-black text-white italic">
                  "Bridging National Security with Global Financial Standards"
                </p>
                <p className="text-sm text-slate-300 mt-1">
                  Creating a zero-fraud payment environment for 100 million Vietnamese citizens.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-xs text-slate-400 uppercase tracking-widest">Compliance</p>
                <p className="text-base font-black text-[#F79E1B]">In Progress</p>
              </div>
              <div className="w-px h-10 bg-white/10" />
              <div className="text-right">
                <p className="text-xs text-slate-400 uppercase tracking-widest">Integration</p>
                <p className="text-base font-black text-cyan-400">Under Integration</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </SlideTemplate>
  );
}
