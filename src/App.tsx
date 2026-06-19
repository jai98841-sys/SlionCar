/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import JobsView from './components/JobsView';
import TrackerView from './components/TrackerView';
import DashboardView from './components/DashboardView';
import {
  INITIAL_JOBS,
  INITIAL_APPLICATIONS,
  INITIAL_REMINDERS,
  AVATAR_URLS
} from './data';
import { Job, Application, Reminder } from './types';

export default function App() {
  // Navigation / View state
  const [currentView, setView] = useState<'home' | 'jobs' | 'dashboard' | 'tracker'>('home');

  // User session state
  const [user, setUser] = useState<{ name: string; email: string; avatar: string } | null>({
    name: "James Doe",
    email: "james@gmail.com",
    avatar: AVATAR_URLS[1]
  });

  // Master lists
  const [jobs] = useState<Job[]>(INITIAL_JOBS);
  const [applications, setApplications] = useState<Application[]>(INITIAL_APPLICATIONS);
  const [reminders, setReminders] = useState<Reminder[]>(INITIAL_REMINDERS);
  const [selectedAppId, setSelectedAppId] = useState<string | null>(null);

  // Authentication toggles
  const handleLoginToggle = () => {
    if (user) {
      setUser(null);
      // Fallback to home view on logout
      setView('home');
    } else {
      setUser({
        name: "James Doe",
        email: "james@gmail.com",
        avatar: AVATAR_URLS[1]
      });
    }
  };

  // Job App Handler (from Jobs search results list)
  const handleApplyJob = (job: Job) => {
    // Lazy session recovery if signed out
    if (!user) {
      setUser({
        name: "James Doe",
        email: "james@gmail.com",
        avatar: AVATAR_URLS[1]
      });
    }

    const formattedDate = new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });

    const newApp: Application = {
      id: `applied-${Date.now()}`,
      company: job.company,
      role: job.title,
      status: 'Applied',
      dateApplied: formattedDate,
      notes: `Applied for ${job.title} at ${job.company} via MerlionCareers. Preconditions: Visa ${job.sponsorship} included.`
    };

    setApplications((prev) => [newApp, ...prev]);
  };

  // Status modifier
  const handleUpdateStatus = (id: string, status: Application['status']) => {
    setApplications((prev) =>
      prev.map((app) => (app.id === id ? { ...app, status } : app))
    );
  };

  // Notes modifier
  const handleUpdateNotes = (id: string, notes: string, interviewDate?: string) => {
    setApplications((prev) =>
      prev.map((app) => (app.id === id ? { ...app, notes, interviewDate } : app))
    );
  };

  // Add Manual Application entry
  const handleAddApplication = (newApp: Omit<Application, 'id'>) => {
    const freshApp: Application = {
      id: `manual-${Date.now()}`,
      ...newApp
    };
    setApplications((prev) => [freshApp, ...prev]);
  };

  // Delete Application entry
  const handleDeleteApplication = (id: string) => {
    setApplications((prev) => prev.filter((app) => app.id !== id));
  };

  const trackedJobIds = applications.map((app) => {
    // Attempt matching by parsing notes or title for similarity
    const matchedJob = jobs.find(j => j.company === app.company && j.title === app.role);
    return matchedJob ? matchedJob.id : '';
  }).filter(Boolean);

  return (
    <div className="min-h-screen bg-[#fafbfc] flex flex-col justify-between" id="app-root">
      {/* Universal navigation controller */}
      <Header
        currentView={currentView}
        setView={setView}
        user={user}
        onLoginToggle={handleLoginToggle}
      />

      {/* Main View Port router */}
      <main className="flex-grow">
        {currentView === 'home' && (
          <HomeView setView={setView} />
        )}

        {currentView === 'jobs' && (
          <JobsView
            jobs={jobs}
            onApplyJob={handleApplyJob}
            trackedJobIds={trackedJobIds}
          />
        )}

        {currentView === 'dashboard' && (
          <DashboardView
            applications={applications}
            reminders={reminders}
            setView={setView}
            user={user}
            setSelectedAppId={setSelectedAppId}
          />
        )}

        {currentView === 'tracker' && (
          <TrackerView
            applications={applications}
            onUpdateStatus={handleUpdateStatus}
            onUpdateNotes={handleUpdateNotes}
            onAddApplication={handleAddApplication}
            onDeleteApplication={handleDeleteApplication}
            selectedAppId={selectedAppId}
            setSelectedAppId={setSelectedAppId}
          />
        )}
      </main>

      {/* Institutional Footer */}
      <Footer setView={setView} />
    </div>
  );
}
