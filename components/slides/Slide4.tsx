"use client";

import { motion } from "framer-motion";
import {
  Building2,
  Plane,
  ShieldCheck,
  HeartPulse,
  Wallet,
  CreditCard,
  Globe,
  Phone,
  MapPin,
  Utensils,
  Scale,
  Smartphone,
  QrCode,
} from "lucide-react";
import SlideTemplate from "../SlideTemplate";

const stagger = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const slideInLeft = {
  hidden: { opacity: 0, x: -30 },
  show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

const slideInRight = {
  hidden: { opacity: 0, x: 30 },
  show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

export default function Slide4() {
  return (
    <SlideTemplate id="slide-4">
      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[400px] h-[400px] bg-[#0055aa]/10 blur-[150px] rounded-full" />
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[400px] h-[400px] bg-[#FF5F00]/10 blur-[150px] rounded-full" />
      </div>

      {/* Header */}
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="relative z-10 text-center"
      >
        <motion.div variants={fadeUp} className="flex items-center justify-center gap-4 mb-3">
          <div className="bg-gradient-to-r from-[#0055aa] to-[#FF5F00] text-white px-5 py-1.5 rounded-full text-sm font-black uppercase tracking-[0.3em]">
            Smart Infrastructure
          </div>
        </motion.div>

        <motion.h2 variants={fadeUp} className="text-6xl font-black text-white mb-2 tracking-tighter uppercase">
          Digital Stations
        </motion.h2>

        <motion.p variants={fadeUp} className="text-xl text-slate-300 font-light">
          Physical-to-Digital Touchpoints with MasterCard Payment Acceptance
        </motion.p>
      </motion.div>

      {/* Three Column Layout with 3/8 - 2/8 - 3/8 ratio */}
      <motion.div
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="relative z-10 flex-1 grid grid-cols-8 gap-6 mt-6"
      >
        {/* Left Column: Digital Citizen Description (3/8) */}
        <motion.div
          variants={slideInLeft}
          className="col-span-3 flex flex-col p-6 bg-white/[0.02] border border-[#0055aa]/30 rounded-2xl"
        >
          {/* Header */}
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 rounded-xl bg-[#0055aa]/20 flex items-center justify-center">
              <Building2 size={26} className="text-[#0055aa]" />
            </div>
            <div>
              <h3 className="text-2xl font-black text-white uppercase tracking-tight">Digital Citizen Station</h3>
              <p className="text-sm text-[#0055aa]">Trạm Công dân số</p>
            </div>
          </div>

          {/* Features */}
          <div className="space-y-4">
            <div className="flex gap-4 p-4 bg-white/[0.03] rounded-xl border border-white/5">
              <ShieldCheck size={22} className="text-[#0055aa] shrink-0 mt-0.5" />
              <div>
                <p className="text-lg font-bold text-white">Public Services & Emergency</p>
                <p className="text-sm text-slate-400">Government services, emergency police contact</p>
              </div>
            </div>
            <div className="flex gap-4 p-4 bg-white/[0.03] rounded-xl border border-white/5">
              <HeartPulse size={22} className="text-[#EB001B] shrink-0 mt-0.5" />
              <div>
                <p className="text-lg font-bold text-white">Healthcare Services</p>
                <p className="text-sm text-slate-400">Telemedicine, doctor consultation, hospital booking</p>
              </div>
            </div>
            <div className="flex gap-4 p-4 bg-white/[0.03] rounded-xl border border-white/5">
              <Wallet size={22} className="text-[#FF5F00] shrink-0 mt-0.5" />
              <div>
                <p className="text-lg font-bold text-white">Social Welfare & Finance</p>
                <p className="text-sm text-slate-400">Health insurance renewal, bill payments, banking services</p>
              </div>
            </div>
          </div>

          {/* Real Citizen Station Photo */}
          <div className="my-4 rounded-xl overflow-hidden border-2 border-[#0055aa] bg-white/[0.01] flex items-center justify-center min-h-[120px]">
            <img
              src="/images/tram_cong_dan_so_thuc_te.jpg"
              alt="Trạm Công dân số thực tế"
              className="w-full h-40 object-contain"
              style={{ background: 'linear-gradient(90deg, #0055aa11 0%, #fff0 100%)' }}
            />
          </div>

          {/* Deployment */}
          <div className="mt-2 p-4 bg-[#0055aa]/10 rounded-xl border border-[#0055aa]/20">
            <p className="text-sm font-bold text-[#0055aa] uppercase tracking-wider mb-2">Deployment</p>
            <p className="text-lg text-white"><span className="font-black">5 stations</span> live in HCMC</p>
            <p className="text-sm text-slate-400 font-medium">Plan: 30 in Q1 → 300 in 2026</p>
          </div>
        </motion.div>

        {/* Middle Column: Images stacked vertically (2/8) */}
        <div className="col-span-2 flex flex-col gap-5">
          {/* Citizen Station Image */}
          <motion.div
            variants={fadeUp}
            className="flex-1 relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#0055aa]/10 to-transparent border border-[#0055aa]/30 p-2"
          >
            <img
              src="/images/cong_dan_so.png"
              alt="Digital Citizen Station"
              className="w-full h-full object-contain"
            />
            <div className="absolute top-3 left-3 bg-[#0055aa]/80 backdrop-blur-md text-white px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider">
              Citizen Station
            </div>
          </motion.div>

          {/* Tourism Station Image */}
          <motion.div
            variants={fadeUp}
            className="flex-1 relative rounded-2xl overflow-hidden bg-gradient-to-br from-[#FF5F00]/10 to-transparent border border-[#FF5F00]/30 p-2"
          >
            <img
              src="/images/du_lich_so.png"
              alt="Digital Tourism Station"
              className="w-full h-full object-contain"
            />
            <div className="absolute top-3 left-3 bg-[#FF5F00]/80 backdrop-blur-md text-white px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider">
              Tourism Station
            </div>
          </motion.div>
        </div>

        {/* Right Column: Digital Tourism Description (3/8) */}
        <motion.div
          variants={slideInRight}
          className="col-span-3 flex flex-col p-6 bg-white/[0.02] border border-[#FF5F00]/30 rounded-2xl"
        >
          {/* Header */}
          <div className="flex items-center gap-4 mb-6">
            <div className="w-12 h-12 rounded-xl bg-[#FF5F00]/20 flex items-center justify-center">
              <Plane size={26} className="text-[#FF5F00]" />
            </div>
            <div>
              <h3 className="text-2xl font-black text-white uppercase tracking-tight">Digital Tourism Station</h3>
              <p className="text-sm text-[#FF5F00]">Trạm Du lịch số</p>
            </div>
          </div>

          {/* Features */}
          <div className="space-y-4 flex-1">
            {/* Detailed Features from Original */}
            <div className="flex gap-4 p-4 bg-white/[0.03] rounded-xl border border-white/5">
              <Globe size={22} className="text-[#FF5F00] shrink-0 mt-0.5" />
              <div>
                <p className="text-lg font-bold text-white">Digital Tourism</p>
                <p className="text-sm text-slate-400 leading-tight">Passport ID, eSIM, 3D AI maps, taxi & hotel booking, <span className="text-slate-300 font-medium italic">health check</span></p>
              </div>
            </div>

            <div className="flex gap-4 p-4 bg-white/[0.03] rounded-xl border border-white/5">
              <Phone size={22} className="text-[#0055aa] shrink-0 mt-0.5" />
              <div>
                <p className="text-lg font-bold text-white">Digital Security</p>
                <p className="text-sm text-slate-400 leading-tight">Auto check-in, police video support, legal center for foreigners</p>
              </div>
            </div>

            {/* Card Issuance Highlight */}
            <div className="p-4 bg-gradient-to-br from-[#EB001B]/10 via-[#FF5F00]/10 to-[#F79E1B]/10 rounded-xl border border-[#FF5F00]/30 relative overflow-hidden group">
              <div className="flex items-start gap-4 mb-3">
                <CreditCard size={22} className="text-[#FF5F00] shrink-0 mt-0.5" />
                <div>
                  <p className="text-lg font-black text-white flex items-center gap-2">
                    eGO!Pay Card Issuance
                    <span className="text-[10px] bg-[#FF5F00] px-2 py-0.5 rounded uppercase font-bold">New</span>
                  </p>
                  <p className="text-sm text-slate-300 mt-1 leading-tight">
                    Instant prepaid card at kiosk • Works on all Vietnam POS • Top-up via international credit cards
                  </p>
                </div>
              </div>

              {/* Added Card Asset */}
              <div className="relative h-24 mt-2 rounded-lg overflow-hidden flex items-center justify-center">
                <img
                  src="/images/eCitizen_Card.png"
                  alt="eGO!Pay Card"
                  className="h-full object-contain transform group-hover:scale-110 transition-transform duration-500"
                />
              </div>

              <div className="flex items-center gap-2 mt-3 p-2 bg-black/40 rounded-lg">
                <QrCode size={18} className="text-[#F79E1B]" />
                <p className="text-xs text-slate-300 italic">
                  + eGO!Hub App for VietQR payments anywhere
                </p>
              </div>
            </div>

            <div className="flex gap-4 p-4 bg-white/[0.03] rounded-xl border border-white/5">
              <Utensils size={22} className="text-[#F79E1B] shrink-0 mt-0.5" />
              <div>
                <p className="text-lg font-bold text-white">Digital Economy</p>
                <p className="text-sm text-slate-400 leading-tight">Certified <span className="text-slate-300 font-medium">restaurants</span>, local crafts with transparent pricing</p>
              </div>
            </div>
          </div>

          {/* Deployment */}
          <div className="mt-4 p-4 bg-[#FF5F00]/10 rounded-xl border border-[#FF5F00]/20">
            <p className="text-sm font-bold text-[#FF5F00] uppercase tracking-wider mb-2">Deployment Plan</p>
            <p className="text-base text-white font-bold">Nguyen Hue St • Tan Son Nhat Airport • Ben Thanh Market</p>
            <p className="text-sm text-slate-400 mt-1 italic">Target: 50 stations in 2026</p>
          </div>
        </motion.div>
      </motion.div>

      {/* Footer */}
      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="relative z-10 mt-6"
      >
        <div className="p-5 bg-gradient-to-r from-[#0055aa] via-[#FF5F00] to-[#F79E1B] rounded-xl">
          <p className="text-lg font-black uppercase tracking-[0.1em] text-white text-center">
            Converting Public Service Points into Global MasterCard Acceptance & Card Issuance Zones
          </p>
        </div>
      </motion.div>
    </SlideTemplate>
  );
}
