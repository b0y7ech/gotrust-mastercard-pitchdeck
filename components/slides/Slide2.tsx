"use client";

import { motion } from "framer-motion";
import {
  ShoppingCart,
  Store,
  TrendingDown,
  Stethoscope,
  Building2,
  Train,
  GraduationCap,
  Zap,
  Users,
  Activity,
  ArrowRight,
} from "lucide-react";
import SlideTemplate from "../SlideTemplate";
import { ReactNode } from "react";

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

const linkStyle = "underline decoration-[#0055aa] underline-offset-2 hover:text-[#0055aa] transition-colors";

const blueOceanItems: { icon: typeof Stethoscope; title: string; desc: ReactNode; color: string; stat: string; statLabel: string }[] = [
  {
    icon: Stethoscope,
    title: "Healthcare (MediPay)",
    desc: (
      <>
        Seamless{" "}
        <a href="https://www.google.com/search?q=kiosk+medipay&udm=2" target="_blank" rel="noopener noreferrer" className={linkStyle}>
          hospital fee payments
        </a>{" "}
        with biometric checkout integrated with{" "}
        <a href="https://en.baochinhphu.vn/vneid-becomes-single-app-for-public-administrative-services-from-july-1-111240503171720316.htm" target="_blank" rel="noopener noreferrer" className={linkStyle}>
          VNeID
        </a>.
      </>
    ),
    color: "#EB001B",
    stat: "1,000+",
    statLabel: "Kiosks Deployed",
  },
  {
    icon: Building2,
    title: "Public Services",
    desc: (
      <>
        <a href="https://www.google.com/search?udm=2&q=tr%E1%BA%A1m+c%C3%B4ng+d%C3%A2n+s%E1%BB%91" target="_blank" rel="noopener noreferrer" className={linkStyle}>
          Digital Citizen Stations
        </a>{" "}
        serving millions of citizens nationwide for government services & social insurance.
      </>
    ),
    color: "#FF5F00",
    stat: "100+",
    statLabel: "Stations Nationwide",
  },
  {
    icon: GraduationCap,
    title: "Education (EduPay)",
    desc: "Tuition fee payments via multiple online channels & integrated payment cards for students and parents.",
    color: "#0055aa",
    stat: "24M+",
    statLabel: "Students Nationwide",
  },
  {
    icon: Train,
    title: "Smart Transit",
    desc: "Biometric checkout for Metro stations & Airport terminals with contactless payments.",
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
            <h2 className="text-6xl font-black text-white mb-4 tracking-tighter uppercase">
              Market Opportunity
            </h2>
            <div className="h-1 w-32 bg-gradient-to-r from-[#FF5F00] to-transparent rounded-full" />
          </div>
          <div className="bg-white/5 px-6 py-2 rounded-full border border-white/10">
            <span className="text-xs font-black text-[#F79E1B] tracking-[0.3em] uppercase italic">
              Social Infra Gap Analysis
            </span>
          </div>
        </motion.div>

        <motion.p variants={fadeUp} className="text-xl text-slate-300 max-w-3xl font-light leading-relaxed mb-2">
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
        className="relative z-10 grid grid-cols-5 gap-6 mt-6 flex-1 min-h-0"
      >
        {/* Left Column - Red Ocean (Saturated) - 2 cols */}
        <motion.div
          variants={fadeUp}
          className="col-span-2 relative p-8 bg-white/[0.02] border border-white/5 rounded-[2rem] overflow-hidden flex flex-col"
        >
          {/* Grayed overlay effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-red-900/10 to-transparent opacity-50" />
          
          <div className="relative z-10 flex flex-col h-full">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-4 h-4 rounded-full bg-red-500/50" />
              <span className="text-base font-black text-red-400/70 uppercase tracking-[0.2em]">
                Red Ocean
              </span>
            </div>

            <h3 className="text-3xl font-black text-white/40 mb-6 uppercase tracking-tight">
              Retail & E-commerce
            </h3>

            <div className="grid grid-cols-2 gap-4 mb-6">
              {[
                { icon: ShoppingCart, label: "E-commerce", players: "Shopee, Lazada, Tiki" },
                { icon: Store, label: "Retail POS", players: "Momo, VNPay, ZaloPay" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="p-5 bg-white/[0.02] border border-white/5 rounded-2xl flex flex-col items-center gap-3 opacity-60"
                >
                  <item.icon size={32} className="text-slate-600" />
                  <span className="text-base text-slate-500 font-semibold uppercase tracking-wide">
                    {item.label}
                  </span>
                  <span className="text-sm text-slate-600 text-center">{item.players}</span>
                </div>
              ))}
            </div>

            <div className="space-y-4 mb-6 flex-1">
              <div className="flex items-center gap-4">
                <TrendingDown size={20} className="text-red-500/60" />
                <span className="text-lg text-slate-400">High Competition</span>
              </div>
              <div className="flex items-center gap-4">
                <Activity size={20} className="text-red-500/60" />
                <span className="text-lg text-slate-400">~90% Already Digital</span>
              </div>
              <div className="flex items-center gap-4">
                <Users size={20} className="text-red-500/60" />
                <span className="text-lg text-slate-400">Marginal Profit Growth</span>
              </div>
            </div>

            <div className="p-5 bg-red-500/5 border border-red-500/10 rounded-2xl mt-auto">
              <p className="text-base text-slate-400 leading-relaxed">
                Traditional payment players fighting for marginal gains in saturated market.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right Column - Blue Ocean (Opportunity) - 3 cols */}
        <motion.div
          variants={glowIn}
          className="col-span-3 relative p-8 bg-gradient-to-br from-white/[0.05] to-white/[0.02] border border-white/10 rounded-[2rem] overflow-hidden group flex flex-col"
        >
          {/* Glow effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 via-transparent to-orange-500/10 opacity-60" />
          <div className="absolute -top-20 -right-20 w-40 h-40 bg-[#FF5F00]/20 blur-[80px] rounded-full group-hover:bg-[#FF5F00]/30 transition-all duration-700" />
          
          <div className="relative z-10 flex flex-col h-full">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-4 h-4 rounded-full bg-[#0055aa] animate-pulse" />
                <span className="text-base font-black text-[#0055aa] uppercase tracking-[0.2em]">
                  Blue Ocean
                </span>
                <Zap size={18} className="text-[#F79E1B] ml-2" />
              </div>
              <div className="flex items-center gap-6 text-sm">
                <div className="text-center">
                  <p className="text-slate-400">Digitization</p>
                  <p className="text-white font-black text-lg">&lt;10%</p>
                </div>
                <ArrowRight size={20} className="text-[#FF5F00]" />
                <div className="text-center">
                  <a 
                    href="https://en.vneconomy.vn/vietnams-digital-economy-estimated-at-39-bln-in-2025.htm" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-slate-400 hover:text-white transition-colors"
                  >
                    VN Digital Payments
                  </a>
                  <p className="text-[#F79E1B] font-black text-lg">$178B</p>
                </div>
              </div>
            </div>

            <h3 className="text-3xl font-black text-white mb-6 uppercase tracking-tight">
              Social Infrastructure
            </h3>

            <div className="grid grid-cols-2 gap-4 flex-1">
              {blueOceanItems.map((item) => (
                <div
                  key={item.title}
                  className="p-5 bg-white/[0.03] border border-white/10 rounded-2xl flex items-start gap-4 hover:bg-white/[0.06] hover:border-white/20 transition-all duration-300 cursor-pointer group/item"
                >
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center border border-white/10 bg-black shrink-0 group-hover/item:scale-110 transition-transform"
                    style={{ boxShadow: `0 0 20px ${item.color}20` }}
                  >
                    <item.icon size={26} style={{ color: item.color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-base font-black text-white uppercase tracking-tight italic">
                        {item.title}
                      </h4>
                      <span className="text-sm font-black ml-2 shrink-0" style={{ color: item.color }}>
                        {item.stat}
                      </span>
                    </div>
                    <p className="text-sm text-slate-300 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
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
        className="relative z-10 mt-6"
      >
        <div className="p-5 bg-white/[0.03] border-l-4 border-[#FF5F00] rounded-r-2xl">
          <div className="flex items-center gap-5">
            <Users size={28} className="text-[#FF5F00] shrink-0" />
            <div>
              <p className="text-white font-black text-xl italic">
                "Beyond Retail: Capturing Essential Daily Life Transactions"
              </p>
              <p className="text-slate-300 text-base mt-2">
                GoTRUST unlocks high-frequency transactions across healthcare, education, public services & transit — 
                serving{" "}
                <a 
                  href="https://en.wikipedia.org/wiki/Demographics_of_Vietnam" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-white underline decoration-[#FF5F00] underline-offset-2 hover:text-[#FF5F00] transition-colors"
                >
                  100 million citizens
                </a>.
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </SlideTemplate>
  );
}
