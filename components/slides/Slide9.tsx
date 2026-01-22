"use client";

import { motion } from "framer-motion";
import {
  ShieldCheck,
  Train,
  Stethoscope,
  Map,
  Building2,
  CheckCircle2,
  Award,
  Users,
  Plane,
  Droplets,
} from "lucide-react";
import SlideTemplate from "../SlideTemplate";

const stagger = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
};

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

const buildUp = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

const tractionPillars = [
  {
    icon: ShieldCheck,
    title: "National Security",
    subtitle: "Ministry of Public Security",
    desc: "Integrated with VNeID & National Population Database for comprehensive digital identity infrastructure.",
    stats: [
      { label: "VNeID Integration", value: "100%" },
      { label: "Compliance", value: "Gov-Grade" },
    ],
    color: "#0055aa",
    accentColor: "from-[#0055aa]/20 to-[#0055aa]/5",
  },
  {
    icon: Train,
    title: "Smart Transit",
    subtitle: "Metro & Aviation",
    desc: "Biometric check-in systems deployed for HCMC Metro Line 1 and Vân Đồn International Airport.",
    stats: [
      { label: "HCMC Metro", value: "Live" },
      { label: "Vân Đồn Airport", value: "Active" },
    ],
    color: "#FF5F00",
    accentColor: "from-[#FF5F00]/20 to-[#FF5F00]/5",
  },
  {
    icon: Stethoscope,
    title: "Healthcare & Social",
    subtitle: "National Health Systems",
    desc: "V-BLOOD NETWORK for national blood management and MediPay ecosystem across 50+ major hospitals.",
    stats: [
      { label: "Hospitals", value: "50+" },
      { label: "Monthly TXN", value: "5.5M" },
    ],
    color: "#EB001B",
    accentColor: "from-[#EB001B]/20 to-[#EB001B]/5",
  },
  {
    icon: Map,
    title: "Digital Tourism",
    subtitle: "HCMC Tourism Hub",
    desc: "Partnership with HCMC Department of Tourism and Police for comprehensive Digital Tourism infrastructure.",
    stats: [
      { label: "Coverage", value: "HCMC" },
      { label: "Status", value: "Scaling" },
    ],
    color: "#F79E1B",
    accentColor: "from-[#F79E1B]/20 to-[#F79E1B]/5",
  },
];

const partners = [
  { name: "Ministry of Public Security", icon: ShieldCheck },
  { name: "Ministry of Health", icon: Stethoscope },
  { name: "HCMC Metro", icon: Train },
  { name: "Vân Đồn Airport", icon: Plane },
  { name: "V-BLOOD Network", icon: Droplets },
  { name: "HCMC Tourism Dept", icon: Map },
];

