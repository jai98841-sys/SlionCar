/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Globe, HelpCircle } from 'lucide-react';

interface FooterProps {
  setView: (view: 'home' | 'jobs' | 'dashboard' | 'tracker') => void;
}

export default function Footer({ setView }: FooterProps) {
  return (
    <footer className="w-full bg-[#f3f3f5] py-16 border-t border-black/[0.08]">
      <div className="max-w-7xl mx-auto px-4 md:px-10 grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="flex flex-col justify-between space-y-6 md:space-y-0">
          <div>
            <h2 className="font-sans text-lg font-bold text-[#1a1c1d] mb-4">MerlionCareers</h2>
            <p className="font-sans text-sm text-[#414753] leading-relaxed max-w-sm">
              Empowering high-skilled professionals to find their perfect role in the heart of Southeast Asia's tech hub. Integrated with Singapore Ministry of Manpower (MOM) Data for real-time accuracy and seamless international career transitions.
            </p>
          </div>
          <p className="font-sans text-xs text-[#727784] md:pt-12">
            © 2026 MerlionCareers. All rights reserved. Singapore Ministry of Manpower (MOM) Data Integrated. Produced with modern safety and encryption standards.
          </p>
        </div>

        <div className="flex flex-col md:items-end justify-between space-y-6 md:space-y-0 text-[#414753]">
          <nav className="flex flex-wrap gap-x-8 gap-y-4 md:justify-end">
            <button
              onClick={() => {}}
              className="text-xs font-semibold hover:text-[#004e9f] hover:underline decoration-2 underline-offset-4 transition-all uppercase tracking-wider cursor-pointer"
              id="footer-privacy"
            >
              Privacy Policy
            </button>
            <button
              onClick={() => {}}
              className="text-xs font-semibold hover:text-[#004e9f] hover:underline decoration-2 underline-offset-4 transition-all uppercase tracking-wider cursor-pointer"
              id="footer-terms"
            >
              Terms of Service
            </button>
            <a
              href="https://www.mom.gov.sg/passes-and-permits"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold hover:text-[#004e9f] hover:underline decoration-2 underline-offset-4 transition-all uppercase tracking-wider cursor-pointer inline-flex items-center gap-1"
              id="footer-mom-guidelines"
            >
              MOM Guidelines
            </a>
            <button
              onClick={() => {}}
              className="text-xs font-semibold hover:text-[#004e9f] hover:underline decoration-2 underline-offset-4 transition-all uppercase tracking-wider cursor-pointer"
              id="footer-contact"
            >
              Contact Support
            </button>
          </nav>

          <div className="flex items-center gap-4 pt-4 md:pt-0">
            <button
              className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#414753] hover:bg-[#004e9f] hover:text-white transition-all shadow-sm active:scale-95 cursor-pointer"
              title="Change Language"
              id="footer-btn-lang"
            >
              <Globe className="w-4 h-4" />
            </button>
            <button
              className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#414753] hover:bg-[#004e9f] hover:text-white transition-all shadow-sm active:scale-95 cursor-pointer"
              title="Help Center"
              id="footer-btn-help"
            >
              <HelpCircle className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
