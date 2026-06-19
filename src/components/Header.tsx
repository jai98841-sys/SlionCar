/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Search, Bell, LogIn, Menu, X, User } from 'lucide-react';

interface HeaderProps {
  currentView: 'home' | 'jobs' | 'dashboard' | 'tracker';
  setView: (view: 'home' | 'jobs' | 'dashboard' | 'tracker') => void;
  user: { name: string; email: string; avatar: string } | null;
  onLoginToggle: () => void;
}

export default function Header({ currentView, setView, user, onLoginToggle }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'jobs', label: 'Jobs' },
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'tracker', label: 'Tracker' }
  ] as const;

  return (
    <header className="fixed top-0 w-full z-50 bg-white/72 backdrop-blur-md border-b border-black/[0.08] shadow-sm">
      <div className="flex justify-between items-center h-16 px-4 md:px-10 max-w-7xl mx-auto">
        {/* Brand Logo */}
        <div className="flex items-center gap-10">
          <button
            onClick={() => {
              setView('home');
              setMobileMenuOpen(false);
            }}
            className="font-sans text-xl font-bold tracking-tight text-[#004e9f] cursor-pointer hover:opacity-90"
            id="brand-logo"
          >
            MerlionCareers
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-8">
            {navItems.map((item) => {
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setView(item.id)}
                  className={`font-sans text-sm font-medium transition-colors hover:text-[#004e9f] py-1 cursor-pointer transition-all ${
                    isActive
                      ? 'text-[#004e9f] border-b-2 border-[#004e9f]'
                      : 'text-[#414753]'
                  }`}
                  id={`nav-link-${item.id}`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-4">
          {/* Quick Search trigger (takes user directly to jobs search page) */}
          {currentView !== 'jobs' && (
            <button
              onClick={() => setView('jobs')}
              className="hidden md:flex items-center gap-2 px-4 py-2 rounded-full bg-[#f3f3f5] hover:bg-[#e8e8ea] text-[#414753] transition-all text-xs cursor-pointer"
              id="header-quick-search"
            >
              <Search className="w-4 h-4 text-[#727784]" />
              <span>Search jobs...</span>
            </button>
          )}

          {/* Desktop Auth Section */}
          {user ? (
            <div className="flex items-center gap-4">
              <button
                onClick={() => setView('dashboard')}
                className="p-2 text-[#414753] hover:bg-[#f3f3f5] rounded-full transition-all cursor-pointer relative"
                aria-label="Notifications"
                id="header-notification-bell"
              >
                <Bell className="w-5 h-5 pointer-events-none" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-red-500"></span>
              </button>

              <button
                onClick={onLoginToggle}
                className="flex items-center gap-2 group cursor-pointer"
                title="Click to sign out"
                id="header-user-profile"
              >
                <div className="w-8 h-8 rounded-full bg-[#004e9f] flex items-center justify-center text-white scale-100 group-hover:scale-105 transition-transform overflow-hidden">
                  {user.avatar ? (
                    <img src={user.avatar} className="w-full h-full object-cover" alt={user.name} referrerPolicy="no-referrer" />
                  ) : (
                    <span className="text-xs font-bold font-mono">JD</span>
                  )}
                </div>
                <div className="hidden lg:block text-left">
                  <p className="text-xs font-semibold text-[#1a1c1d] leading-none">{user.name}</p>
                  <p className="text-[10px] text-[#727784] leading-none mt-0.5">Signed In</p>
                </div>
              </button>
            </div>
          ) : (
            <div className="hidden md:flex items-center gap-3">
              <button
                onClick={onLoginToggle}
                className="font-sans text-sm font-medium px-4 py-2 text-[#414753] hover:bg-[#f3f3f5] rounded-lg transition-all active:scale-95 cursor-pointer"
                id="btn-signin"
              >
                Sign In
              </button>
              <button
                onClick={onLoginToggle}
                className="bg-[#004e9f] text-white font-sans text-xs font-semibold px-5 py-2.5 rounded-full hover:bg-[#003d7c] transition-all active:scale-95 shadow-sm hover:shadow cursor-pointer"
                id="btn-getstarted"
              >
                Get Started
              </button>
            </div>
          )}

          {/* Mobile Menu Icon */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 block md:hidden text-[#1a1c1d] hover:bg-[#f3f3f5] rounded-lg transition-all cursor-pointer"
            id="mobile-menu-burger"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-black/[0.08] px-6 py-4 space-y-4">
          <nav className="flex flex-col gap-3">
            {navItems.map((item) => {
              const isActive = currentView === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setView(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`text-left font-sans text-base font-medium py-2 px-3 rounded-lg transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#004e9f] bg-[#004e9f]/5'
                      : 'text-[#414753] hover:bg-[#f3f3f5]'
                  }`}
                  id={`mobile-nav-link-${item.id}`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="pt-4 border-t border-black/[0.08] flex flex-col gap-3">
            {user ? (
              <div className="flex items-center justify-between px-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#004e9f] flex items-center justify-center text-white text-sm font-bold overflow-hidden">
                    {user.avatar ? (
                      <img src={user.avatar} className="w-full h-full object-cover" alt={user.name} referrerPolicy="no-referrer" />
                    ) : (
                      'JD'
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#1a1c1d]">{user.name}</p>
                    <p className="text-xs text-[#727784]">{user.email}</p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    onLoginToggle();
                    setMobileMenuOpen(false);
                  }}
                  className="text-xs text-[#ba1a1a] font-medium bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-lg cursor-pointer"
                  id="mobile-signout"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => {
                    onLoginToggle();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full font-sans text-sm font-medium py-3 text-center text-[#414753] hover:bg-[#f3f3f5] rounded-lg cursor-pointer"
                  id="mobile-signin"
                >
                  Sign In
                </button>
                <button
                  onClick={() => {
                    onLoginToggle();
                    setMobileMenuOpen(false);
                  }}
                  className="w-full bg-[#004e9f] text-white font-sans text-sm font-semibold py-3 text-center rounded-lg hover:bg-[#003d7c] cursor-pointer"
                  id="mobile-getstarted"
                >
                  Get Started
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
