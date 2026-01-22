"use client";

import { motion } from "framer-motion";
import {
  Handshake,
  CreditCard,
  PieChart,
  TrendingUp,
  Building2,
  ShieldCheck,
  Globe,
  Wallet,
  Database,
  Zap,
} from "lucide-react";
import SlideTemplate from "../SlideTemplate";

const stagger = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const springIn = {
  hidden: { opacity: 0, scale: 0.8, y: 30 },
  show: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { type: "spring" as const, stiffness: 200, damping: 20 },
  },
};

const mergeLeft = {
  hidden: { opacity: 0, x: -60 },
  show: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" as const } },
};

const mergeRight = {
  hidden: { opacity: 0, x: 60 },
  show: { opacity: 1, x: 0, transition: { duration: 0.8, ease: "easeOut" as const } },
};

const partnershipPillars = [
  {
    icon: CreditCard,
    title: "Co-branded Issuance",
    desc: "Digital & Physical 'Citizen Cards' integrated with National ID (VNeID) for seamless identity-linked payments.",
    color: "#0055aa",
  },
  {
    icon: Globe,
    title: "Acceptance Network",
    desc: "Converting 10,000+ service points (Kiosks, Hospitals, Metro) into MasterCard-enabled acceptance zones.",
    color: "#FF5F00",
  },
  {
    icon: PieChart,
    title: "Data Insights",
    desc: "Leveraging high-frequency transaction data from essential services for market insights & financial innovation.",
    color: "#EB001B",
  },
  {
    icon: TrendingUp,
    title: "Shared Revenue",
    desc: "Sustainable transaction-based business models through MDR, subscriptions, and value-added services.",
    color: "#F79E1B",
  },
];

