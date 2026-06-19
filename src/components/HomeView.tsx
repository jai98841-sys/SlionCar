/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Briefcase,
  FileText,
  Clock,
  Search,
  Bell,
  Sliders,
  CheckCircle,
  MapPin,
  Compass,
  FileCheck2,
  CalendarDays
} from 'lucide-react';
import { AVATAR_URLS, MAP_IMAGE_URL } from '../data';

interface HomeViewProps {
  setView: (view: 'home' | 'jobs' | 'dashboard' | 'tracker') => void;
}

export default function HomeView({ setView }: HomeViewProps) {
  // Stats row content
  const stats = [
    { value: '5,400+', label: 'Sponsored Jobs' },
    { value: '120+', label: 'Tech Partners' },
    { value: '48h', label: 'Update Frequency' },
    { value: '100%', label: 'MOM Compliant' }
  ];

  // Bento animation presets
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    show: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 100 } }
  };

  return (
    <div className="pt-16 overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[750px] lg:min-h-[820px] flex items-center px-4 md:px-10 lg:px-20 max-w-7xl mx-auto">
        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center py-12 md:py-20 z-10">
          
          {/* Left Column Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="flex flex-col space-y-6 md:space-y-8"
          >
            <div>
              <span className="inline-block font-sans text-[11px] font-bold tracking-widest text-[#004e9f] uppercase px-3 py-1 bg-[#004e9f]/5 rounded-full mb-4">
                Lion City Opportunity
              </span>
              <h1 className="font-sans text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#1a1c1d] leading-tight tracking-tight">
                Your Singapore Career, <span className="text-[#004e9f]">Sponsored.</span>
              </h1>
            </div>

            <p className="font-sans text-base sm:text-lg text-[#5f5e60] leading-relaxed max-w-lg">
              The intelligent tracker for visa-sponsored roles in the Lion City. We help high-skilled professionals navigate the complexities of international career transitions with absolute transparency.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => setView('jobs')}
                className="h-12 px-8 bg-[#004e9f] text-white font-sans font-semibold rounded-lg hover:shadow-lg hover:bg-[#003d7c] transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
                id="hero-find-jobs"
              >
                <span>Find Sponsored Jobs</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              
              <button
                onClick={() => setView('tracker')}
                className="h-12 px-8 bg-[#f3f3f5] text-[#1a1c1d] font-sans font-semibold rounded-lg hover:bg-[#e8e8ea] transition-all active:scale-95 flex items-center justify-center cursor-pointer"
                id="hero-start-tracking"
              >
                Start Tracking
              </button>
            </div>

            {/* Trusted Expat stack */}
            <div className="pt-6 flex items-center gap-4">
              <div className="flex -space-x-3">
                {AVATAR_URLS.map((url, index) => (
                  <div
                    key={index}
                    className="w-10 h-10 rounded-full border-2 border-white bg-[#e2e2e4] overflow-hidden shadow-sm"
                  >
                    <img className="w-full h-full object-cover" src={url} alt={`Expat ${index + 1}`} referrerPolicy="no-referrer" />
                  </div>
                ))}
              </div>
              <p className="font-sans text-xs font-semibold text-[#414753]">
                Trusted by 2,000+ expatriates this month
              </p>
            </div>
          </motion.div>

          {/* Right Column Visual Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: 0 }}
            animate={{ opacity: 1, scale: 1, rotate: 2 }}
            transition={{ duration: 0.8, ease: 'easeOut', delay: 0.1 }}
            className="relative hidden lg:block"
          >
            {/* Background Blur Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] aspect-square bg-gradient-to-tr from-[#004e9f]/5 to-transparent rounded-full blur-3xl opacity-60 pointer-events-none"></div>

            {/* Main Preview Job Card */}
            <div className="relative z-10 bg-white p-8 rounded-2xl border border-black/[0.08] shadow-[0px_4px_24px_rgba(0,0,0,0.04)] hover:shadow-[0px_12px_32px_rgba(0,0,0,0.08)] transition-all max-w-md mx-auto">
              <div className="flex justify-between items-start mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-[#004e9f]/10 rounded-xl flex items-center justify-center">
                    <Briefcase className="w-6 h-6 text-[#004e9f]" />
                  </div>
                  <div>
                    <h3 className="font-sans text-lg font-bold text-[#1a1c1d] leading-none mb-1">Senior UX Designer</h3>
                    <p className="font-sans text-xs text-[#727784]">
                      Grab Singapore • <span className="text-[#06C167] font-semibold">S Pass Sponsored</span>
                    </p>
                  </div>
                </div>
                <span className="bg-[#06C167]/10 text-[#06C167] font-sans text-[10px] font-bold tracking-wider uppercase px-3 py-1 rounded-full">
                  New
                </span>
              </div>

              {/* Progress Tracker bar */}
              <div className="space-y-3 mb-8">
                <div className="h-2 bg-[#f3f3f5] rounded-full w-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: '75%' }}
                    transition={{ duration: 1.2, delay: 0.5, ease: 'easeOut' }}
                    className="h-2 bg-[#004e9f] rounded-full"
                  ></motion.div>
                </div>
                <div className="flex justify-between text-[11px] font-semibold tracking-wider uppercase text-[#727784]">
                  <span>Visa Eligibility Check</span>
                  <span>85% Match</span>
                </div>
              </div>

              {/* Attributes grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-white border border-black/[0.06] flex items-start gap-3">
                  <div className="p-1 rounded-lg bg-[#004e9f]/5">
                    <FileCheck2 className="w-4 h-4 text-[#004e9f]" />
                  </div>
                  <div>
                    <span className="block font-sans text-[10px] font-medium text-[#727784]">Requirements</span>
                    <p className="font-sans text-xs font-semibold text-[#1a1c1d] mt-0.5">Portfolio Required</p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-white border border-black/[0.06] flex items-start gap-3">
                  <div className="p-1 rounded-lg bg-[#004e9f]/5">
                    <CalendarDays className="w-4 h-4 text-[#004e9f]" />
                  </div>
                  <div>
                    <span className="block font-sans text-[10px] font-medium text-[#727784]">Timeline</span>
                    <p className="font-sans text-xs font-semibold text-[#1a1c1d] mt-0.5">Starts Aug 2026</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative stack card behind */}
            <div className="absolute top-1/2 left-1/2 -translate-x-[45%] -translate-y-[45%] w-full max-w-md h-64 bg-white/50 backdrop-blur-md rounded-2xl border border-white/20 shadow-sm -z-10 -rotate-3 pointer-events-none"></div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 md:py-20 px-4 md:px-10 lg:px-20 bg-[#f3f3f5] border-y border-black/[0.04]">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((stat, idx) => (
            <div key={idx} className="space-y-1">
              <p className="font-sans text-3xl sm:text-4xl font-extrabold text-[#004e9f]">
                {stat.value}
              </p>
              <p className="font-sans text-xs font-bold tracking-wider text-[#636264] uppercase">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Features Bento Grid Section */}
      <section className="py-24 md:py-28 px-4 md:px-10 lg:px-20 max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="font-sans text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1a1c1d]">
            Precision tools for the global professional
          </h2>
          <p className="font-sans text-sm sm:text-base text-[#5f5e60] max-w-2xl mx-auto leading-relaxed">
            Skip the generic job boards. Focus on verified opportunities that offer sponsorship, with workflows designed for high-stakes career moves.
          </p>
        </div>

        {/* Bento Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-12 gap-6"
        >
          {/* Feature 1: Real-time search */}
          <motion.div
            variants={itemVariants}
            className="md:col-span-8 bg-white rounded-2xl p-8 border border-black/[0.06] shadow-[0px_4px_24px_rgba(0,0,0,0.02)] hover:shadow-[0px_8px_32px_rgba(0,0,0,0.04)] transition-all flex flex-col justify-between overflow-hidden relative cursor-pointer min-h-[380px]"
            onClick={() => setView('jobs')}
          >
            <div>
              <div className="w-12 h-12 bg-[#004e9f]/10 rounded-xl flex items-center justify-center mb-6">
                <Search className="w-5 h-5 text-[#004e9f]" />
              </div>
              <h3 className="font-sans text-xl font-bold text-[#1a1c1d] mb-3">
                Real-time Sponsored Search
              </h3>
              <p className="font-sans text-sm text-[#5f5e60] max-w-md leading-relaxed">
                Our algorithm monitors thousands of Singapore-listed roles and filters exclusively for Employment Pass (EP) and S Pass sponsorship eligibility based on the latest Ministry of Manpower criteria.
              </p>
            </div>

            {/* Simulated UI block floating inside bento */}
            <div className="mt-8 transform translate-y-3 pointer-events-none">
              <div className="bg-[#f3f3f5] p-4 rounded-t-xl border-x border-t border-black/[0.05]">
                <div className="flex items-center gap-3 bg-white p-3 rounded-lg shadow-sm border border-black/[0.05]">
                  <Sliders className="w-4 h-4 text-[#004e9f]" />
                  <span className="font-sans text-xs font-semibold text-[#1a1c1d]">
                    Visa Status: Sponsored Only
                  </span>
                  <div className="ml-auto flex gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-[#06C167]"></span>
                    <span className="w-3 h-3 rounded-full bg-[#004e9f]"></span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Feature 2: Smart Reminders */}
          <motion.div
            variants={itemVariants}
            className="md:col-span-4 bg-[#004e9f] rounded-2xl p-8 hover:shadow-[0px_8px_32px_rgba(0,0,0,0.08)] transition-all flex flex-col justify-between text-white cursor-pointer min-h-[385px]"
            onClick={() => setView('dashboard')}
          >
            <div>
              <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-6">
                <Bell className="w-5 h-5 text-white" />
              </div>
              <h3 className="font-sans text-xl font-bold mb-3">
                Smart Reminders
              </h3>
              <p className="font-sans text-sm text-blue-100 opacity-90 leading-relaxed">
                Never lose a critical visa milestone or follow-up deadline. Receive automatic email templates, checklist task reminders, and application priority prompts.
              </p>
            </div>

            <div className="mt-8 p-4 bg-white/10 rounded-xl border border-white/15">
              <span className="block font-sans text-[10px] font-bold tracking-widest uppercase text-blue-200">
                Next Recommendation
              </span>
              <p className="font-sans text-sm font-semibold mt-1">
                Update EP Form Part B (COMPASS) within 3 days
              </p>
            </div>
          </motion.div>

          {/* Feature 3: Application Tracking */}
          <motion.div
            variants={itemVariants}
            className="md:col-span-4 bg-white rounded-2xl p-8 border border-black/[0.06] shadow-[0px_4px_24px_rgba(0,0,0,0.02)] hover:shadow-[0px_8px_32px_rgba(0,0,0,0.04)] transition-all flex flex-col justify-between cursor-pointer min-h-[320px]"
            onClick={() => setView('tracker')}
          >
            <div>
              <div className="w-12 h-12 bg-[#004e9f]/10 rounded-xl flex items-center justify-center mb-6">
                <FileText className="w-5 h-5 text-[#004e9f]" />
              </div>
              <h3 className="font-sans text-lg font-bold text-[#1a1c1d] mb-3">
                Application Tracking
              </h3>
              <p className="font-sans text-sm text-[#5f5e60] leading-relaxed">
                A visual timeline pipeline built specifically for international hires, letting you manage interview notes, dates applied, and historical visa processing times from MOM in one dashboard.
              </p>
            </div>
          </motion.div>

          {/* Feature 4: Map Visual block */}
          <motion.div
            variants={itemVariants}
            className="md:col-span-8 bg-white rounded-2xl border border-black/[0.06] shadow-[0px_4px_24px_rgba(0,0,0,0.02)] hover:shadow-[0px_8px_32px_rgba(0,0,0,0.04)] transition-all overflow-hidden relative cursor-pointer min-h-[320px]"
            onClick={() => setView('jobs')}
          >
            {/* Visual Vector Map background */}
            <div
              className="absolute inset-0 bg-cover bg-center transition-transform hover:scale-105 duration-700 pointer-events-none"
              style={{ backgroundImage: `url(${MAP_IMAGE_URL})` }}
            ></div>
            {/* Masking overlay for description overlay readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-white via-white/80 to-transparent p-8 md:p-10 flex flex-col justify-center">
              <div className="max-w-xs space-y-2">
                <span className="inline-flex items-center gap-1.5 font-sans text-[10px] font-bold tracking-wider text-[#004e9f] uppercase mb-1">
                  <Compass className="w-3.5 h-3.5" /> Location Insights
                </span>
                <h3 className="font-sans text-lg font-bold text-[#1a1c1d]">
                  Singapore Career Hubs
                </h3>
                <p className="font-sans text-xs text-[#5f5e60] leading-relaxed">
                  Explore active job listings mapped across Singapore's key corporate precincts: Marina Bay, One-North, CBD, Jurong Gateway, and Changi Business Park.
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Call to Action (CTA) bottom slice */}
      <section className="py-20 px-4 md:px-10 lg:px-20 max-w-7xl mx-auto mb-16">
        <div className="bg-[#e2e2e4] rounded-[32px] p-10 md:p-20 text-center relative overflow-hidden shadow-sm">
          {/* Subtle decorations */}
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#004e9f]/5 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-[#004e9f]/5 rounded-full blur-3xl pointer-events-none"></div>

          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <h2 className="font-sans text-3xl sm:text-4xl font-extrabold text-[#1a1c1d] tracking-tight">
              Ready to make the move?
            </h2>
            <p className="font-sans text-sm sm:text-base text-[#5f5e60] leading-relaxed max-w-md mx-auto">
              Join thousands of professionals who successfully secured their Singapore work visas and advanced their tech careers through MerlionCareers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <button
                onClick={() => setView('jobs')}
                className="h-14 px-10 bg-[#004e9f] text-white font-sans font-semibold rounded-full hover:shadow-lg hover:bg-[#003d7c] transition-all active:scale-95 cursor-pointer"
                id="cta-bottom-explore"
              >
                Explore Vacancies
              </button>
              <button
                onClick={() => {}}
                className="h-14 px-10 bg-white text-[#004e9f] border border-black/[0.08] font-sans font-semibold rounded-full hover:bg-[#f3f3f5] transition-all active:scale-95 cursor-pointer"
                id="cta-bottom-consult"
              >
                Consult a Specialist
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
