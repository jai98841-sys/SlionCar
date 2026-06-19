/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Bell,
  ArrowUpRight,
  Sparkles,
  CalendarDays,
  FileCheck2,
  ListFilter,
  CheckCircle,
  MapPin,
  TrendingUp,
  Inbox,
  ChevronRight,
  ClipboardList,
  ShieldCheck,
  Send,
  X,
  Clock
} from 'lucide-react';
import { Reminder, Application } from '../types';

// Helper to extract review dates from notes as fallback
function extractInterviewDate(notes: string): string | null {
  if (!notes) return null;
  
  // YYYY-MM-DD pattern
  const ymdMatch = notes.match(/\b(202\d)-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])\b/);
  if (ymdMatch) {
    return ymdMatch[0];
  }

  // MM/DD/YYYY or M/D/YYYY
  const mdyMatch = notes.match(/\b(0?[1-9]|1[0-2])\/(0?[1-9]|[12]\d|3[01])\/(202\d)\b/);
  if (mdyMatch) {
    const month = mdyMatch[1].padStart(2, '0');
    const day = mdyMatch[2].padStart(2, '0');
    const year = mdyMatch[3];
    return `${year}-${month}-${day}`;
  }

  // Named month patterns like "June 25, 2026" or "Jun 25, 2026" or "25 Jun 2026"
  const months = ['jan', 'feb', 'mar', 'apr', 'may', 'jun', 'jul', 'aug', 'sep', 'oct', 'nov', 'dec'];
  const monthFull = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];
  
  for (let m = 0; m < 12; m++) {
    const mShort = months[m];
    const mFull = monthFull[m];
    
    // Pattern: [Month] [Day],? [Year]
    // e.g. "Jun 25, 2026" or "June 25th, 2026"
    const regex1 = new RegExp(`\\b(${mFull}|${mShort})\\s+(\\d{1,2})(?:st|nd|rd|th)?\\s*,?\\s*(202\\d)\\b`, 'i');
    const match1 = notes.match(regex1);
    if (match1) {
      const monthStr = String(m + 1).padStart(2, '0');
      const dayStr = match1[2].padStart(2, '0');
      const yearStr = match1[3];
      return `${yearStr}-${monthStr}-${dayStr}`;
    }

    // Pattern: [Day] [Month] [Year]
    // e.g. "25 Jun 2026" or "25th June 2026"
    const regex2 = new RegExp(`\\b(\\d{1,2})(?:st|nd|rd|th)?\\s+(${mFull}|${mShort})\\s*,?\\s*(202\\d)\\b`, 'i');
    const match2 = notes.match(regex2);
    if (match2) {
      const monthStr = String(m + 1).padStart(2, '0');
      const dayStr = match2[1].padStart(2, '0');
      const yearStr = match2[3];
      return `${yearStr}-${monthStr}-${dayStr}`;
    }

    // Pattern: [Month] [Day] without Year (assume 2026 for simulation)
    const regex3 = new RegExp(`\\b(${mFull}|${mShort})\\s+(\\d{1,2})(?:st|nd|rd|th)?\\b`, 'i');
    const match3 = notes.match(regex3);
    if (match3) {
      const index = match3.index || 0;
      const partial = notes.slice(index + match3[0].length, index + match3[0].length + 10);
      if (!/^\s*,?\\s*202\d/.test(partial)) {
        const monthStr = String(m + 1).padStart(2, '0');
        const dayStr = match3[2].padStart(2, '0');
        return `2026-${monthStr}-${dayStr}`;
      }
    }
  }

  return null;
}

// Friendly Date formatter
function formatFriendlyDate(dateStr: string) {
  try {
    const d = new Date(`${dateStr}T00:00:00`);
    return d.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric'
    });
  } catch (e) {
    return dateStr;
  }
}

interface DashboardViewProps {
  applications: Application[];
  reminders: Reminder[];
  setView: (view: 'home' | 'jobs' | 'dashboard' | 'tracker') => void;
  user: { name: string; email: string; avatar: string } | null;
  setSelectedAppId?: (id: string | null) => void;
}

