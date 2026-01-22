"use client";

import { motion } from "framer-motion";
import {
  ShoppingCart,
  Store,
  TrendingDown,
  Stethoscope,
  Building2,
  Train,
  Zap,
  Users,
  Activity,
  ArrowRight,
} from "lucide-react";
import SlideTemplate from "../SlideTemplate";

const stagger = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" as const } },
};

const glowIn = {
  hidden: { opacity: 0, scale: 0.95 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.8, ease: "easeOut" as const },
  },
};

const blueOceanItems = [
  {
    icon: Stethoscope,
    title: "Healthcare (MediPay)",
    desc: "Seamless hospital fee payments with 3-second biometric checkout.",
    color: "#EB001B",
    stat: "5.5M+",
    statLabel: "Monthly Transactions",
  },
  {
    icon: Building2,
    title: "Public Services",
    desc: "Digital Citizen Stations serving 100M+ citizens nationwide.",
    color: "#FF5F00",
    stat: "10,000+",
    statLabel: "Kiosk Network",
  },
  {
    icon: Train,
    title: "Smart Transit",
    desc: "Biometric checkout for Metro stations & Airport terminals.",
    color: "#F79E1B",
    stat: "24/7",
    statLabel: "Always-On Access",
  },
];

export default function Slide2() {
  return (
    <SlideTemplate id="slide-2">
      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/5 blur-[120px] rounded-full" />
        <div className="absolute -right-20 top-20 h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle_at_center,rgba(255,95,0,0.1),transparent_60%)] blur-3xl" />
      </div>

      {/* Header */}
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="relative z-10"
      >
        <motion.div variants={fadeUp} className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-5xl font-black text-white mb-4 tracking-tighter uppercase">
              Market Opportunity
            </h2>
            <div className="h-1 w-32 bg-gradient-to-r from-[#FF5F00] to-transparent rounded-full" />
          </div>
          <div className="bg-white/5 px-6 py-2 rounded-full border border-white/10">
            <span className="text-[10px] font-black text-[#F79E1B] tracking-[0.3em] uppercase italic">
              Social Infra Gap Analysis
            </span>
          </div>
        </motion.div>

        <motion.p variants={fadeUp} className="text-lg text-slate-400 max-w-3xl font-light leading-relaxed mb-2">
          The Untapped Social Infrastructure — A{" "}
          <span className="text-white font-semibold">multi-billion dollar</span> opportunity
          in high-frequency essential daily transactions.
        </motion.p>
      </motion.div>

      {/* Two Column Comparison */}
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="relative z-10 grid grid-cols-2 gap-8 mt-8"
      >
        {/* Left Column - Red Ocean (Saturated) */}
        <motion.div
          variants={fadeUp}
          className="relative p-8 bg-white/[0.02] border border-white/5 rounded-[2.5rem] overflow-hidden"
        >
          {/* Grayed overlay effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-red-900/10 to-transparent opacity-50" />
          
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-3 h-3 rounded-full bg-red-500/50" />
              <span className="text-xs font-black text-red-400/70 uppercase tracking-[0.2em]">
                Red Ocean
              </span>
            </div>

            <h3 className="text-2xl font-black text-white/40 mb-6 uppercase tracking-tight">
              Retail & E-commerce
            </h3>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                { icon: ShoppingCart, label: "E-commerce" },
                { icon: Store, label: "Retail POS" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="p-4 bg-white/[0.02] border border-white/5 rounded-2xl flex flex-col items-center gap-3 opacity-50"
                >
                  <item.icon size={28} className="text-slate-600" />
                  <span className="text-xs text-slate-600 font-semibold uppercase tracking-wide">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <TrendingDown size={18} className="text-red-500/60" />
                <span className="text-sm text-slate-500">High Competition</span>
              </div>
              <div className="flex items-center gap-3">
                <Activity size={18} className="text-red-500/60" />
                <span className="text-sm text-slate-500">Saturated Growth (~90% Digital)</span>
              </div>
            </div>

            <div className="mt-8 p-4 bg-red-500/5 border border-red-500/10 rounded-2xl">
              <p className="text-xs text-slate-500 leading-relaxed">
                Traditional payment players are fighting for marginal gains in an already digitized market.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right Column - Blue Ocean (Opportunity) */}
        <motion.div
          variants={glowIn}
          className="relative p-8 bg-gradient-to-br from-white/[0.05] to-white/[0.02] border border-white/10 rounded-[2.5rem] overflow-hidden group"
        >
          {/* Glow effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-transparent to-orange-500/10 opacity-60" />
          <div className="absolute -top-20 -right-20 w-40 h-40 bg-[#FF5F00]/20 blur-[80px] rounded-full group-hover:bg-[#FF5F00]/30 transition-all duration-700" />
          
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-3 h-3 rounded-full bg-[#0055aa] animate-pulse" />
              <span className="text-xs font-black text-[#0055aa] uppercase tracking-[0.2em]">
                Blue Ocean
              </span>
              <Zap size={14} className="text-[#F79E1B] ml-2" />
            </div>

            <h3 className="text-2xl font-black text-white mb-6 uppercase tracking-tight">
              Social Infrastructure
            </h3>

            <div className="space-y-4">
              {blueOceanItems.map((item) => (
                <div
                  key={item.title}
                  className="p-4 bg-white/[0.03] border border-white/10 rounded-2xl flex items-start gap-4 hover:bg-white/[0.06] hover:border-white/20 transition-all duration-300 cursor-pointer group/item"
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center border border-white/10 bg-black shrink-0 group-hover/item:scale-110 transition-transform"
                    style={{ boxShadow: `0 0 20px ${item.color}20` }}
                  >
                    <item.icon size={22} style={{ color: item.color }} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="text-sm font-black text-white uppercase tracking-tight italic">
                        {item.title}
                      </h4>
                      <div className="text-right">
                        <span className="text-sm font-black" style={{ color: item.color }}>
                          {item.stat}
                        </span>
                      </div>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-gradient-to-r from-[#0055aa]/10 via-[#FF5F00]/10 to-[#EB001B]/10 border border-white/10 rounded-2xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] text-slate-500 uppercase tracking-widest mb-1">
                    Digitization Level
                  </p>
                  <p className="text-white font-black text-lg">&lt;20%</p>
                </div>
                <ArrowRight size={20} className="text-[#FF5F00]" />
                <div className="text-right">
                  <p className="text-[10px] text-slate-500 uppercase tracking-widest mb-1">
                    GTV Potential
                  </p>
                  <p className="text-[#F79E1B] font-black text-lg">$12B+</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Footer Insight */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="relative z-10 mt-8"
      >
        <div className="p-6 bg-white/[0.03] border-l-4 border-[#FF5F00] rounded-r-2xl">
          <div className="flex items-center gap-4">
            <Users size={24} className="text-[#FF5F00]" />
            <div>
              <p className="text-white font-black text-lg italic">
                "Beyond Retail: Capturing the Essential Daily Life Transactions"
              </p>
              <p className="text-slate-500 text-sm mt-1">
                GoTRUST unlocks the high-frequency daily life of 100 million citizens, 
                turning essential services into a global payment network.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </SlideTemplate>
  );
}
