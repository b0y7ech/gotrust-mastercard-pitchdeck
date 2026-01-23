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
    subtitle: "Urban & Residential",
    desc: "Biometric check-in and digital payment systems deployed at public transit and residential buildings.",
    stats: [
      { label: "Sites", value: "Multi-city" },
      { label: "Biometric", value: "Live" },
    ],
    color: "#FF5F00",
    accentColor: "from-[#FF5F00]/20 to-[#FF5F00]/5",
  },
  {
    icon: Stethoscope,
    title: "Healthcare & Social",
    subtitle: "National Health Systems",
    desc: "V-BLOOD NETWORK for national blood management and MediPay ecosystem across 288+ major hospitals.",
    stats: [
      { label: "Hospitals", value: "288+" },
      { label: "Monthly TXN", value: "~$4M" },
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
  {
    icon: Building2,
    title: "Education",
    subtitle: "EduPay Platform",
    desc: "Digital tuition, scholarship, and student finance for 200K+ students nationwide.",
    stats: [
      { label: "Students", value: "200K+" },
      { label: "Coverage", value: "Nationwide" },
    ],
    color: "#0055aa",
    accentColor: "from-[#0055aa]/20 to-[#0055aa]/5",
  },
  {
    icon: Users,
    title: "Public Services",
    subtitle: "Social Welfare & Utilities",
    desc: "Access to government services, social insurance, bill payments, and financial support for all citizens.",
    stats: [
      { label: "Coverage", value: "Nationwide" },
      { label: "Social", value: "Welfare" },
    ],
    color: "#00b894",
    accentColor: "from-[#00b894]/20 to-[#00b894]/5",
  },
];

const partners = [
  // Chính phủ số & An ninh dữ liệu
  { name: "Ministry of Public Security", icon: ShieldCheck, logo: null },
  { name: "Ministry of Health", icon: Stethoscope, logo: null },
  { name: "Ministry of Information & Communications", icon: ShieldCheck, logo: null },
  { name: "VNeID", icon: ShieldCheck, logo: null },
  { name: "Gtel", icon: Award, logo: null },

  // Tài chính & Thanh toán
  { name: "HDBank", icon: Building2, logo: null },
  { name: "Vikki Digital Bank", icon: Building2, logo: null },
  { name: "TPBank", icon: Building2, logo: null },
  { name: "Mastercard", icon: Award, logo: null },
  { name: "Napas", icon: Award, logo: null },

  // Y tế số
  { name: "Medi Express", icon: Stethoscope, logo: null },
  { name: "iHealth", icon: Stethoscope, logo: null },

  // Công nghệ
  { name: "Qualcomm", icon: Award, logo: null },
  { name: "Leon Group", icon: Building2, logo: null },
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
            <span className="text-xs font-black text-[#F79E1B] tracking-[0.4em] uppercase">
              Proven Track Record
            </span>
          </div>
          <div className="px-4 py-1.5 bg-green-500/10 border border-green-500/20 rounded-full">
            <span className="text-green-500 text-xs font-black uppercase tracking-[0.2em]">
              Government Compliance ✓
            </span>
          </div>
        </motion.div>

        <motion.h2 variants={fadeIn} className="text-6xl font-black text-white mb-3 tracking-tighter uppercase">
          Execution Excellence
        </motion.h2>

        <motion.p variants={fadeIn} className="text-xl text-slate-300 font-light max-w-3xl">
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
              className="group relative p-4 rounded-xl border border-white/5 overflow-hidden hover:border-white/15 transition-all duration-300 min-h-[170px]"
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
                <div className="flex items-start justify-between mb-2">
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center border border-white/10 bg-black group-hover:scale-110 transition-transform"
                    style={{ boxShadow: `0 0 18px ${pillar.color}20` }}
                  >
                    <pillar.icon size={17} style={{ color: pillar.color }} />
                  </div>
                  <CheckCircle2 size={13} className="text-green-500" />
                </div>
                <h4 className="text-sm font-black text-white uppercase tracking-tight mb-0.5">
                  {pillar.title}
                </h4>
                <p className="text-xs text-slate-400 mb-1">{pillar.subtitle}</p>
                <p className="text-base text-slate-300 leading-snug mb-2">
                  {pillar.desc}
                </p>
                {/* Stats */}
                <div className="flex gap-3">
                  {pillar.stats.map((stat) => (
                    <div key={stat.label} className="flex-1">
                      <p className="text-[10px] text-slate-400 uppercase tracking-wider">
                        {stat.label}
                      </p>
                      <p className="text-sm font-black" style={{ color: pillar.color }}>
                        {stat.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        {/* Right: Partners, Awards, Leadership */}
        <div className="flex flex-col gap-4">

          {/* Awards Section */}
          <div className="mt-4 pt-4 border-t border-white/5 text-center">
            <p className="text-sm uppercase font-black tracking-[0.25em] text-slate-200 mb-1">
              Trust & Reputation Built Over Years
            </p>
            <div className="flex flex-col items-center gap-1 mt-1">
              <a
                href="https://congan.com.vn/tin-chinh/trao-giai-cuoc-thi-quoc-te-du-lieu-voi-cuoc-song-data-for-life-2024_170621.html"
                target="_blank"
                rel="noopener noreferrer"
                className="text-green-400 font-extrabold text-lg drop-shadow-lg hover:underline"
              >
                Top 1 - Data for Life 2024 (Ministry of Public Security)
              </a>
              <a
                href="https://www.qualcomm.com/company/locations/vietnam/vietnam-innovation-challenge/qvic-2024"
                target="_blank"
                rel="noopener noreferrer"
                className="text-yellow-400 font-extrabold text-lg drop-shadow-lg hover:underline"
              >
                Top 10 - Qualcomm Innovation 2024
              </a>
            </div>
          </div>

          {/* Partners Section */}
          <div className="pt-2 pb-2 border-t border-white/5">
            <p className="text-xs uppercase font-black tracking-[0.2em] text-slate-300 mb-2 text-center">
              Strategic Partners
            </p>
            {/* Digital Government & Data Security */}
            <p className="text-[11px] font-bold text-slate-400 mt-2 mb-1">Digital Government & Data Security</p>
            <div className="grid grid-cols-2 gap-2 mb-2">
              {partners.filter(p => [
                "Ministry of Public Security",
                "Ministry of Health",
                "Ministry of Information & Communications",
                "VNeID",
                "Gtel"
              ].includes(p.name)).map((partner) => (
                <div key={partner.name} className="flex items-center gap-2 bg-white/[0.02] rounded-lg px-2 py-1 border border-white/10 min-h-[32px]">
                  {partner.logo ? (
                    <img src={partner.logo} alt={partner.name + ' logo'} className="w-6 h-6 object-contain rounded bg-white/80" />
                  ) : partner.icon ? (
                    <span className="text-lg">{typeof partner.icon === 'function' ? <partner.icon size={18} /> : null}</span>
                  ) : null}
                  <span className="text-xs text-slate-200 font-semibold truncate">{partner.name}</span>
                </div>
              ))}
            </div>
            {/* Tài chính & Thanh toán */}
            <p className="text-[11px] font-bold text-slate-400 mt-2 mb-1">Finance & Payments</p>
            <div className="grid grid-cols-2 gap-2 mb-2">
              {partners.filter(p => [
                "HDBank",
                "Vikki Digital Bank",
                "TPBank",
                "Mastercard",
                "Napas"
              ].includes(p.name)).map((partner) => (
                <div key={partner.name} className="flex items-center gap-2 bg-white/[0.02] rounded-lg px-2 py-1 border border-white/10 min-h-[32px]">
                  {partner.logo ? (
                    <img src={partner.logo} alt={partner.name + ' logo'} className="w-6 h-6 object-contain rounded bg-white/80" />
                  ) : partner.icon ? (
                    <span className="text-lg">{typeof partner.icon === 'function' ? <partner.icon size={18} /> : null}</span>
                  ) : null}
                  <span className="text-xs text-slate-200 font-semibold truncate">{partner.name}</span>
                </div>
              ))}
            </div>
            {/* Y tế số */}
            <p className="text-[11px] font-bold text-slate-400 mt-2 mb-1">Digital Healthcare</p>
            <div className="grid grid-cols-2 gap-2 mb-2">
              {partners.filter(p => [
                "Medi Express",
                "iHealth"
              ].includes(p.name)).map((partner) => (
                <div key={partner.name} className="flex items-center gap-2 bg-white/[0.02] rounded-lg px-2 py-1 border border-white/10 min-h-[32px]">
                  {partner.logo ? (
                    <img src={partner.logo} alt={partner.name + ' logo'} className="w-6 h-6 object-contain rounded bg-white/80" />
                  ) : partner.icon ? (
                    <span className="text-lg">{typeof partner.icon === 'function' ? <partner.icon size={18} /> : null}</span>
                  ) : null}
                  <span className="text-xs text-slate-200 font-semibold truncate">{partner.name}</span>
                </div>
              ))}
            </div>
            {/* Công nghệ */}
            <p className="text-[11px] font-bold text-slate-400 mt-2 mb-1">Technology</p>
            <div className="grid grid-cols-2 gap-2">
              {partners.filter(p => [
                "Qualcomm",
                "Leon Group"
              ].includes(p.name)).map((partner) => (
                <div key={partner.name} className="flex items-center gap-2 bg-white/[0.02] rounded-lg px-2 py-1 border border-white/10 min-h-[32px]">
                  {partner.logo ? (
                    <img src={partner.logo} alt={partner.name + ' logo'} className="w-6 h-6 object-contain rounded bg-white/80" />
                  ) : partner.icon ? (
                    <span className="text-lg">{typeof partner.icon === 'function' ? <partner.icon size={18} /> : null}</span>
                  ) : null}
                  <span className="text-xs text-slate-200 font-semibold truncate">{partner.name}</span>
                </div>
              ))}
            </div>
          </div>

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
                <p className="text-base font-black text-white mb-1">
                  Trusted by Government Leaders
                </p>
                <p className="text-sm text-slate-300 leading-relaxed">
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
              <img src="/images/pham_tuan_anh.jpg" alt="Phạm Tuấn Anh" className="w-14 h-14 rounded-full object-cover border-2 border-white/20 shadow-lg" />
              <img src="/images/tran_ngoc_bach.jpg" alt="Trần Ngọc Bách" className="w-14 h-14 rounded-full object-cover border-2 border-white/20 shadow-lg" />
              <img src="/images/nguyen_hai_linh.jpg" alt="Nguyễn Hải Linh" className="w-14 h-14 rounded-full object-cover border-2 border-white/20 shadow-lg" />
              <div className="flex-1">
                <p className="text-base font-black text-white">Founding Team</p>
                <p className="text-xs text-[#F79E1B] font-bold uppercase tracking-wider">
                  Leadership & Expertise
                </p>
                <p className="text-sm text-slate-300 mt-1">
                  15+ years of experience in finance, technology, and large-scale digital transformation. Founders: Phạm Tuấn Anh (Founder & Chairman), Trần Ngọc Bách (Co-founder & CEO), Nguyễn Hải Linh (Co-founder & CTO).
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
                <p className="text-lg font-black text-white italic">
                  "Proven Capability to Deploy Global Standards at National Scale"
                </p>
                <p className="text-sm text-slate-300 mt-1">
                  We don't just envision the future — we build the infrastructure that powers it.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="text-right">
                <p className="text-xs text-slate-400 uppercase tracking-widest">Live Projects</p>
                <p className="text-xl font-black text-green-500">10+</p>
              </div>
              <div className="w-px h-10 bg-white/10" />
              <div className="text-right">
                <p className="text-xs text-slate-400 uppercase tracking-widest">Gov Partners</p>
                <p className="text-xl font-black text-[#0055aa]">6+</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </SlideTemplate>
  );
}
