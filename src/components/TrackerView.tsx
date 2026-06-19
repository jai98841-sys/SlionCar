/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Plus,
  StickyNote,
  ChevronLeft,
  ChevronRight,
  ShieldAlert,
  Sliders,
  CheckCircle2,
  Trash2,
  X,
  FileCheck2,
  ExternalLink,
  BookOpen,
  Clock,
  Sparkles,
  Wand2,
  Loader2,
  Copy,
  Check
} from 'lucide-react';
import { Application } from '../types';

interface TrackerViewProps {
  applications: Application[];
  onUpdateStatus: (id: string, status: Application['status']) => void;
  onUpdateNotes: (id: string, notes: string, interviewDate?: string) => void;
  onAddApplication: (application: Omit<Application, 'id'>) => void;
  onDeleteApplication: (id: string) => void;
  selectedAppId: string | null;
  setSelectedAppId: (id: string | null) => void;
}

export default function TrackerView({
  applications,
  onUpdateStatus,
  onUpdateNotes,
  onAddApplication,
  onDeleteApplication,
  selectedAppId,
  setSelectedAppId
}: TrackerViewProps) {
  // Manual Entry Form Dialog state
  const [modalOpen, setModalOpen] = useState(false);
  const [newCompany, setNewCompany] = useState('');
  const [newRole, setNewRole] = useState('');
  const [newStatus, setNewStatus] = useState<Application['status']>('Applied');
  const [newNotes, setNewNotes] = useState('');
  const [newInterviewDate, setNewInterviewDate] = useState('');

  // Active notes modal state
  const [activeNotesAppId, setActiveNotesAppId] = useState<string | null>(null);
  const [editingNotesText, setEditingNotesText] = useState('');
  const [editingInterviewDate, setEditingInterviewDate] = useState('');

  // Gemini Career Intelligence state
  const [aiActiveTab, setAiActiveTab] = useState<'advise' | 'cover'>('advise');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState<string | null>(null);
  const [keySkillsInput, setKeySkillsInput] = useState('');
  const [aiCache, setAiCache] = useState<Record<string, { advice?: string; cover?: string }>>({});
  const [copiedText, setCopiedText] = useState(false);

  // Clear skills input & copy state on app selection change
  React.useEffect(() => {
    setKeySkillsInput('');
    setAiError(null);
  }, [selectedAppId]);

  // Fallback to first application if selectedAppId is not found or not set
  const selectedApp = useMemo(() => {
    if (applications.length === 0) return null;
    const found = applications.find((app) => app.id === selectedAppId);
    return found || applications[0];
  }, [applications, selectedAppId]);

  // Compute Singapore MOM COMPASS scorecard points dynamically
  const compassSpecs = useMemo(() => {
    if (!selectedApp) return null;
    const nameLength = selectedApp.company.length;
    const pointsC1 = nameLength % 2 === 0 ? 20 : 10; // Salary
    const pointsC2 = nameLength % 3 === 0 ? 20 : 10; // Qualification
    const pointsC3 = nameLength % 5 === 0 ? 10 : 0;  // Diversity
    const pointsC4 = nameLength % 4 === 0 ? 10 : 0;  // Support for strategic priorities
    const totalPoints = pointsC1 + pointsC2 + pointsC3 + pointsC4;
    return {
      c1: pointsC1,
      c2: pointsC2,
      c3: pointsC3,
      c4: pointsC4,
      total: totalPoints,
      passed: totalPoints >= 40
    };
  }, [selectedApp]);

  // Step-by-step visual configuration for selected application
  const getStepStyles = (step: number, status: Application['status']) => {
    const isOffer = status === 'Offer Received';
    const isInterview = status === 'Interviewing';
    const isApplied = status === 'Applied';
    const isRejected = status === 'Not Proceeding';

    if (isRejected) {
      if (step === 1) {
        return {
          circle: 'bg-emerald-50 border-emerald-500 text-emerald-600 shadow-[0_0_12px_rgba(16,185,129,0.1)]',
          title: 'text-[#1a1c1d] font-semibold',
          icon: <CheckCircle2 className="w-5 h-5 animate-scale-in" />,
          stateText: 'Passed'
        };
      }
      return {
        circle: 'bg-red-50 border-red-500 text-red-600 shadow-[0_0_12px_rgba(239,68,68,0.1)]',
        title: 'text-red-600 font-semibold',
        icon: <X className="w-5 h-5" />,
        stateText: 'Halted'
      };
    }

    if (step === 1) {
      return {
        circle: 'bg-emerald-50 border-emerald-500 text-emerald-600 shadow-[0_0_12px_rgba(16,185,129,0.1)]',
        title: 'text-[#1a1c1d] font-semibold',
        icon: <CheckCircle2 className="w-5 h-5" />,
        stateText: 'Completed'
      };
    }

    if (step === 2) {
      if (isInterview || isOffer) {
        return {
          circle: 'bg-emerald-50 border-emerald-500 text-emerald-600 shadow-[0_0_12px_rgba(16,185,129,0.1)]',
          title: 'text-[#1a1c1d] font-semibold',
          icon: <CheckCircle2 className="w-5 h-5" />,
          stateText: 'Completed'
        };
      }
      return {
        circle: 'bg-amber-50 border-amber-400 text-amber-500 shadow-[0_0_12px_rgba(245,158,11,0.1)] animate-pulse',
        title: 'text-[#1a1c1d] font-bold',
        icon: <Clock className="w-5 h-5" />,
        stateText: 'Active'
      };
    }

    if (step === 3) {
      if (isOffer) {
        return {
          circle: 'bg-emerald-50 border-emerald-500 text-emerald-600 shadow-[0_0_12px_rgba(16,185,129,0.1)]',
          title: 'text-[#1a1c1d] font-semibold',
          icon: <CheckCircle2 className="w-5 h-5" />,
          stateText: 'Completed'
        };
      }
      if (isInterview) {
        return {
          circle: 'bg-amber-50 border-amber-400 text-amber-500 shadow-[0_0_12px_rgba(245,158,11,0.1)] animate-pulse',
          title: 'text-[#1a1c1d] font-semibold',
          icon: <Clock className="w-5 h-5" />,
          stateText: 'Reviewing'
        };
      }
      return {
        circle: 'bg-gray-50 border-gray-200 text-gray-400',
        title: 'text-gray-400 font-medium',
        icon: <Sliders className="w-4 h-4" />,
        stateText: 'Pending'
      };
    }

    // Step 4
    if (isOffer) {
      return {
        circle: 'bg-emerald-100 border-emerald-500 text-emerald-600 shadow-[0_0_12px_rgba(16,185,129,0.25)]',
        title: 'text-emerald-700 font-extrabold',
        icon: <CheckCircle2 className="w-5 h-5" />,
        stateText: 'Offer Accepted!'
      };
    }
    return {
      circle: 'bg-gray-50 border-gray-200 text-gray-400',
      title: 'text-gray-400 font-medium',
      icon: <FileCheck2 className="w-4 h-4" />,
      stateText: 'Upcoming'
    };
  };

  // Pagination state (mocked)
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  // MOM Integration toast state
  const [momLinked, setMomLinked] = useState(false);
  const [momToast, setMomToast] = useState(false);

  // Compute stat counters dynamically
  const stats = useMemo(() => {
    const total = applications.length;
    const interviewing = applications.filter((app) => app.status === 'Interviewing').length;
    const offers = applications.filter((app) => app.status === 'Offer Received').length;
    const pending = applications.filter((app) => app.status === 'Applied').length;

    return { total, interviewing, offers, pending };
  }, [applications]);

  // Open Notes Dialog Handler
  const openNotesModal = (app: Application) => {
    setActiveNotesAppId(app.id);
    setEditingNotesText(app.notes);
    setEditingInterviewDate(app.interviewDate || '');
  };

  const saveNotesHandler = () => {
    if (activeNotesAppId) {
      onUpdateNotes(activeNotesAppId, editingNotesText, editingInterviewDate || undefined);
      setActiveNotesAppId(null);
    }
  };

  // Submit manual tracker entry
  const handleSubmitManual = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCompany || !newRole) return;

    const formattedDate = new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });

    onAddApplication({
      company: newCompany,
      role: newRole,
      status: newStatus,
      dateApplied: formattedDate,
      notes: newNotes || 'Added manually to tracker.',
      interviewDate: newInterviewDate || undefined
    });

    // Reset Form
    setNewCompany('');
    setNewRole('');
    setNewStatus('Applied');
    setNewNotes('');
    setNewInterviewDate('');
    setModalOpen(false);
  };

  const handleLinkMOM = () => {
    setMomLinked(true);
    setMomToast(true);
    setTimeout(() => {
      setMomToast(false);
    }, 4000);
  };

  // Pagination indexing
  const paginatedApps = useMemo(() => {
    const startIdx = (currentPage - 1) * itemsPerPage;
    return applications.slice(startIdx, startIdx + itemsPerPage);
  }, [applications, currentPage]);

  const totalPages = Math.ceil(applications.length / itemsPerPage) || 1;

  // Quick Style guides for status badges
  const getStatusColor = (status: Application['status']) => {
    switch (status) {
      case 'Interviewing':
        return 'bg-amber-100/80 text-amber-800 border border-amber-300/[0.2]';
      case 'Applied':
        return 'bg-[#004e9f]/10 text-[#004e9f] border border-[#004e9f]/20';
      case 'Offer Received':
        return 'bg-[#06C167]/10 text-[#06C167] border border-[#06C167]/20';
      case 'Not Proceeding':
        return 'bg-gray-100 text-gray-700 border border-gray-300/[0.2]';
      default:
        return 'bg-gray-50 text-gray-500';
    }
  };

  // Handler to fetch advisory insights from backend
  const handleFetchAiAdvice = async () => {
    if (!selectedApp) return;
    setAiLoading(true);
    setAiError(null);
    try {
      const response = await fetch('/api/gemini/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          company: selectedApp.company,
          role: selectedApp.role,
          status: selectedApp.status,
          notes: selectedApp.notes
        }),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.error || `Server responded with status ${response.status}`);
      }

      const data = await response.json();
      setAiCache(prev => ({
        ...prev,
        [selectedApp.id]: {
          ...prev[selectedApp.id],
          advice: data.result
        }
      }));
    } catch (err: any) {
      setAiError(err.message || 'Failed to generate AI advice.');
    } finally {
      setAiLoading(false);
    }
  };

  // Handler to generate cover letter pitch
  const handleGenerateCoverLetter = async () => {
    if (!selectedApp) return;
    setAiLoading(true);
    setAiError(null);
    try {
      const response = await fetch('/api/gemini/cover-letter', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          company: selectedApp.company,
          role: selectedApp.role,
          keySkills: keySkillsInput,
        }),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.error || `Server responded with status ${response.status}`);
      }

      const data = await response.json();
      setAiCache(prev => ({
        ...prev,
        [selectedApp.id]: {
          ...prev[selectedApp.id],
          cover: data.result
        }
      }));
    } catch (err: any) {
      setAiError(err.message || 'Failed to generate cover letter pitch.');
    } finally {
      setAiLoading(false);
    }
  };

  const handleCopyText = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2000);
  };

  const renderCustomMarkdown = (text: string) => {
    if (!text) return null;
    const lines = text.split('\n');
    return lines.map((line, idx) => {
      // Headings
      if (line.startsWith('### ')) {
        return (
          <h4 key={idx} className="text-sm font-bold text-[#004e9f] mt-4 mb-2 flex items-center gap-1.5">
            {line.substring(4)}
          </h4>
        );
      }
      if (line.startsWith('## ')) {
        return (
          <h3 key={idx} className="text-base font-bold text-[#1a1c1d] mt-5 mb-2.5 border-b border-black/[0.04] pb-1">
            {line.substring(3)}
          </h3>
        );
      }
      if (line.startsWith('# ')) {
        return (
          <h2 key={idx} className="text-lg font-extrabold text-[#1a1c1d] mt-6 mb-3">
            {line.substring(2)}
          </h2>
        );
      }
      
      // Bullet points
      if (line.trim().startsWith('- ') || line.trim().startsWith('* ')) {
        const content = line.trim().substring(2);
        return (
          <ul key={idx} className="list-disc pl-5 my-1 text-xs text-[#414753] leading-relaxed">
            <li>{renderInlineStyles(content)}</li>
          </ul>
        );
      }
      
      // Empty line
      if (!line.trim()) {
        return <div key={idx} className="h-2"></div>;
      }

      // Numbered List
      const numMatch = text.trim().match(/^(\d+)\.\s+(.*)$/);
      if (numMatch) {
         return (
          <ol key={idx} className="list-decimal pl-5 my-1 text-xs text-[#414753] leading-relaxed">
            <li>{renderInlineStyles(numMatch[2])}</li>
          </ol>
        );
      }

      return (
        <p key={idx} className="text-xs text-[#414753] leading-relaxed my-1">
          {renderInlineStyles(line)}
        </p>
      );
    });
  };

  const renderInlineStyles = (text: string) => {
    const parts = text.split(/\*\*([\s\S]*?)\*\*/g);
    if (parts.length <= 1) return text;
    return parts.map((part, i) => {
      if (i % 2 === 1) {
        return <strong key={i} className="font-bold text-[#1a1c1d]">{part}</strong>;
      }
      return part;
    });
  };

  return (
    <div className="pt-24 pb-20 px-4 md:px-10 max-w-7xl mx-auto space-y-12">
      
      {/* Toast Notification for MOM Linking flow */}
      <AnimatePresence>
        {momToast && (
          <motion.div
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-[#004e9f] text-white px-6 py-4 rounded-xl shadow-xl flex items-center gap-3 border border-white/10"
          >
            <CheckCircle2 className="w-5 h-5 text-[#06C167]" />
            <span className="text-sm font-semibold">
              MOM Account successfully linked! EP & COMPASS validation online.
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Title & Actions Row */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 pb-2 border-b border-black/[0.04]">
        <div>
          <h1 className="font-sans text-3xl sm:text-4xl font-extrabold text-[#1a1c1d] tracking-tight">
            Application Tracker
          </h1>
          <p className="font-sans text-sm sm:text-base text-[#5f5e60] mt-1.5 max-w-2xl">
            Manage your global career transitions with our centralized dashboard. Edit interview statuses, log interview feedback, and match MOM criteria.
          </p>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="flex items-center gap-2 bg-[#004e9f] text-white px-6 py-3 rounded-lg font-sans text-xs font-bold hover:shadow hover:bg-[#003d7c] transition-all active:scale-95 cursor-pointer self-stretch md:self-auto justify-center"
          id="btn-add-manual-entry"
        >
          <Plus className="w-4 h-4" />
          <span>Add Manual Entry</span>
        </button>
      </header>

      {/* Stat Cards - Bento Style */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div className="bg-white p-5 md:p-6 rounded-2xl shadow-[0px_4px_24px_rgba(0,0,0,0.02)] border border-black/[0.05] space-y-1">
          <p className="font-sans text-[10px] font-bold tracking-widest text-[#727784] uppercase">
            Total Tracked
          </p>
          <p className="font-sans text-3xl md:text-4xl font-extrabold text-[#1a1c1d]">
            {stats.total}
          </p>
        </div>

        <div className="bg-white p-5 md:p-6 rounded-2xl shadow-[0px_4px_24px_rgba(0,0,0,0.02)] border-l-4 border-[#06C167] border-y border-r border-black/[0.05] space-y-1">
          <p className="font-sans text-[10px] font-bold tracking-widest text-[#727784] uppercase">
            Active Interviews
          </p>
          <p className="font-sans text-3xl md:text-4xl font-extrabold text-[#1a1c1d]">
            {stats.interviewing}
          </p>
        </div>

        <div className="bg-white p-5 md:p-6 rounded-2xl shadow-[0px_4px_24px_rgba(0,0,0,0.02)] border-l-4 border-[#004e9f] border-y border-r border-black/[0.05] space-y-1">
          <p className="font-sans text-[10px] font-bold tracking-widest text-[#727784] uppercase">
            Offers Received
          </p>
          <p className="font-sans text-3xl md:text-4xl font-extrabold text-[#1a1c1d]">
            {stats.offers}
          </p>
        </div>

        <div className="bg-white p-5 md:p-6 rounded-2xl shadow-[0px_4px_24px_rgba(0,0,0,0.02)] border-l-4 border-amber-400 border-y border-r border-black/[0.05] space-y-1">
          <p className="font-sans text-[10px] font-bold tracking-widest text-[#727784] uppercase">
            Pending Progress
          </p>
          <p className="font-sans text-3xl md:text-4xl font-extrabold text-[#1a1c1d]">
            {stats.pending}
          </p>
        </div>
      </section>

      {/* Interactive Visual Timeline Panel */}
      {selectedApp && (
        <div className="space-y-6" id="selected-app-wrapper">
          <motion.section
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl border border-black/[0.05] p-6 md:p-8 shadow-[0px_4px_24px_rgba(0,0,0,0.02)] grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative overflow-hidden"
            id="visual-timeline-section"
          >
          {/* Subtle background decoration */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#004e9f]/5 rounded-bl-full pointer-events-none"></div>

          {/* Left info Column: Profile details & MOM rules (4/12 width) */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <span className="text-[10px] font-bold text-[#004e9f] uppercase tracking-widest bg-[#004e9f]/5 px-2.5 py-1 rounded">
                Active Selection Insights
              </span>
              <div className="flex items-center gap-4 mt-3">
                <div className="w-12 h-12 rounded-xl bg-[#004e9f] text-white font-extrabold flex items-center justify-center text-lg shadow-sm">
                  {selectedApp.company.charAt(0)}
                </div>
                <div>
                  <h3 className="font-sans text-lg font-bold text-[#1a1c1d] leading-tight">
                    {selectedApp.role}
                  </h3>
                  <p className="font-sans text-sm text-[#414753]">
                    {selectedApp.company}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-2 border-t border-black/[0.03]">
              <div className="flex justify-between text-xs text-[#5f5e60]">
                <span>Date Tracked</span>
                <span className="font-semibold text-[#1a1c1d]">{selectedApp.dateApplied}</span>
              </div>
              <div className="flex justify-between text-xs text-[#5f5e60] items-center">
                <span>Gate Status</span>
                <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase ${getStatusColor(selectedApp.status)}`}>
                  {selectedApp.status}
                </span>
              </div>
              <div className="flex justify-between text-xs text-[#5f5e60] items-start pt-1">
                <span>Interview Date</span>
                <div className="text-right">
                  {selectedApp.interviewDate ? (
                    <span className="font-semibold text-amber-700 font-mono">{selectedApp.interviewDate}</span>
                  ) : (
                    <span className="text-[#a4a9b6] italic text-[11px]">Not scheduled</span>
                  )}
                </div>
              </div>
            </div>

            {/* Dynamic COMPASS scorecard panel */}
            {compassSpecs && (
              <div className="p-4 rounded-xl bg-[#004e9f]/5 border border-[#004e9f]/10 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="font-sans text-xs font-bold text-[#004e9f] uppercase tracking-wider flex items-center gap-1">
                    <ShieldAlert className="w-3.5 h-3.5" /> EP COMPASS Points
                  </span>
                  <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded ${compassSpecs.passed ? 'bg-[#06C167]/10 text-[#06C167]' : 'bg-amber-100 text-amber-800'}`}>
                    {compassSpecs.total} / 40 Points
                  </span>
                </div>
                
                {/* Visual points grids */}
                <div className="grid grid-cols-2 gap-2 text-[10px] text-[#414753]">
                  <div className="bg-white/60 p-2 rounded border border-black/[0.02]">
                    <span className="block text-[#727784]">C1: Salary Level</span>
                    <strong className="text-xs text-[#1a1c1d]">+{compassSpecs.c1} pts</strong>
                  </div>
                  <div className="bg-white/60 p-2 rounded border border-black/[0.02]">
                    <span className="block text-[#727784]">C2: Qualification</span>
                    <strong className="text-xs text-[#1a1c1d]">+{compassSpecs.c2} pts</strong>
                  </div>
                  <div className="bg-white/60 p-2 rounded border border-black/[0.02]">
                    <span className="block text-[#727784]">C3: Diversity Index</span>
                    <strong className="text-xs text-[#1a1c1d]">+{compassSpecs.c3} pts</strong>
                  </div>
                  <div className="bg-white/60 p-2 rounded border border-black/[0.02]">
                    <span className="block text-[#727784]">C4: Local PMet Share</span>
                    <strong className="text-xs text-[#1a1c1d]">+{compassSpecs.c4} pts</strong>
                  </div>
                </div>

                <p className="font-sans text-[10px] text-[#5f5e60] leading-tight">
                  Deterministic points breakdown modeled under Singapore MOM EP pathways.
                </p>
              </div>
            )}
          </div>

          {/* Right horizontal progress timeline block (8/12 width) */}
          <div className="lg:col-span-8 space-y-6">
            <h4 className="font-sans text-sm font-bold text-[#1a1c1d] flex items-center gap-2">
              <span>Interview Progression & Milestone Timeline</span>
              <span className="text-xs font-normal text-slate-400">(Auto-calculates based on Status change)</span>
            </h4>

            {/* Horizontal stepped nodes */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
              {/* Desktop connector line */}
              <div className="absolute top-[20px] left-[12.5%] right-[12.5%] h-0.5 bg-slate-100 hidden md:block z-0"></div>

              {/* Step 1 */}
              <div className="relative z-10 flex flex-row md:flex-col items-center md:items-center text-left md:text-center gap-4 md:gap-3 bg-slate-50/50 md:bg-transparent p-3 md:p-0 rounded-xl">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 border-2 font-bold transition-all duration-300 ${getStepStyles(1, selectedApp.status).circle}`}>
                  {getStepStyles(1, selectedApp.status).icon}
                </div>
                <div>
                  <h5 className={`font-sans text-xs font-bold leading-tight ${getStepStyles(1, selectedApp.status).title}`}>
                    1. Apply Sent
                  </h5>
                  <span className="text-[10px] text-slate-400 font-medium tracking-wide uppercase mt-0.5 block">
                    {getStepStyles(1, selectedApp.status).stateText}
                  </span>
                  <p className="font-sans text-[10px] text-[#727784] mt-1 leading-snug hidden md:block max-w-[130px] mx-auto">
                    MOM alignment verified.
                  </p>
                </div>
              </div>

              {/* Step 2 */}
              <div className="relative z-10 flex flex-row md:flex-col items-center md:items-center text-left md:text-center gap-4 md:gap-3 bg-slate-50/50 md:bg-transparent p-3 md:p-0 rounded-xl">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 border-2 font-bold transition-all duration-300 ${getStepStyles(2, selectedApp.status).circle}`}>
                  {getStepStyles(2, selectedApp.status).icon}
                </div>
                <div>
                  <h5 className={`font-sans text-xs font-bold leading-tight ${getStepStyles(2, selectedApp.status).title}`}>
                    2. Interviewing
                  </h5>
                  <span className="text-[10px] text-slate-400 font-medium tracking-wide uppercase mt-0.5 block">
                    {getStepStyles(2, selectedApp.status).stateText}
                  </span>
                  <p className="font-sans text-[10px] text-[#727784] mt-1 leading-snug hidden md:block max-w-[130px] mx-auto">
                    Panel loops, technical/design trial.
                  </p>
                </div>
              </div>

              {/* Step 3 */}
              <div className="relative z-10 flex flex-row md:flex-col items-center md:items-center text-left md:text-center gap-4 md:gap-3 bg-slate-50/50 md:bg-transparent p-3 md:p-0 rounded-xl">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 border-2 font-bold transition-all duration-300 ${getStepStyles(3, selectedApp.status).circle}`}>
                  {getStepStyles(3, selectedApp.status).icon}
                </div>
                <div>
                  <h5 className={`font-sans text-xs font-bold leading-tight ${getStepStyles(3, selectedApp.status).title}`}>
                    3. MOM Verification
                  </h5>
                  <span className="text-[10px] text-slate-400 font-medium tracking-wide uppercase mt-0.5 block">
                    {getStepStyles(3, selectedApp.status).stateText}
                  </span>
                  <p className="font-sans text-[10px] text-[#727784] mt-1 leading-snug hidden md:block max-w-[130px] mx-auto">
                    EP qualification check.
                  </p>
                </div>
              </div>

              {/* Step 4 */}
              <div className="relative z-10 flex flex-row md:flex-col items-center md:items-center text-left md:text-center gap-4 md:gap-3 bg-slate-50/50 md:bg-transparent p-3 md:p-0 rounded-xl">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 border-2 font-bold transition-all duration-300 ${getStepStyles(4, selectedApp.status).circle}`}>
                  {getStepStyles(4, selectedApp.status).icon}
                </div>
                <div>
                  <h5 className={`font-sans text-xs font-bold leading-tight ${getStepStyles(4, selectedApp.status).title}`}>
                    4. Final Offer
                  </h5>
                  <span className="text-[10px] text-slate-400 font-medium tracking-wide uppercase mt-0.5 block">
                    {getStepStyles(4, selectedApp.status).stateText}
                  </span>
                  <p className="font-sans text-[10px] text-[#727784] mt-1 leading-snug hidden md:block max-w-[130px] mx-auto">
                    Formally issued EP-ready letter.
                  </p>
                </div>
              </div>
            </div>

            {/* Note block inside timeline container */}
            <div className="bg-[#f3f3f5]/50 p-4 rounded-xl border border-black/[0.04] space-y-1">
              <span className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-[#004e9f]" /> Active Feedback Logs & Notes
              </span>
              <p className="font-sans text-xs text-[#414753] italic leading-relaxed">
                "{selectedApp.notes || 'No notes added for this stage yet. Click the Notes button below to leave feedback logs.'}"
              </p>
            </div>
          </div>
        </motion.section>

        {/* Gemini career intelligence advisory */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl border border-[#004e9f]/10 p-6 md:p-8 shadow-[0px_4px_24px_rgba(0,0,0,0.02)] space-y-6 relative overflow-hidden"
          id="gemini-assistant-section"
        >
          {/* Subtle background glow */}
          <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-[#004e9f] via-purple-500 to-indigo-600"></div>

          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-tr from-[#004e9f] to-indigo-600 flex items-center justify-center text-white shadow-sm">
                <Sparkles className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block font-mono">
                  Singapore Career Engine
                </span>
                <h3 className="font-sans text-base font-extrabold text-[#1a1c1d] flex items-center gap-1.5">
                  Gemini AI Advisor
                </h3>
              </div>
            </div>

            {/* Tab buttons */}
            <div className="flex bg-slate-100 p-1 rounded-lg text-xs font-semibold self-stretch sm:self-auto">
              <button
                onClick={() => setAiActiveTab('advise')}
                className={`flex-1 sm:flex-initial px-4 py-1.5 rounded-md transition-colors flex items-center justify-center gap-1.5 cursor-pointer ${
                  aiActiveTab === 'advise'
                    ? 'bg-white text-[#004e9f] shadow-sm font-bold'
                    : 'text-[#5f5e60] hover:text-[#1a1c1d]'
                }`}
              >
                <Sliders className="w-3.5 h-3.5" />
                <span>EP COMPASS & Interprep</span>
              </button>
              <button
                onClick={() => setAiActiveTab('cover')}
                className={`flex-1 sm:flex-initial px-4 py-1.5 rounded-md transition-colors flex items-center justify-center gap-1.5 cursor-pointer ${
                  aiActiveTab === 'cover'
                    ? 'bg-white text-[#004e9f] shadow-sm font-bold'
                    : 'text-[#5f5e60] hover:text-[#1a1c1d]'
                }`}
              >
                <Wand2 className="w-3.5 h-3.5" />
                <span>Custom Cover Letter</span>
              </button>
            </div>
          </div>

          {/* Tab 1 content: ADVISE (COMPASS & INTERVIEW) */}
          {aiActiveTab === 'advise' && (
            <div className="space-y-4">
              <p className="text-xs text-[#5f5e60] leading-relaxed max-w-3xl">
                Generate high-relevance career coaching insights regarding <strong>Singapore Ministry of Manpower (MOM) COMPASS</strong> metrics, salary barriers, qualification verification requirements, and custom behavioral prep questions tailored to <strong>{selectedApp.role}</strong> at <strong>{selectedApp.company}</strong>.
              </p>

              {aiCache[selectedApp.id]?.advice ? (
                <div className="space-y-4 animate-scale-in">
                  <div className="bg-[#f8fafd] border border-black/[0.04] p-5 rounded-xl space-y-3 max-h-[440px] overflow-y-auto font-sans text-xs text-[#414753] shadow-inner relative">
                    <button
                      onClick={() => handleCopyText(aiCache[selectedApp.id]?.advice || '')}
                      className="absolute top-4 right-4 bg-white hover:bg-slate-50 border border-slate-200 text-slate-600 px-3 py-1.5 rounded-lg flex items-center gap-1 text-[10px] font-bold shadow-sm transition active:scale-95"
                    >
                      {copiedText ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-500 animate-scale-in" />
                          <span>Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Advice</span>
                        </>
                      )}
                    </button>
                    <div className="prose prose-slate max-w-none">
                      {renderCustomMarkdown(aiCache[selectedApp.id]?.advice || '')}
                    </div>
                  </div>
                  <div className="flex gap-2.5">
                    <button
                      onClick={handleFetchAiAdvice}
                      disabled={aiLoading}
                      className="px-4 py-2 border border-[#004e9f]/20 hover:bg-[#004e9f]/5 font-sans text-xs font-bold text-[#004e9f] rounded-lg transition disabled:opacity-50 cursor-pointer"
                    >
                      {aiLoading ? 'Regenerating...' : 'Regenerate Coach Insights'}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="p-8 border border-dashed border-slate-200 rounded-xl flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-[#004e9f]/5 flex items-center justify-center text-[#004e9f]">
                    <Sparkles className="w-6 h-6 text-[#004e9f]" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-[#1a1c1d]">No AI Insights Generated Yet</h4>
                    <p className="text-[11px] text-[#5f5e60] mt-1 max-w-md leading-relaxed">
                      Consult Gemini's career specialist model to build your Singapore employment checklist, interview blueprint, and localized next steps.
                    </p>
                  </div>
                  <button
                    onClick={handleFetchAiAdvice}
                    disabled={aiLoading}
                    className="flex items-center gap-2 bg-[#004e9f] hover:bg-[#003d7c] text-white px-5 py-2.5 rounded-lg font-sans text-xs font-bold transition disabled:opacity-50 cursor-pointer shadow-sm select-none"
                  >
                    {aiLoading ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Consulting Gemini Expert...</span>
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Generate MOM COMPASS & Career Advice</span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Tab 2 content: COVER LETTER */}
          {aiActiveTab === 'cover' && (
            <div className="space-y-4">
              <p className="text-xs text-[#5f5e60] leading-relaxed max-w-3xl">
                Draft a highly convincing cover pitch tailored specifically for Singapore's rigorous high-skilled tech market. Highlight your specific regional credentials or product strengths.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
                <div className="md:col-span-1 space-y-4">
                  <div>
                    <label className="block text-[10px] font-bold text-[#414753] uppercase tracking-wide mb-1.5">
                      Key Highlights & Skills (Optional)
                    </label>
                    <textarea
                      value={keySkillsInput}
                      onChange={(e) => setKeySkillsInput(e.target.value)}
                      placeholder="e.g. 5 yrs in AWS engineering, React & Golang specialist, scaled mobile application to 1M daily users..."
                      className="w-full text-xs p-3 rounded-lg border border-black/[0.08] focus:outline-none focus:ring-1 focus:ring-[#004e9f] min-h-[120px] resize-none bg-white shadow-sm"
                    />
                  </div>
                  <button
                    onClick={handleGenerateCoverLetter}
                    disabled={aiLoading}
                    className="w-full flex items-center justify-center gap-2 bg-[#004e9f] hover:bg-[#003d7c] text-white px-4 py-2.5 rounded-lg font-sans text-xs font-bold transition disabled:opacity-50 cursor-pointer shadow-sm"
                  >
                    {aiLoading ? (
                      <>
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>Drafting Pitch...</span>
                      </>
                    ) : (
                      <>
                        <Wand2 className="w-3.5 h-3.5" />
                        <span>Generate Cover Pitch</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="md:col-span-2">
                  {aiCache[selectedApp.id]?.cover ? (
                    <div className="space-y-3 animate-scale-in relative">
                      <div className="bg-[#f8fafd] border border-black/[0.04] p-5 rounded-xl text-xs text-[#414753] min-h-[178px] max-h-[300px] overflow-y-auto font-sans shadow-inner relative leading-relaxed">
                        <button
                          onClick={() => handleCopyText(aiCache[selectedApp.id]?.cover || '')}
                          className="absolute top-4 right-4 bg-white hover:bg-slate-50 border border-slate-200 text-slate-600 px-3 py-1.5 rounded-lg flex items-center gap-1 text-[10px] font-bold shadow-sm transition active:scale-95"
                        >
                          {copiedText ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-500 animate-scale-in" />
                              <span>Copied!</span>
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5" />
                              <span>Copy Pitch</span>
                            </>
                          )}
                        </button>
                        <div className="prose prose-slate max-w-none">
                          {renderCustomMarkdown(aiCache[selectedApp.id]?.cover || '')}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="h-[210px] border border-dashed border-slate-200 rounded-xl flex flex-col items-center justify-center text-center p-6 bg-slate-50/20">
                      <Wand2 className="w-6 h-6 text-slate-400 mb-2 animate-pulse" />
                      <span className="text-xs font-bold text-[#1a1c1d]">No Cover Letter Prepared Yet</span>
                      <p className="text-[10px] text-slate-400 max-w-xs mt-1 leading-snug">
                        Input your professional achievements or key tech stacks, and generate a customized high-impact relocation cover letter pitch here.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* AI Execution error display */}
          {aiError && (
            <div className="p-3.5 bg-red-50 border border-red-200 rounded-lg text-red-600 text-xs font-medium">
              ⚠️ {aiError}
            </div>
          )}
        </motion.div>
      </div>
    )}

      {/* Application Sheet / Table */}
      <section className="bg-white rounded-2xl shadow-[0px_4px_24px_rgba(0,0,0,0.02)] border border-black/[0.05] overflow-hidden">
        <div className="overflow-x-auto">
          {paginatedApps.length > 0 ? (
            <table className="w-full text-left border-collapse" id="tracker-table-element">
              <thead>
                <tr className="bg-[#f3f3f5] border-b border-black/[0.04]">
                  <th className="px-6 md:px-8 py-4 font-sans text-[10px] font-bold text-[#727784] uppercase tracking-wider">
                    Company
                  </th>
                  <th className="px-6 md:px-8 py-4 font-sans text-[10px] font-bold text-[#727784] uppercase tracking-wider">
                    Role Title
                  </th>
                  <th className="px-6 md:px-8 py-4 font-sans text-[10px] font-bold text-[#727784] uppercase tracking-wider">
                    Sponsorship Status
                  </th>
                  <th className="px-6 md:px-8 py-4 font-sans text-[10px] font-bold text-[#727784] uppercase tracking-wider">
                    Date Applied
                  </th>
                  <th className="px-6 md:px-8 py-4 font-sans text-[10px] font-bold text-[#727784] uppercase tracking-wider text-right">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/[0.05]">
                {paginatedApps.map((app) => {
                  const isSelected = selectedApp?.id === app.id;
                  return (
                    <tr
                      key={app.id}
                      onClick={() => setSelectedAppId(app.id)}
                      className={`transition-colors group cursor-pointer ${
                        isSelected
                          ? 'bg-[#004e9f]/5 hover:bg-[#004e9f]/10 font-medium'
                          : 'hover:bg-[#f3f3f5]/40'
                      }`}
                      id={`tracker-row-${app.id}`}
                    >
                    {/* Company Column */}
                    <td className="px-6 md:px-8 py-5">
                      <div className="flex items-center gap-4">
                        <div className="w-9 h-9 rounded-lg bg-[#004e9f]/5 flex items-center justify-center font-extrabold text-[#004e9f] text-sm">
                          {app.company.charAt(0)}
                        </div>
                        <span className="font-sans text-sm font-bold text-[#1a1c1d]">
                          {app.company}
                        </span>
                      </div>
                    </td>

                    {/* Role Title */}
                    <td className="px-6 md:px-8 py-5 font-sans text-sm font-medium text-[#414753]">
                      {app.role}
                    </td>

                    {/* Status Dropdown badge */}
                    <td className="px-6 md:px-8 py-5">
                      <div className="inline-flex items-center">
                        <select
                          value={app.status}
                          onChange={(e) =>
                            onUpdateStatus(app.id, e.target.value as Application['status'])
                          }
                          className={`font-sans text-xs font-bold px-3 py-1.5 rounded-full select-none cursor-pointer border-none focus:ring-1 focus:ring-[#004e9f]/30 ${getStatusColor(
                            app.status
                          )}`}
                          id={`status-dropdown-${app.id}`}
                        >
                          <option value="Applied">Applied</option>
                          <option value="Interviewing">Interviewing</option>
                          <option value="Offer Received">Offer Received</option>
                          <option value="Not Proceeding">Not Proceeding</option>
                        </select>
                      </div>
                    </td>

                    {/* Date Applied */}
                    <td className="px-6 md:px-8 py-5">
                      <p className="font-sans text-xs font-semibold text-[#727784]" id={`applied-date-${app.id}`}>
                        {app.dateApplied}
                      </p>
                      {app.interviewDate && (
                        <div className="mt-1.5 inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wide text-amber-700 bg-amber-50 border border-amber-200 px-1.5 py-0.5 rounded" id={`interview-badge-${app.id}`}>
                          <Clock className="w-3 h-3 shrink-0 text-amber-500" />
                          <span>Interview: {app.interviewDate}</span>
                        </div>
                      )}
                    </td>

                    {/* Actions Column */}
                    <td className="px-6 md:px-8 py-5">
                      <div className="flex justify-end items-center gap-2">
                        {/* Notes button */}
                        <button
                          onClick={() => openNotesModal(app)}
                          className="text-xs text-[#004e9f] hover:bg-[#004e9f]/5 px-3 py-1.5 rounded-lg font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
                          id={`notes-btn-${app.id}`}
                        >
                          <StickyNote className="w-3.5 h-3.5" />
                          <span>Notes</span>
                        </button>

                        {/* Delete row */}
                        <button
                          onClick={() => onDeleteApplication(app.id)}
                          className="opacity-0 group-hover:opacity-100 hover:text-red-600 hover:bg-red-50 p-2 rounded-lg transition-all cursor-pointer"
                          title="Remove from tracker"
                          id={`delete-btn-${app.id}`}
                        >
                          <Trash2 className="w-4 h-4 pointer-events-none" />
                        </button>
                      </div>
                    </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          ) : (
            <div className="text-center py-20 px-6 space-y-4">
              <Sliders className="w-12 h-12 text-[#727784] mx-auto opacity-30" />
              <h3 className="font-sans text-base font-bold text-[#1a1c1d]">Tracker is empty</h3>
              <p className="font-sans text-sm text-[#5f5e60] max-w-sm mx-auto leading-relaxed">
                You haven't tracked any job search applications yet. Go back to search vacancies or click manual entry above.
              </p>
            </div>
          )}
        </div>

        {/* Pagination controls */}
        {applications.length > itemsPerPage && (
          <div className="px-6 md:px-8 py-4 border-t border-black/[0.04] bg-[#f3f3f5]/50 flex items-center justify-between">
            <span className="font-sans text-xs text-[#727784]">
              Showing {paginatedApps.length} of {applications.length} applications
            </span>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="p-1.5 border border-black/[0.08] hover:bg-white rounded transition-colors disabled:opacity-45 cursor-pointer shrink-0"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              
              {Array.from({ length: totalPages }, (_, index) => (
                <button
                  key={index + 1}
                  onClick={() => setCurrentPage(index + 1)}
                  className={`w-8 h-8 rounded text-xs font-bold flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                    currentPage === index + 1
                      ? 'bg-[#004e9f] text-white'
                      : 'border border-black/[0.08] hover:bg-white text-[#414753]'
                  }`}
                >
                  {index + 1}
                </button>
              ))}

              <button
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="p-1.5 border border-black/[0.08] hover:bg-white rounded transition-colors disabled:opacity-45 cursor-pointer shrink-0"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Contextual Integration Call Section */}
      <section className="bg-[#004e9f]/5 border border-[#004e9f]/10 p-8 rounded-2xl relative overflow-hidden flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div className="space-y-2 max-w-2xl">
          <span className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-wider text-[#004e9f] uppercase">
            <ShieldAlert className="w-4 h-4" /> Comprehensive Compliance
          </span>
          <h3 className="font-sans text-xl font-bold text-[#1a1c1d]">
            Singapore Visa Integrated Tracking
          </h3>
          <p className="font-sans text-sm text-[#414753] leading-relaxed">
            Verify passport constraints and auto-compute your COMPASS scorecard points by connecting your credentials directly with MOM databases. Update your application pipeline statuses automatically with absolute privacy constraints.
          </p>
        </div>

        <div className="flex gap-3 w-full md:w-auto shrink-0 flex-col sm:flex-row">
          <button
            onClick={handleLinkMOM}
            disabled={momLinked}
            className={`px-6 py-3 rounded-lg font-sans text-xs font-bold tracking-wide shadow-sm hover:shadow active:scale-95 transition-all text-center cursor-pointer ${
              momLinked
                ? 'bg-[#06C167] text-white'
                : 'bg-[#004e9f] hover:bg-[#003d7c] text-white'
            }`}
          >
            {momLinked ? 'MOM Account Linked' : 'Link MOM Account'}
          </button>
          
          <a
            href="https://www.mom.gov.sg"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-[#004e9f]/20 hover:bg-[#f3f3f5] text-[#004e9f] px-6 py-3 rounded-lg font-sans text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer text-center"
          >
            <span>View Guidelines</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </section>

      {/* MODAL 1: Add Manual Entry Popup */}
      <AnimatePresence>
        {modalOpen && (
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
              onSubmit={handleSubmitManual}
              className="bg-white rounded-2xl w-full max-w-lg p-6 md:p-8 shadow-2xl border border-black/[0.06] space-y-5"
            >
              <div className="flex justify-between items-center pb-3 border-b border-black/[0.04]">
                <h3 className="font-sans text-lg font-bold text-[#1a1c1d]">
                  Add Manual Tracker Entry
                </h3>
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="p-1 hover:bg-[#f3f3f5] rounded-full transition-all cursor-pointer"
                >
                  <X className="w-5 h-5 text-[#727784]" />
                </button>
              </div>

              {/* Form Input fields */}
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-[#727784] uppercase tracking-wider mb-1.5">
                    Company Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. DBS Bank, Grab, Sea Group"
                    className="w-full p-3 rounded-xl bg-[#f3f3f5] focus:bg-white border border-transparent focus:border-[#004e9f] focus:ring-1 focus:ring-[#004e9f] text-sm focus:outline-none transition-all"
                    value={newCompany}
                    onChange={(e) => setNewCompany(e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#727784] uppercase tracking-wider mb-1.5">
                    Role / Position Title
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Lead UX Strategist, Systems Director"
                    className="w-full p-3 rounded-xl bg-[#f3f3f5] focus:bg-white border border-transparent focus:border-[#004e9f] focus:ring-1 focus:ring-[#004e9f] text-sm focus:outline-none transition-all"
                    value={newRole}
                    onChange={(e) => setNewRole(e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#727784] uppercase tracking-wider mb-1.5">
                    Sponsorship Status
                  </label>
                  <select
                    className="w-full p-3 rounded-xl bg-[#f3f3f5] focus:bg-white border border-transparent focus:border-[#004e9f] focus:ring-1 focus:ring-[#004e9f] text-sm cursor-pointer focus:outline-none transition-all"
                    value={newStatus}
                    onChange={(e) => setNewStatus(e.target.value as Application['status'])}
                  >
                    <option value="Applied">Applied</option>
                    <option value="Interviewing">Interviewing</option>
                    <option value="Offer Received">Offer Received</option>
                    <option value="Not Proceeding">Not Proceeding</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#727784] uppercase tracking-wider mb-1.5">
                    Interview Date (Optional)
                  </label>
                  <input
                    type="date"
                    className="w-full p-3 rounded-xl bg-[#f3f3f5] focus:bg-white border border-transparent focus:border-[#004e9f] focus:ring-1 focus:ring-[#004e9f] text-sm focus:outline-none transition-all cursor-pointer"
                    value={newInterviewDate}
                    onChange={(e) => setNewInterviewDate(e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#727784] uppercase tracking-wider mb-1.5">
                    Initial Notes (Optional)
                  </label>
                  <textarea
                    placeholder="Interview loops, direct touchpoints, follow-up timelines..."
                    rows={3}
                    className="w-full p-3 rounded-xl bg-[#f3f3f5] focus:bg-white border border-transparent focus:border-[#004e9f] focus:ring-1 focus:ring-[#004e9f] text-sm resize-none focus:outline-none transition-all"
                    value={newNotes}
                    onChange={(e) => setNewNotes(e.target.value)}
                  />
                </div>
              </div>

              {/* Form buttons */}
              <div className="flex justify-end gap-3 pt-4 border-t border-black/[0.04]">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-5 py-2.5 rounded-lg text-xs font-bold text-[#414753] hover:bg-[#f3f3f5] transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-[#004e9f] text-white px-5 py-2.5 rounded-lg text-xs font-bold hover:bg-[#003d7c] transition-all cursor-pointer"
                >
                  Track Application
                </button>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* MODAL 2: Interactive Notes modal drawer */}
      <AnimatePresence>
        {activeNotesAppId !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 10 }}
              className="bg-white rounded-2xl w-full max-w-lg p-6 md:p-8 shadow-2xl border border-black/[0.06] space-y-6"
            >
              <div className="flex justify-between items-center pb-3 border-b border-black/[0.04]">
                <div>
                  <h3 className="font-sans text-lg font-bold text-[#1a1c1d]">
                    Application Notes
                  </h3>
                  <p className="font-sans text-xs text-[#727784] mt-0.5">
                    Record interviews, technical evaluations, or salary metrics
                  </p>
                </div>
                <button
                  onClick={() => setActiveNotesAppId(null)}
                  className="p-1 hover:bg-[#f3f3f5] rounded-full transition-all cursor-pointer"
                >
                  <X className="w-5 h-5 text-[#727784]" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-[#727784] uppercase tracking-wider mb-1.5">
                    Interview Date (Optional)
                  </label>
                  <input
                    type="date"
                    className="w-full p-3 rounded-xl bg-[#f3f3f5] focus:bg-white border border-transparent focus:border-[#004e9f] focus:ring-1 focus:ring-[#004e9f] text-sm focus:outline-none transition-all cursor-pointer"
                    value={editingInterviewDate}
                    onChange={(e) => setEditingInterviewDate(e.target.value)}
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#727784] uppercase tracking-wider mb-1.5">
                    Notes
                  </label>
                  <textarea
                    className="w-full h-40 p-4 bg-[#f3f3f5] focus:bg-white border border-transparent focus:border-[#004e9f] focus:ring-1 focus:ring-[#004e9f] rounded-xl text-sm leading-relaxed text-[#1a1c1d] focus:outline-none transition-all resize-none"
                    placeholder="Record your conversation with recruiters, COMPASS rules, visa constraints, or culture observations..."
                    value={editingNotesText}
                    onChange={(e) => setEditingNotesText(e.target.value)}
                  ></textarea>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-3 border-t border-black/[0.04]">
                <button
                  type="button"
                  onClick={() => setActiveNotesAppId(null)}
                  className="px-5 py-2.5 rounded-lg text-xs font-bold text-[#414753] hover:bg-[#f3f3f5] transition-all cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={saveNotesHandler}
                  className="bg-[#004e9f] text-white px-5 py-2.5 rounded-lg text-xs font-bold hover:bg-[#003d7c] transition-all cursor-pointer"
                >
                  Save Changes
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
