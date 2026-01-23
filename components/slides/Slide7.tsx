"use client";

import { motion } from "framer-motion";
import {
  HeartPulse,
  GraduationCap,
  Users,
  Landmark,
  Wallet,
  TrendingUp,
  ArrowRight,
  Droplets,
  CreditCard,
  Sparkles,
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

const pulseToCenter = {
  hidden: { opacity: 0, scale: 0.8 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: "easeOut" as const } },
};

const pillars = [
  {
    icon: Droplets,
    title: "V-BLOOD Network",
    subtitle: "National Blood Management",
    desc: "Connecting 1.5M+ annual blood donations to digital benefits and financial identities.",
    stat: "1.5M+",
    statLabel: "Annual Donations",
    color: "#EB001B",
  },
  {
    icon: HeartPulse,
    title: "Healthcare Access",
    subtitle: "MediPay Integration",
    desc: "Digital payment rails for essential medical expenses regardless of banking history.",
    stat: "395,931",
    statLabel: "MediPay Users",
    color: "#FF5F00",
  },
  {
    icon: GraduationCap,
    title: "Education Finance",
    subtitle: "EduPay Platform",
    desc: "Streamlining tuition payments and scholarship disbursements for families nationwide.",
    stat: "63,012",
    statLabel: "EduPay Users",
    color: "#0055aa",
  },
  {
    icon: Landmark,
    title: "Citizen Stations",
    subtitle: "Physical Infrastructure",
    desc: "Bringing digital finance to rural and underserved urban areas through trusted touchpoints.",
    stat: "1000+",
    statLabel: "Kiosk Network",
    color: "#F79E1B",
  },
  {
    icon: Wallet,
    title: "Public Services",
    subtitle: "Social Welfare & Utilities",
    desc: "Access to government services, social insurance, bill payments, and financial support for all citizens.",
    stat: "Nationwide",
    statLabel: "Coverage",
    color: "#00b894",
  },
  {
    icon: TrendingUp,
    title: "Public Transit",
    subtitle: "Smart Mobility",
    desc: "Integrated digital payments and identity for metro, bus, and urban mobility systems.",
    stat: "Multi-city",
    statLabel: "Deployment",
    color: "#6c5ce7",
  },
];

const growthData = [
  { year: "2024", users: "16,188", height: 10 },
  { year: "2025", users: "480,382", height: 50 },
  { year: "2026", users: "1,000,000+", height: 85, highlight: true },
];