export default function Slide8() {
  return (
    <SlideTemplate id="slide-8">
      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[400px] h-[400px] bg-[#0055aa]/10 blur-[120px] rounded-full" />
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[400px] h-[400px] bg-[#FF5F00]/10 blur-[120px] rounded-full" />
      </div>

      {/* Header */}
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="relative z-10"
      >
        <motion.div variants={fadeIn} className="flex items-center gap-4 mb-4">
          <Handshake size={18} className="text-[#FF5F00]" />
          <span className="text-[10px] font-black text-[#FF5F00] tracking-[0.4em] uppercase">
            Partnership Framework
          </span>
        </motion.div>

        <motion.h2 variants={fadeIn} className="text-5xl font-black text-white mb-3 tracking-tighter uppercase italic">
          Strategic Synergy
        </motion.h2>

        <motion.p variants={fadeIn} className="text-lg text-slate-400 font-light max-w-3xl">
          GoTRUST x MasterCard Partnership Models — Architecting a Mutually Beneficial Ecosystem for Scale and Innovation
        </motion.p>
      </motion.div>

      {/* Main Content */}
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="relative z-10 flex-1 flex flex-col items-center justify-center mt-4"
      >
        {/* Synergy Diagram */}
        <div className="relative w-full max-w-3xl h-64 mb-8">
          {/* Left Circle - GoTRUST */}
          <motion.div
            variants={mergeLeft}
            className="absolute left-0 top-1/2 -translate-y-1/2 w-56 h-56"
          >
            <div
              className="absolute inset-0 rounded-full border-2 border-[#0055aa]/40 bg-gradient-to-br from-[#0055aa]/20 to-transparent backdrop-blur-sm"
              style={{ boxShadow: "0 0 60px rgba(0, 85, 170, 0.2)" }}
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#0055aa] to-[#003366] flex items-center justify-center mb-3 shadow-lg">
                <span className="text-white font-black text-xl">G</span>
              </div>
              <span className="text-sm font-black text-[#0055aa] uppercase tracking-tight mb-3">
                GoTRUST
              </span>
              <div className="space-y-1.5 text-center">
                <div className="flex items-center gap-2 text-[10px] text-white/60">
                  <Building2 size={12} /> Local Infrastructure
                </div>
                <div className="flex items-center gap-2 text-[10px] text-white/60">
                  <ShieldCheck size={12} /> VNeID Identity
                </div>
                <div className="flex items-center gap-2 text-[10px] text-white/60">
                  <Database size={12} /> Gov Alignment
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Circle - MasterCard */}
          <motion.div
            variants={mergeRight}
            className="absolute right-0 top-1/2 -translate-y-1/2 w-56 h-56"
          >
            <div
              className="absolute inset-0 rounded-full border-2 border-[#FF5F00]/40 bg-gradient-to-bl from-[#FF5F00]/20 to-transparent backdrop-blur-sm"
              style={{ boxShadow: "0 0 60px rgba(255, 95, 0, 0.2)" }}
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6">
              <div className="relative w-14 h-10 mb-3">
                <div className="absolute left-0 w-10 h-10 rounded-full bg-[#EB001B]" />
                <div className="absolute right-0 w-10 h-10 rounded-full bg-[#F79E1B] opacity-90" />
              </div>
              <span className="text-sm font-black text-white uppercase tracking-tight mb-3">
                MasterCard
              </span>
              <div className="space-y-1.5 text-center">
                <div className="flex items-center gap-2 text-[10px] text-white/60">
                  <Globe size={12} /> Global Rails
                </div>
                <div className="flex items-center gap-2 text-[10px] text-white/60">
                  <CreditCard size={12} /> Payment Standards
                </div>
                <div className="flex items-center gap-2 text-[10px] text-white/60">
                  <Wallet size={12} /> Financial Products
                </div>
              </div>
            </div>
          </motion.div>

          {/* Center Value Zone */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 0.5, type: "spring" }}
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10"
          >
            <motion.div
              animate={{
                boxShadow: [
                  "0 0 30px rgba(255, 95, 0, 0.3)",
                  "0 0 50px rgba(255, 95, 0, 0.5)",
                  "0 0 30px rgba(255, 95, 0, 0.3)",
                ],
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-36 h-36 rounded-full bg-gradient-to-br from-[#0055aa]/30 via-black to-[#FF5F00]/30 border-2 border-white/20 backdrop-blur-xl flex flex-col items-center justify-center"
            >
              <Zap size={24} className="text-[#F79E1B] mb-2" />
              <span className="text-[10px] font-black text-white uppercase tracking-widest mb-2">
                Value Zone
              </span>
              <div className="flex gap-3 text-[9px] text-white/70">
                <span>Revenue</span>
                <span>•</span>
                <span>Scale</span>
                <span>•</span>
                <span>Data</span>
              </div>
            </motion.div>
          </motion.div>

          {/* Connection Lines */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="absolute top-1/2 left-[200px] w-[calc(50%-200px)] h-0.5 bg-gradient-to-r from-[#0055aa]/50 to-transparent origin-left"
          />
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
            className="absolute top-1/2 right-[200px] w-[calc(50%-200px)] h-0.5 bg-gradient-to-l from-[#FF5F00]/50 to-transparent origin-right"
          />
        </div>

        {/* Key Message - 1+1 > 2 */}
        <motion.div
          variants={fadeIn}
          className="mb-6 text-center"
        >
          <p className="text-3xl font-black text-white italic tracking-tight">
            "1 + 1 {">"}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0055aa] via-white to-[#FF5F00]">
              {" "}2
            </span>
            "
          </p>
          <p className="text-xs text-slate-500 mt-1">
            Local Infrastructure × Global Standards = Exponential Value
          </p>
        </motion.div>

        {/* Partnership Pillars - 4 Cards */}
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-4 gap-4 w-full"
        >
          {partnershipPillars.map((pillar) => (
            <motion.div
              key={pillar.title}
              variants={springIn}
              className="group relative p-5 rounded-2xl border border-white/10 overflow-hidden hover:border-white/20 transition-all duration-300"
              style={{
                background: "linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%)",
              }}
            >
              {/* Glassmorphism effect */}
              <div className="absolute inset-0 bg-gradient-to-b from-white/[0.05] to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              
              {/* Top accent */}
              <div
                className="absolute top-0 left-0 right-0 h-0.5 opacity-60"
                style={{ background: `linear-gradient(to right, ${pillar.color}, transparent)` }}
              />

              <div className="relative z-10">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 border border-white/10 bg-black group-hover:scale-110 transition-transform"
                  style={{ boxShadow: `0 0 20px ${pillar.color}20` }}
                >
                  <pillar.icon size={20} style={{ color: pillar.color }} />
                </div>

                <h4 className="text-sm font-black text-white uppercase tracking-tight mb-2">
                  {pillar.title}
                </h4>
                <p className="text-[10px] text-slate-500 leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Footer */}
      <motion.div
        variants={fadeIn}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="relative z-10 mt-auto"
      >
        <div className="flex items-center justify-between p-5 bg-gradient-to-r from-[#0055aa]/10 via-transparent to-[#FF5F00]/10 border border-white/10 rounded-2xl">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#0055aa] flex items-center justify-center">
                <span className="text-white font-black">G</span>
              </div>
              <span className="text-white/30 text-2xl font-light">×</span>
              <div className="relative w-10 h-6">
                <div className="absolute left-0 w-6 h-6 rounded-full bg-[#EB001B]" />
                <div className="absolute right-0 w-6 h-6 rounded-full bg-[#F79E1B] opacity-90" />
              </div>
            </div>
            <div className="w-px h-8 bg-white/10 mx-2" />
            <p className="text-sm font-black text-white uppercase tracking-wider">
              Strategic Alignment for a Cashless Vietnam
            </p>
          </div>

          <div className="flex items-center gap-6 text-[10px] font-black text-slate-500 uppercase tracking-[0.2em]">
            <span>Co-branded Ecosystem</span>
            <span className="text-white/20">•</span>
            <span>Payment Hub Network</span>
            <span className="text-white/20">•</span>
            <span>Security Gateway</span>
          </div>
        </div>
      </motion.div>
    </SlideTemplate>
  );
}
