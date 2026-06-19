/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Job {
  id: string;
  title: string;
  company: string;
  companyLogo: string;
  location: string;
  postedTime: string;
  sponsorship: string;
  tags: string[];
  industry: 'Technology' | 'Finance' | 'Healthcare' | 'Engineering' | 'Logistics';
  type: 'Full-time' | 'Contract' | 'Remote';
  jobUrl?: string;
}

export interface Application {
  id: string;
  company: string;
  role: string;
  status: 'Applied' | 'Interviewing' | 'Offer Received' | 'Not Proceeding';
  dateApplied: string;
  notes: string;
  interviewDate?: string;
}

export interface Reminder {
  id: string;
  type: 'Follow-up' | 'Deadline' | 'Notification';
  daysAgo: string;
  role: string;
  company: string;
  location: string;
  avatarText: string;
}