export default function Slide7() {
  return (
    <SlideTemplate id="slide-7">
      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-[#0055aa]/5 blur-[150px] rounded-full" />
        <div className="absolute bottom-0 right-1/3 w-[400px] h-[400px] bg-[#FF5F00]/5 blur-[120px] rounded-full" />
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
          <Users size={18} className="text-[#F79E1B]" />
          <span className="text-xs font-black text-[#F79E1B] tracking-[0.4em] uppercase">
            Social Impact Strategy
          </span>
        </motion.div>

        <motion.h2 variants={fadeIn} className="text-6xl font-black text-white mb-3 tracking-tighter uppercase">
          Financial Inclusion
        </motion.h2>

        <motion.p variants={fadeIn} className="text-xl text-slate-300 font-light max-w-3xl">
          Empowering the Unbanked via Public Services — Turning Essential Daily Services into Gateways for Digital Finance
        </motion.p>
      </motion.div>

      {/* Main Content */}
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="relative z-10 flex-1 grid grid-cols-3 gap-8 items-start mt-6"
      >
        {/* Left: Pillars (2 columns) */}
        <div className="col-span-2 grid grid-cols-2 gap-4">
          {pillars.map((pillar, idx) => (
            <motion.div
              key={pillar.title}
              variants={pulseToCenter}
              className="group relative p-5 bg-white/[0.02] border border-white/5 rounded-2xl hover:bg-white/[0.05] hover:border-white/15 transition-all duration-300 overflow-hidden h-[168px] min-h-[168px]"
            >
              {/* Pulse effect on hover */}
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                whileHover={{ scale: 2, opacity: 0.1 }}
                className="absolute top-4 left-4 w-12 h-12 rounded-full"
                style={{ backgroundColor: pillar.color }}
              />

              <div className="relative z-10">
                <div className="flex items-start justify-between mb-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center border border-white/10 bg-black group-hover:scale-110 transition-transform"
                    style={{ boxShadow: `0 0 16px ${pillar.color}20` }}
                  >
                    <pillar.icon size={18} style={{ color: pillar.color }} />
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-black" style={{ color: pillar.color }}>
                      {pillar.stat}
                    </p>
                    <p className="text-[10px] text-slate-400 uppercase tracking-wider">
                      {pillar.statLabel}
                    </p>
                  </div>
                </div>

                <h4 className="text-sm font-black text-white uppercase tracking-tight mb-0.5">
                  {pillar.title}
                </h4>
                <p className="text-sm text-slate-400 mb-1">{pillar.subtitle}</p>
                <p className="text-sm text-slate-300 leading-snug">{pillar.desc}</p>
              </div>

              {/* Arrow to center */}
              <motion.div
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="absolute bottom-4 right-4"
              >
                <ArrowRight size={14} className="text-white/20" />
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Right: Conversion Funnel + Growth */}
        <div className="space-y-6">
          {/* Conversion Funnel */}
          <motion.div
            variants={fadeIn}
            className="p-6 bg-white/[0.02] border border-white/10 rounded-2xl"
          >
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mb-4 text-center">
              Inclusion Funnel
            </p>

            {/* Funnel Visualization */}
            <div className="relative flex flex-col items-center gap-3">
              {/* Top: Essential Services */}
              <div className="w-full p-3 bg-white/[0.03] border border-white/10 rounded-xl">
                <div className="flex items-center justify-center gap-4">
                  <Droplets size={16} className="text-[#EB001B]" />
                  <HeartPulse size={16} className="text-[#FF5F00]" />
                  <GraduationCap size={16} className="text-[#0055aa]" />
                  <Landmark size={16} className="text-[#F79E1B]" />
                  <Wallet size={16} className="text-[#00b894]" />
                  <TrendingUp size={16} className="text-[#6c5ce7]" />
                </div>
                <p className="text-[9px] text-slate-500 text-center mt-2 uppercase tracking-wider">
                  Essential Services Entry
                </p>
              </div>

              {/* Arrow */}
              <motion.div
                animate={{ y: [0, 3, 0] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                <ArrowRight size={16} className="text-[#FF5F00] rotate-90" />
              </motion.div>

              {/* Middle: Digital Identity */}
              <div className="w-4/5 p-3 bg-gradient-to-r from-[#0055aa]/10 to-[#0055aa]/5 border border-[#0055aa]/30 rounded-xl">
                <div className="flex items-center justify-center gap-2">
                  <Wallet size={16} className="text-[#0055aa]" />
                  <span className="text-sm font-bold text-white">Digital Identity</span>
                </div>
              </div>

              {/* Arrow */}
              <motion.div
                animate={{ y: [0, 3, 0] }}
                transition={{ duration: 1, repeat: Infinity, delay: 0.3 }}
              >
                <ArrowRight size={16} className="text-[#FF5F00] rotate-90" />
              </motion.div>

              {/* Bottom: MasterCard User */}
              <motion.div
                animate={{
                  boxShadow: [
                    "0 0 10px rgba(255,95,0,0.2)",
                    "0 0 25px rgba(255,95,0,0.4)",
                    "0 0 10px rgba(255,95,0,0.2)",
                  ],
                }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-3/5 p-4 bg-gradient-to-r from-[#EB001B]/10 via-[#FF5F00]/10 to-[#F79E1B]/10 border border-[#FF5F00]/40 rounded-xl"
              >
                <div className="flex items-center justify-center gap-2">
                  <div className="relative w-6 h-4">
                    <div className="absolute left-0 w-4 h-4 rounded-full bg-[#EB001B]" />
                    <div className="absolute right-0 w-4 h-4 rounded-full bg-[#F79E1B] opacity-90" />
                  </div>
                  <span className="text-sm font-black text-white uppercase">Digital Citizen</span>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Growth Chart */}
          <motion.div
            variants={fadeIn}
            className="p-5 bg-white/[0.02] border border-white/10 rounded-2xl h-full min-h-[220px] flex flex-col justify-center"
          >
            <div className="flex items-center justify-between mb-4">
              <p className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">
                User Growth Projection
              </p>
              <TrendingUp size={14} className="text-green-500" />
            </div>

            <div className="flex items-end justify-between gap-3 h-24">
              {growthData.map((data, idx) => (
                <motion.div
                  key={data.year}
                  initial={{ height: 0 }}
                  whileInView={{ height: `${data.height}%` }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + idx * 0.2, duration: 0.6 }}
                  className="flex-1 flex flex-col items-center"
                >
                  <div
                    className={`w-full rounded-t-lg ${
                      data.highlight
                        ? "bg-gradient-to-t from-[#FF5F00] to-[#F79E1B]"
                        : "bg-white/10"
                    }`}
                    style={{ height: "100%" }}
                  />
                  <p
                    className={`text-sm font-black mt-2 ${
                      data.highlight ? "text-[#FF5F00]" : "text-white/70"
                    }`}
                  >
                    {data.users}
                  </p>
                  <p className="text-[10px] text-slate-400">{data.year}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Footer: Strategic Value + Key Message */}
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="relative z-10 mt-auto"
      >
        <div className="p-6 bg-white/[0.02] border border-white/10 rounded-2xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 flex-1">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#FF5F00]/20 to-[#F79E1B]/20 flex items-center justify-center border border-[#FF5F00]/30">
                <Sparkles size={24} className="text-[#F79E1B]" />
              </div>
              <div>
                <p className="text-lg font-black text-white italic">
                  "Converting social welfare into digital empowerment"
                </p>
                <p className="text-sm text-slate-300 mt-1">
                  Bringing the next{" "}
                  <span className="text-[#FF5F00] font-bold">50 million</span> Vietnamese citizens into the MasterCard ecosystem.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-6 pl-6 border-l border-white/10">
              <div className="text-center">
                <p className="text-xs text-slate-400 uppercase tracking-widest mb-1">
                  Strategic Value
                </p>
                <p className="text-sm font-black text-[#0055aa]">
                  Mass Acquisition
                </p>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#EB001B]/10 to-[#FF5F00]/10 border border-[#FF5F00]/30 rounded-full">
                <CreditCard size={14} className="text-[#FF5F00]" />
                <span className="text-xs font-black text-white uppercase tracking-wider">
                  Underbanked → Digital
                </span>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </SlideTemplate>
  );
}