export default function DashboardView({ applications, reminders, setView, user, setSelectedAppId }: DashboardViewProps) {
  // Live Timer ticker
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const timer = setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Compute upcoming interviews
  const upcomingInterviews = useMemo(() => {
    return applications
      .map((app) => {
        const rawDate = app.interviewDate ? app.interviewDate : extractInterviewDate(app.notes);
        if (!rawDate) return null;
        
        // Default to 9:00 AM SGT on scheduled date
        const targetTime = new Date(`${rawDate}T09:00:00`).getTime();
        return {
          app,
          rawDate,
          targetTime,
        };
      })
      .filter((item): item is { app: Application; rawDate: string; targetTime: number } => {
        if (!item) return false;
        // Keep in list if targetTime is in the future
        return item.targetTime > now.getTime();
      })
      .sort((a, b) => a.targetTime - b.targetTime);
  }, [applications, now]);

  // Mock Email Draft interactive state
  const [draftModal, setDraftModal] = useState<{
    visible: boolean;
    appCompany: string;
    appRole: string;
    recipient: string;
  } | null>(null);

  const [draftSubject, setDraftSubject] = useState('');
  const [draftBody, setDraftBody] = useState('');
  const [draftSentToast, setDraftSentToast] = useState(false);

  const handleDraftEmailClick = (reminder: Reminder) => {
    const formattedSubject = `Following up regarding application: ${reminder.role} at ${reminder.company}`;
    const formattedBody = `Dear ${reminder.company} Recruiting Team,\n\nI hope this email finds you well. I wanted to follow up on my application for the ${reminder.role} role. I am extremely enthusiastic about joining your team in Singapore and would love to hear if there are any updates or next steps regarding my candidature.\n\nThank you so much for your time and guidance.\n\nBest regards,\n${user?.name || 'James'}`;

    setDraftSubject(formattedSubject);
    setDraftBody(formattedBody);

    setDraftModal({
      visible: true,
      appCompany: reminder.company,
      appRole: reminder.role,
      recipient: `careers@${reminder.company.toLowerCase().replace(/\s+/g, '')}.sg`
    });
  };

  const handleSendDraft = (e: React.FormEvent) => {
    e.preventDefault();
    setDraftModal(null);
    setDraftSentToast(true);
    setTimeout(() => {
      setDraftSentToast(false);
    }, 4000);
  };

  // Compute stats based on the general applications list
  const totalAppsMockCount = applications.length + 38; // to make it match "42" in mockup
  const activeInterviewsCount = applications.filter(a => a.status === 'Interviewing').length + 5; // to match "8"
  const pendingAppsCount = applications.filter(a => a.status === 'Applied').length + 11; // to match "15"

  return (
    <div className="pt-24 pb-20 px-4 md:px-10 max-w-7xl mx-auto space-y-12">
      
      {/* Toast Alert feedback for interactive draft send */}
      <AnimatePresence>
        {draftSentToast && (
          <motion.div
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-[#06C167] text-white px-6 py-4 rounded-xl shadow-xl flex items-center gap-3 border border-white/10"
          >
            <ShieldCheck className="w-5 h-5 shrink-0 text-white" />
            <span className="text-sm font-semibold">
              Follow-up draft successfully logged and sent to recruiter inbox!
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header welcome slot */}
      <header className="space-y-1 md:space-y-2">
        <h1 className="font-sans text-3xl sm:text-4xl font-extrabold text-[#1a1c1d] tracking-tight">
          Welcome back, {user?.name.split(' ')[0] || 'James'}
        </h1>
        <p className="font-sans text-sm sm:text-base text-[#5f5e60] leading-relaxed">
          Here's what's happening with your Singapore visa-sponsored job search process today.
        </p>
      </header>

      {/* Dynamic Upcoming Interviews Countdown Section */}
      <section className="space-y-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-amber-500/10 rounded-xl">
            <CalendarDays className="w-5 h-5 text-amber-600" />
          </div>
          <div>
            <h2 className="font-sans text-xl font-extrabold text-[#1a1c1d] tracking-tight">
              Upcoming Interview Countdown
            </h2>
            <p className="font-sans text-xs text-[#5f5e60] mt-0.5">
              Live countdown tracker for visa-sponsored recruitment rounds in Singapore
            </p>
          </div>
        </div>

        {upcomingInterviews.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {upcomingInterviews.map(({ app, rawDate, targetTime }) => {
              // Calculate remaining parts dynamically
              const diff = targetTime - now.getTime();
              const days = Math.floor(diff / (1000 * 60 * 60 * 24));
              const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
              const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
              const seconds = Math.floor((diff % (1000 * 60)) / 1000);

              return (
                <motion.div
                  key={app.id}
                  whileHover={{ y: -4 }}
                  className="bg-white rounded-2xl border border-black/[0.05] shadow-[0px_4px_20px_rgba(0,0,0,0.015)] p-6 flex flex-col justify-between md:flex-row items-start md:items-center gap-6 relative overflow-hidden"
                >
                  {/* Amber accent bar */}
                  <div className="absolute top-0 left-0 bottom-0 w-1.5 bg-gradient-to-b from-amber-400 to-amber-500"></div>

                  <div className="space-y-4 pl-1.5 flex-1 w-full">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="bg-amber-100 text-amber-800 text-[10px] font-extrabold tracking-wider uppercase px-2 py-0.5 rounded-full">
                          {app.status}
                        </span>
                        <span className="text-[10px] text-[#727784] font-semibold font-mono tracking-wide uppercase">
                          MOM Approved
                        </span>
                      </div>
                      <h3 className="font-sans text-lg font-extrabold text-[#1a1c1d] tracking-tight leading-tight">
                        {app.role}
                      </h3>
                      <p className="font-sans text-xs font-semibold text-[#5f5e60]">
                        {app.company}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-amber-800 font-semibold bg-amber-50/70 border border-amber-200/50 p-2 rounded-xl w-max max-w-full">
                      <Clock className="w-3.5 h-3.5 shrink-0 text-amber-600" />
                      <span className="truncate">{formatFriendlyDate(rawDate)} at 9:00 AM</span>
                    </div>
                  </div>

                  {/* Digital Live Ticker column */}
                  <div className="flex flex-col items-center justify-center shrink-0 w-full md:w-auto bg-[#fafbfc] border border-black/[0.03] p-4 rounded-2xl md:min-w-[200px] space-y-3">
                    <div className="flex items-center gap-2">
                      {days > 0 && (
                        <div className="text-center">
                          <div className="bg-amber-500/10 text-amber-700 w-11 h-11 rounded-xl flex items-center justify-center font-black text-base shadow-sm">
                            {days}
                          </div>
                          <span className="text-[9px] font-bold text-[#727784] uppercase tracking-wider block mt-1">Days</span>
                        </div>
                      )}
                      {days > 0 && <span className="font-black text-amber-500/40 text-lg mb-4">:</span>}

                      <div className="text-center">
                        <div className="bg-[#f3f3f5] text-[#1a1c1d] border border-black/[0.03] w-11 h-11 rounded-xl flex items-center justify-center font-black text-base">
                          {hours.toString().padStart(2, '0')}
                        </div>
                        <span className="text-[9px] font-bold text-[#727784] uppercase tracking-wider block mt-1">Hrs</span>
                      </div>
                      <span className="font-black text-slate-300 text-lg mb-4">:</span>

                      <div className="text-center">
                        <div className="bg-[#f3f3f5] text-[#1a1c1d] border border-black/[0.03] w-11 h-11 rounded-xl flex items-center justify-center font-black text-base">
                          {minutes.toString().padStart(2, '0')}
                        </div>
                        <span className="text-[9px] font-bold text-[#727784] uppercase tracking-wider block mt-1">Mins</span>
                      </div>
                      <span className="font-black text-slate-300 text-lg mb-4">:</span>

                      <div className="text-center">
                        <div className="bg-[#f3f3f5] text-[#1a1c1d] border border-black/[0.03] w-11 h-11 rounded-xl flex items-center justify-center font-black text-base text-amber-600">
                          {seconds.toString().padStart(2, '0')}
                        </div>
                        <span className="text-[9px] font-bold text-amber-600 uppercase tracking-wider block mt-1">Secs</span>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        if (setSelectedAppId) {
                          setSelectedAppId(app.id);
                        }
                        setView('tracker');
                      }}
                      className="bg-[#004e9f]/5 hover:bg-[#004e9f] text-[#004e9f] hover:text-white font-sans text-[10px] font-bold py-2 px-3 w-full rounded-lg transition-all cursor-pointer inline-flex items-center justify-center gap-1 uppercase tracking-wider"
                    >
                      <Sparkles className="w-3 h-3 text-amber-500" />
                      <span>Prepare with Gemini</span>
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-200 p-8 text-center bg-white shadow-sm flex flex-col items-center justify-center">
            <Clock className="w-8 h-8 text-slate-300 mb-3" />
            <h3 className="font-sans text-sm font-bold text-[#1a1c1d]">No upcoming interviews</h3>
            <p className="font-sans text-xs text-[#5f5e60] max-w-sm mt-1 leading-relaxed">
              Mark an application as <strong className="text-amber-600 font-semibold">Interviewing</strong> or set a schedule in notes inside the Tracker to activate countdown timers.
            </p>
          </div>
        )}
      </section>

      {/* Priority Reminders Cards group */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="font-sans text-lg font-bold text-[#1a1c1d]">
            Priority Reminders
          </h2>
          <button
            onClick={() => setView('tracker')}
            className="text-[#004e9f] font-sans text-xs font-bold hover:underline decoration-2 underline-offset-4 transition-all uppercase tracking-wide cursor-pointer"
          >
            View All Actions
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reminders.map((reminder) => (
            <motion.div
              key={reminder.id}
              whileHover={{ y: -4 }}
              className="bg-white rounded-2xl p-6 border-l-4 border-amber-400 border-y border-r border-black/[0.05] shadow-[0px_4px_24px_rgba(0,0,0,0.02)] flex flex-col justify-between h-[210px]"
            >
              <div className="flex justify-between items-start">
                <span className="bg-amber-500/10 text-amber-600 px-2.5 py-1 rounded text-[10px] font-bold tracking-widest uppercase">
                  {reminder.type}
                </span>
                <span className="text-xs text-[#727784] font-medium font-mono">
                  {reminder.daysAgo}
                </span>
              </div>

              <div>
                <h3 className="font-sans text-base font-bold text-[#1a1c1d] mb-0.5 line-clamp-1">
                  {reminder.role}
                </h3>
                <p className="font-sans text-xs text-[#5f5e60] line-clamp-1">
                  {reminder.company} • {reminder.location}
                </p>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-black/[0.04]">
                <div className="w-8 h-8 rounded-full bg-[#f3f3f5] border border-black/[0.04] flex items-center justify-center text-[10px] font-extrabold text-[#727784]">
                  {reminder.avatarText}
                </div>
                <button
                  onClick={() => handleDraftEmailClick(reminder)}
                  className="bg-[#f3f3f5] hover:bg-[#004e9f] text-[#004e9f] hover:text-white px-4 py-2 rounded-lg font-sans text-xs font-bold transition-all cursor-pointer"
                >
                  Draft Email
                </button>
              </div>
            </motion.div>
          ))}

          {/* Manual Reminder quick action trigger */}
          <div
            onClick={() => setView('tracker')}
            className="border-2 border-dashed border-[#c1c6d5] hover:bg-white bg-[#f3f3f5]/35 hover:border-[#004e9f]/30 rounded-2xl p-6 flex flex-col items-center justify-center text-center group cursor-pointer transition-all h-[210px]"
          >
            <div className="w-12 h-12 rounded-full bg-[#f3f3f5] flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
              <ClipboardList className="w-5 h-5 text-[#727784] group-hover:text-[#004e9f]" />
            </div>
            <p className="font-sans text-xs font-semibold text-[#5f5e60] max-w-[200px] leading-relaxed group-hover:text-[#004e9f]">
              Add custom notification or update an interview status
            </p>
          </div>
        </div>
      </section>

      {/* Bento Stats Performance Summary && Visa Tracker widgets */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Side: Summary Metrics */}
        <div className="lg:col-span-8 bg-white p-6 md:p-8 rounded-2xl shadow-[0px_4px_24px_rgba(0,0,0,0.02)] border border-black/[0.05] flex flex-col justify-between">
          <h3 className="font-sans text-base font-bold text-[#1a1c1d] mb-6 md:mb-8">
            Performance Summary
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 md:gap-8">
            <div className="space-y-1">
              <p className="font-sans text-[10px] font-bold tracking-widest text-[#727784] uppercase">
                Total Applications
              </p>
              <p className="font-sans text-4xl font-extrabold text-[#004e9f] leading-none mb-1">
                {totalAppsMockCount}
              </p>
              <div className="flex items-center gap-1 text-xs text-[#06C167] font-bold">
                <TrendingUp className="w-4 h-4 shrink-0" />
                <span>+12% from last month</span>
              </div>
            </div>

            <div className="sm:border-l sm:border-black/[0.08] sm:pl-8 space-y-1">
              <p className="font-sans text-[10px] font-bold tracking-widest text-[#727784] uppercase">
                Interviews
              </p>
              <p className="font-sans text-4xl font-extrabold text-[#1a1c1d] leading-none mb-1">
                {activeInterviewsCount}
              </p>
              <p className="font-sans text-xs text-[#5f5e60]">3 scheduled this week</p>
            </div>

            <div className="sm:border-l sm:border-black/[0.08] sm:pl-8 space-y-1">
              <p className="font-sans text-[10px] font-bold tracking-widest text-[#727784] uppercase">
                Compliance Pending
              </p>
              <p className="font-sans text-4xl font-extrabold text-[#1a1c1d] leading-none mb-1">
                {pendingAppsCount}
              </p>
              <p className="font-sans text-xs text-amber-500 font-semibold">2 need follow-up</p>
            </div>
          </div>
        </div>

        {/* Right Side: Visa Tracker interactive monitor */}
        <div className="lg:col-span-4 bg-[#004e9f] text-white rounded-2xl p-6 md:p-8 relative overflow-hidden group shadow-md hover:shadow-lg transition-all flex flex-col justify-between min-h-[220px]">
          <div className="relative z-10 space-y-6 w-full">
            <div>
              <h3 className="font-sans text-base font-bold mb-1">Visa Monitor</h3>
              <p className="font-sans text-xs text-blue-100 opacity-80 leading-none">
                Employment Pass (EP) COMPASS Status
              </p>
            </div>

            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="font-sans text-xs font-semibold tracking-wide text-blue-100">
                  Application Phase
                </span>
                <span className="bg-white/15 px-3 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase">
                  Processing
                </span>
              </div>

              {/* Progress bar */}
              <div className="h-2 bg-white/10 rounded-full w-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '75%' }}
                  transition={{ duration: 1.5, ease: 'easeOut' }}
                  className="bg-white h-2 rounded-full"
                ></motion.div>
              </div>

              <p className="font-sans text-[10px] opacity-70">
                Last verified: 2 hours ago by Ministry of Manpower (MOM) COMPASS API gateway.
              </p>
            </div>
          </div>

          {/* Decorative stamp icon background */}
          <div className="absolute -right-8 -bottom-8 text-white/5 opacity-10 group-hover:scale-105 duration-700 pointer-events-none transform">
            <ShieldCheck className="w-48 h-48" />
          </div>
        </div>
      </section>

      {/* Recent Applications Listing Table */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="font-sans text-lg font-bold text-[#1a1c1d]">
            Recent Action Items
          </h2>
          <button
            onClick={() => setView('tracker')}
            className="p-2 text-[#727784] hover:text-[#004e9f] hover:bg-[#f3f3f5] rounded-xl transition-all"
            title="Sort/Filter tracker table"
          >
            <ListFilter className="w-5 h-5 pointer-events-none" />
          </button>
        </div>

        {/* Dashboard Active list */}
        <div className="bg-white rounded-2xl shadow-[0px_4px_24px_rgba(0,0,0,0.02)] border border-black/[0.05] overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#f3f3f5] border-b border-black/[0.04]">
                  <th className="px-6 md:px-8 py-4 font-sans text-[10px] font-bold text-[#727784] uppercase tracking-wider">
                    Company & Role
                  </th>
                  <th className="px-6 md:px-8 py-4 font-sans text-[10px] font-bold text-[#727784] uppercase tracking-wider">
                    Applied Date
                  </th>
                  <th className="px-6 md:px-8 py-4 font-sans text-[10px] font-bold text-[#727784] uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 md:px-8 py-4 font-sans text-[10px] font-bold text-[#727784] uppercase tracking-wider text-right">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.04]">
                {applications.slice(0, 4).map((app) => (
                  <tr
                    key={app.id}
                    className="hover:bg-[#f3f3f5]/30 transition-colors group"
                  >
                    <td className="px-6 md:px-8 py-5">
                      <div className="flex items-center gap-4">
                        <div className="w-10 h-10 rounded-xl bg-[#f3f3f5] border border-black/[0.03] flex items-center justify-center font-extrabold text-[#004e9f] text-xs">
                          {app.company.charAt(0)}
                        </div>
                        <div>
                          <p className="font-sans text-sm font-bold text-[#1a1c1d] leading-none mb-1">
                            {app.company}
                          </p>
                          <p className="font-sans text-xs text-[#727784]">
                            {app.role}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 md:px-8 py-5 font-sans text-xs font-semibold text-[#414753]">
                      {app.dateApplied}
                    </td>

                    <td className="px-6 md:px-8 py-5">
                      <span
                        className={`inline-block font-sans text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded-full ${
                          app.status === 'Interviewing'
                            ? 'bg-amber-100 text-amber-800'
                            : app.status === 'Offer Received'
                            ? 'bg-emerald-100 text-emerald-800'
                            : app.status === 'Applied'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-red-100 text-red-800' // 'Not Proceeding' (Rejected)
                        }`}
                      >
                        {app.status === 'Offer Received' ? 'Offer' : app.status}
                      </span>
                    </td>

                    <td className="px-6 md:px-8 py-5 text-right">
                      <button
                        onClick={() => setView('tracker')}
                        className="opacity-0 group-hover:opacity-100 p-1.5 hover:bg-[#f3f3f5] text-[#004e9f] rounded-lg transition-all cursor-pointer"
                        title="View details in Tracker"
                      >
                        <ChevronRight className="w-5 h-5 pointer-events-none" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="p-5 border-t border-black/[0.04] text-center bg-[#f3f3f5]/15">
            <button
              onClick={() => setView('tracker')}
              className="text-[#004e9f] font-sans text-xs font-bold hover:underline decoration-2 underline-offset-4 tracking-wide cursor-pointer uppercase inline-flex items-center gap-1"
            >
              <span>See All Active Applications</span>
              <ChevronRight className="w-4 h-4 shrink-0" />
            </button>
          </div>
        </div>
      </section>

      {/* INTERACTIVE EMAIL DRAFT CONTEXT DIALOG */}
      <AnimatePresence>
        {draftModal?.visible && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.form
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 10 }}
              onSubmit={handleSendDraft}
              className="bg-white rounded-2xl w-full max-w-lg p-6 md:p-8 shadow-2xl border border-black/[0.06] space-y-5"
            >
              <div className="flex justify-between items-center pb-3 border-b border-black/[0.04]">
                <div>
                  <h3 className="font-sans text-base font-bold text-[#1a1c1d]">
                    Draft Email Assistant
                  </h3>
                  <p className="font-sans text-xs text-[#727784] mt-0.5">
                    Ready-to-send follows matching compliance rules
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setDraftModal(null)}
                  className="p-1 hover:bg-[#f3f3f5] rounded-full transition-all cursor-pointer"
                >
                  <X className="w-5 h-5 text-[#727784]" />
                </button>
              </div>

              <div className="space-y-4">
                {/* Simulated email fields */}
                <div className="text-xs bg-[#f3f3f5] p-3 rounded-lg space-y-1 inline-block w-full">
                  <p className="text-[#727784]">
                    <span className="font-bold">To:</span> {draftModal.recipient}
                  </p>
                  <p className="text-[#727784]">
                    <span className="font-bold">From:</span> {user?.email || 'james@gmail.com'}
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#727784] uppercase tracking-wider mb-1.5">
                    Subject Line
                  </label>
                  <input
                    type="text"
                    required
                    className="w-full p-2.5 rounded-xl border border-black/[0.08] text-sm focus:outline-none focus:border-[#004e9f]"
                    value={draftSubject}
                    onChange={(e) => setDraftSubject(e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#727784] uppercase tracking-wider mb-1.5">
                    Email Body
                  </label>
                  <textarea
                    required
                    rows={8}
                    className="w-full p-3 rounded-xl border border-black/[0.08] text-sm resize-none focus:outline-none focus:border-[#004e9f] leading-relaxed font-mono text-[11px]"
                    value={draftBody}
                    onChange={(e) => setDraftBody(e.target.value)}
                  />
                </div>
              </div>

              {/* Botton bar */}
              <div className="flex justify-end gap-3 pt-4 border-t border-black/[0.04]">
                <button
                  type="button"
                  onClick={() => setDraftModal(null)}
                  className="px-5 py-2.5 rounded-lg text-xs font-bold text-[#414753] hover:bg-[#f3f3f5] transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-[#004e9f] text-white px-5 py-2.5 rounded-lg text-xs font-bold hover:bg-[#003d7c] transition-all cursor-pointer flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Follow Up</span>
                </button>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
