"use client";

import { motion } from "framer-motion";
import { Globe2, ShieldCheck, Users, ArrowRight } from "lucide-react";
import SlideTemplate from "../SlideTemplate";
import { ReactNode } from "react";

const stagger = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" as const } },
};

const linkStyle = "underline decoration-[#0055aa] underline-offset-2 hover:text-[#0055aa] transition-colors";

const pillars: { icon: typeof Globe2; title: string; description: ReactNode; color: string }[] = [
  {
    icon: Globe2,
    title: "National-scale Digital Infrastructure",
    description: (
      <>
        Operating{" "}
        <a href="https://www.google.com/search?udm=2&q=tr%E1%BA%A1m+c%C3%B4ng+d%C3%A2n+s%E1%BB%91" target="_blank" rel="noopener noreferrer" className={linkStyle}>
          100+ Digital Citizen Stations
        </a>{" "}
        nationwide, powering{" "}
        <a href="https://www.google.com/search?q=kiosk+medipay&udm=2" target="_blank" rel="noopener noreferrer" className={linkStyle}>
          1,000+ healthcare Kiosks
        </a>
        , and serving millions of users on GoTRUST's Digital Citizen app platform.
      </>
    ),
    color: "#0055aa",
  },
  {
    icon: ShieldCheck,
    title: "Government-backed Security",
    description: (
      <>
        Integrated with{" "}
        <a href="https://en.baochinhphu.vn/vneid-becomes-single-app-for-public-administrative-services-from-july-1-111240503171720316.htm" target="_blank" rel="noopener noreferrer" className={linkStyle}>
          VNeID
        </a>
        {" "}– Vietnam's official digital identity system, ensuring trust and compliance at every transaction.
      </>
    ),
    color: "#FF5F00",
  },
  {
    icon: Users,
    title: "Financial Inclusion via Social Services",
    description:
      "Bridging the unbanked population to modern payment ecosystems through essential public service touchpoints.",
    color: "#EB001B",
  },
];

export default function Slide1() {
  return (
    <SlideTemplate id="slide-1">
      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-600/10 blur-[150px] rounded-full" />
        <div className="absolute -right-40 top-0 h-[500px] w-[500px] rounded-full bg-[radial-gradient(circle_at_center,rgba(255,95,0,0.15),transparent_60%)] blur-3xl" />
        <div className="absolute -left-40 bottom-0 h-[400px] w-[400px] rounded-full bg-[radial-gradient(circle_at_center,rgba(235,0,27,0.1),transparent_60%)] blur-3xl" />
      </div>

      {/* Header - Brand Logos */}
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="relative z-10"
      >
        <motion.div variants={fadeUp} className="flex items-center gap-8 mb-12">
          {/* MasterCard Logo */}
          <div className="flex items-center gap-4">
            <div className="relative w-20 h-12">
              <div className="absolute left-0 w-12 h-12 rounded-full bg-[#EB001B]" />
              <div className="absolute right-2 w-12 h-12 rounded-full bg-[#F79E1B] opacity-90" />
            </div>
            <span className="text-2xl font-black tracking-tighter text-white uppercase">
              Mastercard
            </span>
          </div>

          <div className="h-10 w-px bg-white/10" />

          {/* GoTrust Logo */}
          <div className="flex items-center gap-4">
            <img src="/images/Logo.png" alt="GoTRUST" className="h-14" />
          </div>
        </motion.div>

        {/* Main Title */}
        <motion.div variants={fadeUp}>
          <span className="text-white/60 text-2xl block mb-4 tracking-[0.2em] uppercase font-black">
            The Gateway to
          </span>
          <h1 className="text-7xl md:text-8xl font-black text-white leading-[0.9] tracking-tighter uppercase mb-6">
            Digital Life
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#EB001B] via-[#FF5F00] to-[#F79E1B]">
              Seamless Payments
            </span>
          </h1>
        </motion.div>

        <motion.p
          variants={fadeUp}
          className="text-xl text-slate-300 max-w-2xl font-light leading-relaxed mb-10"
        >
          Connecting millions of Vietnamese citizens to global financial services
          and fully digitized social security infrastructure — tapping into Vietnam's{" "}
          <a 
            href="https://en.vneconomy.vn/vietnams-digital-economy-estimated-at-39-bln-in-2025.htm"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white font-semibold underline decoration-[#FF5F00] underline-offset-4 hover:text-[#FF5F00] transition-colors"
          >
            $178B digital payments market
          </a>.
        </motion.p>

        <motion.button
          variants={fadeUp}
          className="group relative px-12 py-5 bg-white text-black font-black rounded-full overflow-hidden transition-all duration-300 uppercase tracking-widest text-sm"
        >
          <span className="relative z-10 flex items-center gap-3">
            Explore Ecosystem
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </span>
          <div className="absolute inset-0 bg-gradient-to-r from-[#EB001B] to-[#FF5F00] translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          <span className="absolute inset-0 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
            <span className="flex items-center gap-3">
              Explore Ecosystem
              <ArrowRight size={16} />
            </span>
          </span>
        </motion.button>
      </motion.div>

      {/* Three Pillars */}
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="relative z-10 mt-auto grid grid-cols-1 gap-6 md:grid-cols-3"
      >
        {pillars.map(({ icon: Icon, title, description, color }) => (
          <motion.div
            key={title}
            variants={fadeUp}
            className="group relative p-8 bg-white/5 border border-white/5 rounded-[2rem] backdrop-blur-sm transition-all duration-500 hover:bg-white/10 hover:border-white/20"
          >
            {/* Top accent gradient */}
            <div
              className="absolute top-0 left-0 right-0 h-1 rounded-t-[2rem] opacity-60"
              style={{
                background: `linear-gradient(to right, ${color}, transparent)`,
              }}
            />

            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 border border-white/10 bg-black group-hover:scale-110 transition-transform duration-300"
              style={{ boxShadow: `0 0 30px ${color}20` }}
            >
              <Icon size={28} style={{ color }} />
            </div>

            <h3 className="text-xl font-black text-white mb-3 uppercase tracking-tight italic">
              {title}
            </h3>
            <p className="text-lg text-slate-300 leading-relaxed font-light">
              {description}
            </p>
          </motion.div>
        ))}
      </motion.div>

      {/* Footer */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="relative z-10 flex items-center justify-between border-t border-white/5 pt-6 mt-8"
      >
        <div className="flex items-center gap-6">
          <span className="text-xs font-black text-slate-400 uppercase tracking-[0.3em]">
            Strategic Partnership 2026
          </span>
        </div>
        <span className="text-xs font-black text-slate-400 uppercase tracking-[0.2em]">
          Confidential – Executive Briefing
        </span>
      </motion.div>
    </SlideTemplate>
  );
}
