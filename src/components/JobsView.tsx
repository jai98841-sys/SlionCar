/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Search as SearchIcon,
  Tag,
  MapPin,
  Clock,
  CheckCircle,
  HelpCircle,
  Briefcase,
  Sliders,
  Sparkles,
  Info,
  Check,
  ArrowUpRight
} from 'lucide-react';
import { Job } from '../types';

interface JobsViewProps {
  jobs: Job[];
  onApplyJob: (job: Job) => void;
  trackedJobIds: string[];
}

export default function JobsView({ jobs, onApplyJob, trackedJobIds }: JobsViewProps) {
  // Filters & State
  const [jobTitleSearch, setJobTitleSearch] = useState('');
  const [skillsSearch, setSkillsSearch] = useState('');
  const [selectedIndustries, setSelectedIndustries] = useState<string[]>([]);
  const [selectedType, setSelectedType] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'relevance' | 'newest' | 'title'>('relevance');

  // Interactive apply alert notification
  const [appliedNotification, setAppliedNotification] = useState<{
    visible: boolean;
    jobTitle: string;
    company: string;
  } | null>(null);

  // Filter handlers
  const handleIndustryChange = (industry: string) => {
    setSelectedIndustries((prev) =>
      prev.includes(industry)
        ? prev.filter((ind) => ind !== industry)
        : [...prev, industry]
    );
  };

  const handleApplyClick = (job: Job) => {
    onApplyJob(job);
    setAppliedNotification({
      visible: true,
      jobTitle: job.title,
      company: job.company
    });

    // Diminish alert after 4 seconds
    setTimeout(() => {
      setAppliedNotification(null);
    }, 4000);
  };

  // Perform search & filter
  const filteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      // Title match
      const titleMatch = jobTitleSearch
        ? job.title.toLowerCase().includes(jobTitleSearch.toLowerCase()) ||
          job.company.toLowerCase().includes(jobTitleSearch.toLowerCase())
        : true;

      // Skills / Keywords match
      const skillsMatch = skillsSearch
        ? job.tags.some((tag) => tag.toLowerCase().includes(skillsSearch.toLowerCase())) ||
          job.industry.toLowerCase().includes(skillsSearch.toLowerCase())
        : true;

      // Industry match
      const industryMatch =
        selectedIndustries.length > 0 ? selectedIndustries.includes(job.industry) : true;

      // Type match
      const typeMatch = selectedType === 'All' ? true : job.type === selectedType;

      return titleMatch && skillsMatch && industryMatch && typeMatch;
    });
  }, [jobs, jobTitleSearch, skillsSearch, selectedIndustries, selectedType]);

  // Sort jobs
  const sortedJobs = useMemo(() => {
    const list = [...filteredJobs];
    if (sortBy === 'title') {
      return list.sort((a, b) => a.title.localeCompare(b.title));
    }
    if (sortBy === 'newest') {
      // Arbitrary mock sorting order
      return list.reverse();
    }
    // Relevance (default template order)
    return list;
  }, [filteredJobs, sortBy]);

  return (
    <div className="pt-24 pb-20 px-4 md:px-10 max-w-7xl mx-auto">
      {/* Toast Notification for applied feedback */}
      <AnimatePresence>
        {appliedNotification?.visible && (
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, y: -20 }}
            className="fixed top-20 right-6 z-50 bg-[#1a1c1d] text-white px-6 py-4 rounded-xl shadow-xl border border-white/10 flex items-center gap-4 max-w-sm"
          >
            <div className="w-10 h-10 rounded-full bg-[#06C167]/20 flex items-center justify-center shrink-0">
              <Check className="w-5 h-5 text-[#06C167]" />
            </div>
            <div>
              <p className="text-sm font-bold">Successfully Applied!</p>
              <p className="text-xs text-[#727784] mt-0.5">
                Added {appliedNotification.jobTitle} at {appliedNotification.company} to your Application Tracker!
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hero Header */}
      <header className="mb-12 text-center max-w-4xl mx-auto space-y-4">
        <h1 className="font-sans text-3xl sm:text-5xl font-extrabold text-[#1a1c1d] tracking-tight">
          Find your next move in Singapore
        </h1>
        <p className="font-sans text-sm sm:text-base text-[#5f5e60] max-w-xl mx-auto">
          Filter through highly qualified roles with pre-evaluated visa sponsorship status for Employment Pass (EP) eligibility.
        </p>

        {/* Enhanced Interactive Filter Bar */}
        <div className="pt-6">
          <div className="flex flex-col md:flex-row items-center gap-2 p-2 bg-white rounded-2xl shadow-[0px_4px_24px_rgba(0,0,0,0.04)] border border-black/[0.06]">
            {/* Job Search Input */}
            <div className="flex flex-1 items-center gap-3 px-4 w-full border-b md:border-b-0 md:border-r border-black/[0.08] py-2 md:py-0">
              <SearchIcon className="w-5 h-5 text-[#727784]" />
              <input
                className="w-full border-none bg-transparent focus:ring-0 text-[#1a1c1d] placeholder-[#c1c6d5] text-sm focus:outline-none"
                placeholder="Job Title or Company..."
                type="text"
                value={jobTitleSearch}
                onChange={(e) => setJobTitleSearch(e.target.value)}
                id="search-input-title"
              />
            </div>
            
            {/* Skills Input */}
            <div className="flex flex-1 items-center gap-3 px-4 w-full py-2 md:py-0">
              <Sparkles className="w-5 h-5 text-[#727784]" />
              <input
                className="w-full border-none bg-transparent focus:ring-0 text-[#1a1c1d] placeholder-[#c1c6d5] text-sm focus:outline-none"
                placeholder="Skills/Keywords (e.g. React, ERP, Go)..."
                type="text"
                value={skillsSearch}
                onChange={(e) => setSkillsSearch(e.target.value)}
                id="search-input-skills"
              />
            </div>

            {/* Reset or Submit */}
            <div className="w-full md:w-auto px-2">
              <button
                onClick={() => {}}
                className="w-full md:w-auto px-8 py-3 bg-[#004e9f] text-white font-sans text-sm font-semibold rounded-xl hover:bg-[#003d7c] transition-all active:scale-95 shadow cursor-pointer"
                id="search-btn-trigger"
              >
                Search
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Layout Grid */}
      <div className="flex flex-col md:flex-row gap-10">
        {/* Sidebar Filter Controls */}
        <aside className="w-full md:w-64 shrink-0 space-y-8">
          
          {/* Industry Filter Section */}
          <div className="space-y-4">
            <h3 className="font-sans text-xs font-bold text-[#727784] uppercase tracking-wider">
              Industry Focus
            </h3>
            <div className="space-y-2.5">
              {['Technology', 'Finance', 'Healthcare', 'Engineering', 'Logistics'].map((industry) => (
                <label key={industry} className="flex items-center gap-3 cursor-pointer group" id={`label-filter-${industry}`}>
                  <input
                    type="checkbox"
                    checked={selectedIndustries.includes(industry)}
                    onChange={() => handleIndustryChange(industry)}
                    className="w-5 h-5 rounded border-[#c1c6d5] text-[#004e9f] focus:ring-[#004e9f]/20 transition-all cursor-pointer"
                  />
                  <span className="font-sans text-sm text-[#414753] group-hover:text-[#004e9f] transition-all">
                    {industry}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Employment Type Section */}
          <div className="space-y-4">
            <h3 className="font-sans text-xs font-bold text-[#727784] uppercase tracking-wider">
              Employment Type
            </h3>
            <div className="space-y-2.5">
              {['All', 'Full-time', 'Contract', 'Remote'].map((type) => (
                <label key={type} className="flex items-center gap-3 cursor-pointer group" id={`label-filter-type-${type}`}>
                  <input
                    type="radio"
                    name="employmentType"
                    checked={selectedType === type}
                    onChange={() => setSelectedType(type)}
                    className="w-5 h-5 border-[#c1c6d5] text-[#004e9f] focus:ring-[#004e9f]/20 transition-all cursor-pointer"
                  />
                  <span className="font-sans text-sm text-[#414753] group-hover:text-[#004e9f] transition-all">
                    {type}
                  </span>
                </label>
              ))}
            </div>
          </div>

          {/* Integrated MOM Info Prompt Box */}
          <div className="p-5 rounded-2xl bg-[#004e9f]/5 border border-[#004e9f]/10 space-y-3">
            <div className="flex items-center gap-2 text-[#004e9f]">
              <Info className="w-5 h-5" />
              <span className="font-sans text-xs font-bold uppercase tracking-wider">
                MOM Integrated
              </span>
            </div>
            <p className="font-sans text-xs text-[#414753] leading-relaxed">
              Showing fully-vetted and eligible roles complying with the Singapore Ministry of Manpower (MOM) COMPASS visa structure framework.
            </p>
          </div>
        </aside>

        {/* Results Listings panel */}
        <section className="flex-1 space-y-6">
          <div className="flex justify-between items-center pb-4 border-b border-black/[0.06]">
            <p className="font-sans text-sm text-[#5f5e60]">
              Showing <span className="font-bold text-[#1a1c1d]">{sortedJobs.length}</span> positions available
            </p>

            <div className="flex items-center gap-2">
              <span className="font-sans text-xs font-bold text-[#727784] uppercase">Sort by:</span>
              <select
                className="bg-transparent border-none text-xs font-semibold text-[#004e9f] focus:ring-0 focus:outline-none cursor-pointer"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                id="jobs-sort-selector"
              >
                <option value="relevance">Relevance</option>
                <option value="newest">Newest Postings</option>
                <option value="title">Alphabetical Title</option>
              </select>
            </div>
          </div>

          {/* Job Cards mapping */}
          {sortedJobs.length > 0 ? (
            <div className="space-y-4">
              {sortedJobs.map((job) => {
                const isTracked = trackedJobIds.includes(job.id);
                return (
                  <motion.div
                    key={job.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="group bg-white p-6 md:p-8 rounded-2xl border border-transparent hover:border-[#004e9f]/15 shadow-[0px_4px_24px_rgba(0,0,0,0.02)] hover:shadow-[0px_8px_32px_rgba(0,0,0,0.05)] transition-all flex flex-col md:flex-row gap-6 items-start md:items-center"
                    id={`job-card-${job.id}`}
                  >
                    {/* Logo */}
                    <div className="w-14 h-14 rounded-xl bg-[#f3f3f5] flex items-center justify-center shrink-0 overflow-hidden border border-black/[0.04]">
                      {job.companyLogo ? (
                        <img
                          src={job.companyLogo}
                          alt={job.company}
                          className="w-10 h-10 object-contain scale-100 group-hover:scale-105 transition-transform"
                          referrerPolicy="no-referrer"
                        />
                      ) : (
                        <Briefcase className="w-6 h-6 text-[#727784]" />
                      )}
                    </div>

                    {/* Meta info */}
                    <div className="flex-1 space-y-2">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <h2 className="font-sans text-base md:text-lg font-bold text-[#1a1c1d]">
                            {job.title}
                          </h2>
                          <p className="font-sans text-xs md:text-sm font-semibold text-[#414753]">
                            {job.company}
                          </p>
                        </div>

                        {/* Sponsorship badge */}
                        <span className="inline-flex items-center gap-1.5 self-start sm:self-center bg-[#06C167]/8 text-[#06C167] px-3 py-1 rounded-full text-xs font-bold leading-none">
                          <CheckCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{job.sponsorship}</span>
                        </span>
                      </div>

                      {/* Location & posted tags */}
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#727784]">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" />
                          <span>{job.location}</span>
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" />
                          <span>{job.postedTime}</span>
                        </span>
                        {job.jobUrl && (
                          <>
                            <span className="text-black/[0.1] hidden sm:inline">|</span>
                            <a
                              href={job.jobUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-[#004e9f] hover:text-[#003d7c] font-semibold hover:underline"
                              id={`job-meta-link-${job.id}`}
                            >
                              <span>Official Position link</span>
                              <ArrowUpRight className="w-3 h-3" />
                            </a>
                          </>
                        )}
                      </div>

                      {/* Pill Tags */}
                      <div className="flex flex-wrap gap-1.5 pt-2">
                        {job.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-1 bg-[#f3f3f5] hover:bg-[#e8e8ea] text-[#414753] rounded-lg text-[10px] font-bold tracking-wide uppercase transition-colors"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Actions: Apply & External Link */}
                    <div className="w-full md:w-auto self-stretch md:self-auto flex flex-col sm:flex-row items-stretch md:items-center gap-2">
                      {job.jobUrl && (
                        <a
                          href={job.jobUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-5 py-3 border border-black/[0.06] hover:border-[#004e9f] hover:bg-[#004e9f]/5 bg-transparent text-[#5f5e60] hover:text-[#004e9f] font-sans text-xs font-bold rounded-xl transition-all cursor-pointer inline-flex items-center justify-center gap-1.5"
                          id={`job-external-btn-${job.id}`}
                        >
                          <span>Listing Link</span>
                          <ArrowUpRight className="w-4 h-4 shrink-0" />
                        </a>
                      )}
                      <button
                        onClick={() => handleApplyClick(job)}
                        disabled={isTracked}
                        className={`px-6 py-3 font-sans text-xs font-bold rounded-xl transition-all cursor-pointer ${
                          isTracked
                            ? 'bg-[#06C167]/10 text-[#06C167] cursor-default'
                            : 'bg-[#f3f3f5] hover:bg-[#004e9f] text-[#004e9f] hover:text-white active:scale-95'
                        }`}
                        id={`job-apply-btn-${job.id}`}
                      >
                        {isTracked ? 'Applied' : 'Apply Now'}
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-16 bg-white rounded-2xl border border-black/[0.05] p-8 space-y-4">
              <Sliders className="w-12 h-12 text-[#727784] mx-auto opacity-40" />
              <h3 className="font-sans text-lg font-bold text-[#1a1c1d]">No sponsored jobs found</h3>
              <p className="font-sans text-sm text-[#5f5e60] max-w-sm mx-auto">
                No roles match your search filters. Try resetting the filters or checking from a different keyword combination.
              </p>
              <button
                onClick={() => {
                  setJobTitleSearch('');
                  setSkillsSearch('');
                  setSelectedIndustries([]);
                  setSelectedType('All');
                }}
                className="px-5 py-2.5 bg-[#004e9f] text-white text-xs font-bold rounded-lg hover:bg-[#003d7c] transition-all cursor-pointer"
                id="reset-filter-btn"
              >
                Reset All Filters
              </button>
            </div>
          )}

          <div className="pt-6 text-center">
            <button className="px-8 py-3.5 rounded-xl border border-black/[0.08] text-[#5f5e60] font-sans text-xs font-bold hover:bg-[#f3f3f5] transition-all cursor-pointer">
              Load More Positions
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}