export default function Slide9() {
  return (
    <SlideTemplate id="slide-9">
      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#0055aa]/5 blur-[150px] rounded-full" />
        <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-[#F79E1B]/5 blur-[120px] rounded-full" />
      </div>

      {/* Header */}
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="relative z-10"
      >
        <motion.div variants={fadeIn} className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-4">
            <Award size={18} className="text-[#F79E1B]" />
            <span className="text-[10px] font-black text-[#F79E1B] tracking-[0.4em] uppercase">
              Proven Track Record
            </span>
          </div>
          <div className="px-4 py-1.5 bg-green-500/10 border border-green-500/20 rounded-full">
            <span className="text-green-500 text-[10px] font-black uppercase tracking-[0.2em]">
              Government Compliance ✓
            </span>
          </div>
        </motion.div>

        <motion.h2 variants={fadeIn} className="text-5xl font-black text-white mb-3 tracking-tighter uppercase">
          Execution Excellence
        </motion.h2>

        <motion.p variants={fadeIn} className="text-lg text-slate-400 font-light max-w-3xl">
          Proven Traction & Government Alignment — Delivering National-Scale Infrastructure Projects Across Vietnam
        </motion.p>
      </motion.div>

      {/* Main Content */}
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="relative z-10 flex-1 grid grid-cols-2 gap-6 mt-6"
      >
        {/* Left: Traction Grid */}
        <div className="grid grid-cols-2 gap-4">
          {tractionPillars.map((pillar, idx) => (
            <motion.div
              key={pillar.title}
              variants={buildUp}
              className="group relative p-5 rounded-2xl border border-white/5 overflow-hidden hover:border-white/15 transition-all duration-300"
              style={{
                background: `linear-gradient(135deg, rgba(255,255,255,0.02) 0%, rgba(255,255,255,0.01) 100%)`,
              }}
            >
              {/* Gradient background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${pillar.accentColor} opacity-50`} />
              
              {/* Top accent line */}
              <div
                className="absolute top-0 left-0 right-0 h-0.5"
                style={{ background: `linear-gradient(to right, ${pillar.color}, transparent)` }}
              />

              <div className="relative z-10">
                <div className="flex items-start justify-between mb-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center border border-white/10 bg-black group-hover:scale-110 transition-transform"
                    style={{ boxShadow: `0 0 20px ${pillar.color}20` }}
                  >
                    <pillar.icon size={18} style={{ color: pillar.color }} />
                  </div>
                  <CheckCircle2 size={14} className="text-green-500" />
                </div>

                <h4 className="text-sm font-black text-white uppercase tracking-tight mb-0.5">
                  {pillar.title}
                </h4>
                <p className="text-[9px] text-slate-500 mb-2">{pillar.subtitle}</p>
                <p className="text-[10px] text-slate-400 leading-relaxed mb-3">
                  {pillar.desc}
                </p>

                {/* Stats */}
                <div className="flex gap-3">
                  {pillar.stats.map((stat) => (
                    <div key={stat.label} className="flex-1">
                      <p className="text-[8px] text-slate-600 uppercase tracking-wider">
                        {stat.label}
                      </p>
                      <p className="text-xs font-black" style={{ color: pillar.color }}>
                        {stat.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Right: Partners & Leadership */}
        <div className="flex flex-col gap-4">
          {/* Partners Grid */}
          <motion.div
            variants={fadeIn}
            className="p-5 bg-white/[0.02] border border-white/10 rounded-2xl flex-1"
          >
            <div className="flex items-center justify-between mb-4">
              <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em]">
                Strategic Partners
              </p>
              <Building2 size={14} className="text-slate-600" />
            </div>

            <div className="grid grid-cols-3 gap-3">
              {partners.map((partner) => (
                <div
                  key={partner.name}
                  className="p-3 bg-white/[0.02] border border-white/5 rounded-xl hover:bg-white/[0.05] hover:border-white/10 transition-all group cursor-pointer"
                >
                  <partner.icon
                    size={20}
                    className="text-slate-600 group-hover:text-white/60 transition-colors mb-2"
                  />
                  <p className="text-[9px] text-slate-500 group-hover:text-white/60 transition-colors leading-tight">
                    {partner.name}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-4 pt-4 border-t border-white/5 text-center">
              <p className="text-[9px] uppercase font-black tracking-[0.4em] text-slate-600">
                Trust & Reputation Built Over Years
              </p>
            </div>
          </motion.div>

          {/* Key Execution Stat */}
          <motion.div
            variants={fadeIn}
            className="p-5 bg-gradient-to-r from-[#0055aa]/10 via-transparent to-[#FF5F00]/10 border border-white/10 rounded-2xl"
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#F79E1B]/20 to-[#FF5F00]/20 flex items-center justify-center border border-[#F79E1B]/30">
                <Users size={24} className="text-[#F79E1B]" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-black text-white mb-1">
                  Trusted by Government Leaders
                </p>
                <p className="text-[10px] text-slate-500 leading-relaxed">
                  Ministry of Public Security and major municipal authorities rely on GoTRUST
                  for national digital transformation initiatives.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Leadership Highlight */}
          <motion.div
            variants={fadeIn}
            className="p-5 bg-white/[0.02] border border-white/10 rounded-2xl"
          >
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#0055aa] to-[#003366] flex items-center justify-center border-2 border-white/20 shadow-lg">
                <span className="text-white font-black text-lg">TB</span>
              </div>
              <div className="flex-1">
                <p className="text-sm font-black text-white">Trần Ngọc Bách</p>
                <p className="text-[10px] text-[#F79E1B] font-bold uppercase tracking-wider">
                  Chief Executive Officer
                </p>
                <p className="text-[10px] text-slate-500 mt-1">
                  GovTech & HealthTech expert with proven track record scaling technology solutions in Vietnam.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Footer Key Message */}
      <motion.div
        variants={fadeIn}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="relative z-10 mt-auto"
      >
        <div className="p-5 bg-white/[0.02] border border-white/10 rounded-2xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500/20 to-green-600/20 flex items-center justify-center border border-green-500/30">
                <CheckCircle2 size={22} className="text-green-500" />
              </div>
              <div>
                <p className="text-base font-black text-white italic">
                  "Proven Capability to Deploy Global Standards at National Scale"
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  We don't just envision the future — we build the infrastructure that powers it.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-[10px] text-slate-500 uppercase tracking-widest">Live Projects</p>
                <p className="text-lg font-black text-green-500">10+</p>
              </div>
              <div className="w-px h-10 bg-white/10" />
              <div className="text-right">
                <p className="text-[10px] text-slate-500 uppercase tracking-widest">Gov Partners</p>
                <p className="text-lg font-black text-[#0055aa]">6+</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </SlideTemplate>
  );
}
