/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Job, Application, Reminder } from './types';

export const AVATAR_URLS = [
  "https://lh3.googleusercontent.com/aida-public/AB6AXuA4byAOO7ZueI9c5uocQIoGNB0IBwSUn7Jopmaha4bhtdzdOZtvl6l9VYtMRSRvctoJsbAY5eiCKz8PwlT2dM6_pPVux3IVDSSKuHbWGejpmHZR3zr469_v8jfQhaHj-x2phDar2hgyR_-qFPDiyRnLG8DxMw73-zX6AEDO_YJHeFJu7PMeRLXAPY9MKE9JpJHTGiDBzarA-zAskxhy9L_2RwhXiNm_enwTZWgcF5opadOFHolaQe97-Wzbg6FXwKB6KpK7Q2RRhn8q",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuApg6AlY7BeC2kONxKPHXINLS8MIYMl3FJrY_AAz6tPraNnmZAecUpaOMa0QLlr8i8_L_HLFdDYymf9DMQSKf3glSaMcyH3FFvNBd3vN4wqiZdfSEKmu6cWYyPvMqbnYAOt9vLVHiGduNEFhVX8dGv8ZYhEZucCOqyZS-GlNd-4Cv2hAbUUCKS9VfEC7EMQ69Qyp8-EmyewRZkZ2WeEiGbw0tGb7Vc8P8mThnVBGJfrQlyV14sMGJYEivAkHbKP2lSPnKqfe6oHGsqJ",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuAWEOhq_XcEn4dvN4drFuX5eLpC7HyMOPMoJmyVGfUEW4sb8pnqUCNW48UQIRNDHCU1b_3sRrw1XbJ1ucvHCYtqjR7N-JRi7yebGxw5g0JENgNEF-h490qgqDGDrBo5_3bv5dktCXDT-v8NdMseftuGDNV50_6C8X_mSpb3LBUVl2n29cIZGKziuDGybLoLHf4tqQOEkgGi-pDqhUJ4rewMTJuHEwOZ264LEIB8ujXond2ZSxqwkOhi1PUDG_sdmsdpMGkeVq5IvjkL"
];

export const MAP_IMAGE_URL = "https://lh3.googleusercontent.com/aida-public/AB6AXuCD0fFS_PowAgHLSSD6Lh35HlV3P1bDhB5paG5RJ_lQbLlHA9cFc9b3snAMZBAdGyItpVZVx7R_49KWWm_P3qplDO4ps_f6SV01Vffu-pgXqtgIqLbtSZkONE8O0Rj6Oa_gq4YkCpjwko-3YjBg3A3MgzZ0N5Lfn9OkxwssLZUNPALs8eF4-FKwlcdAv7KncBCggvX_usXl6txPFEup2gJeCiOmeMCBOmMbrfJjktX6xf1aY8PKftNnebiYACxjHkh0JwxIUFc6Vf8n";

export const INITIAL_JOBS: Job[] = [
  {
    id: "j1",
    title: "Senior Full Stack Engineer",
    company: "Nexus Dynamics Singapore",
    companyLogo: "https://lh3.googleusercontent.com/aida-public/AB6AXuCW8VZ1l49PQkO3jpsNbmpg4cEwzgDy9R8e0RiCpnb0td90CbtKGga5VslOHNz8hWgPS-tofCkrWd7SBWxDYgojr-4AmVJyKHxQmbIK_PRLMdKEdXK4-22FdySdnMnIStXuE1LUQqKpoBafE4u5EZOLcGEunsmXicR4OjFbAbn5XVPmZPwrPia64m0sUsesJrJAvHj2zmnWH5HNf2vFqYMaPF0nc4sLSUfvcGWk8IbFFtgMnl4S8Fxrco3090dqdLCHRIZr_Y3F7seT",
    location: "Singapore, CBD",
    postedTime: "2 days ago",
    sponsorship: "Visa Sponsored",
    tags: ["React", "Go", "AWS"],
    industry: "Technology",
    type: "Full-time",
    jobUrl: "https://www.mycareersfuture.gov.sg/job/engineering/senior-full-stack-engineer-nexus-dynamics-f5a6b7"
  },
  {
    id: "j2",
    title: "Director of Product Finance",
    company: "Global FinCorp Asia",
    companyLogo: "https://lh3.googleusercontent.com/aida-public/AB6AXuBgYE6k3nqHND8NtIGyFsuuXOI8i4Yys8jdpg0Q7vLS4B1GlJWz1jCpJvdN_4yVvn27SFnRHIjoFMUuICQONxbuH2toLR6jp3hCC-IR_GWWr563hAQT6tp8GUYwcclBdKUkkGq_yLgQ5toLjDf1mk2NrzxSUMlrwIqcsfP048sMjBidTU7Hf1_nB8ZcKUAsEDuJ6wasJPA-pJAhjp0WT-RXWBmty_3HXKnXLloEeITvZfFvRP4BFN1wmlZwg9BjBSVocHZGP0S8-Ndy",
    location: "Singapore, Marina Bay",
    postedTime: "5 hours ago",
    sponsorship: "Visa Sponsored",
    tags: ["Strategic Planning", "Asset Management"],
    industry: "Finance",
    type: "Full-time",
    jobUrl: "https://www.mycareersfuture.gov.sg/job/banking-finance/director-product-finance-global-fincorp-3cb9e4"
  },
  {
    id: "j3",
    title: "Head of Supply Chain Solutions",
    company: "Lighthouse Logistics SG",
    companyLogo: "https://lh3.googleusercontent.com/aida-public/AB6AXuAb_zmqCWr7tE5QW-aeVul0Fp3Hzxt4NXT_DFq47XMQlvgTPTL39kua5RGta4ZjiqeEzPlSEQRTSADCKc6_4mAP6Wg5HSIlDd2dvz0RmcVdLM7vy_aVVJuJDdhNrUkbJcvMElCsjFDUYNhlnZHKjg7z96k8dOZ47KXKjdRmKtYI8GeD4QoZNpiGcIBzZKmbrqFPiToDn1ArS6VueEyE3hBiN7R8ii7KcmjLTErJLxACj22YDwfb3Mf7g-l-SrEnCKfAqQGEuknk2NLk",
    location: "Singapore, Jurong",
    postedTime: "Yesterday",
    sponsorship: "Visa Sponsored",
    tags: ["Operations", "ERP", "Leadership"],
    industry: "Logistics",
    type: "Full-time",
    jobUrl: "https://www.mycareersfuture.gov.sg/job/logistics/head-supply-chain-solutions-lighthouse-77ad92"
  },
  {
    id: "j4",
    title: "Senior UX Designer",
    company: "Grab Singapore",
    companyLogo: "https://lh3.googleusercontent.com/aida-public/AB6AXuCW8VZ1l49PQkO3jpsNbmpg4cEwzgDy9R8e0RiCpnb0td90CbtKGga5VslOHNz8hWgPS-tofCkrWd7SBWxDYgojr-4AmVJyKHxQmbIK_PRLMdKEdXK4-22FdySdnMnIStXuE1LUQqKpoBafE4u5EZOLcGEunsmXicR4OjFbAbn5XVPmZPwrPia64m0sUsesJrJAvHj2zmnWH5HNf2vFqYMaPF0nc4sLSUfvcGWk8IbFFtgMnl4S8Fxrco3090dqdLCHRIZr_Y3F7seT",
    location: "Singapore, One-North",
    postedTime: "3 days ago",
    sponsorship: "S Pass Sponsored",
    tags: ["Product Design", "Figma", "User Research"],
    industry: "Technology",
    type: "Full-time",
    jobUrl: "https://www.grab.careers/jobs/senior-ux-designer-singapore-339ac2"
  },
  {
    id: "j5",
    title: "Healthcare Delivery Consultant",
    company: "Parkway Health Asia",
    companyLogo: "https://lh3.googleusercontent.com/aida-public/AB6AXuBgYE6k3nqHND8NtIGyFsuuXOI8i4Yys8jdpg0Q7vLS4B1GlJWz1jCpJvdN_4yVvn27SFnRHIjoFMUuICQONxbuH2toLR6jp3hCC-IR_GWWr563hAQT6tp8GUYwcclBdKUkkGq_yLgQ5toLjDf1mk2NrzxSUMlrwIqcsfP048sMjBidTU7Hf1_nB8ZcKUAsEDuJ6wasJPA-pJAhjp0WT-RXWBmty_3HXKnXLloEeITvZfFvRP4BFN1wmlZwg9BjBSVocHZGP0S8-Ndy",
    location: "Singapore, Novena",
    postedTime: "4 days ago",
    sponsorship: "Visa Sponsored",
    tags: ["Care Delivery", "Operations Guidelines", "Strategic Advice"],
    industry: "Healthcare",
    type: "Contract",
    jobUrl: "https://www.mycareersfuture.gov.sg/job/healthcare/delivery-consultant-parkway-health-92ef3d"
  },
  {
    id: "j6",
    title: "Distributed Systems Specialist",
    company: "Standard Chartered Lab",
    companyLogo: "https://lh3.googleusercontent.com/aida-public/AB6AXuCW8VZ1l49PQkO3jpsNbmpg4cEwzgDy9R8e0RiCpnb0td90CbtKGga5VslOHNz8hWgPS-tofCkrWd7SBWxDYgojr-4AmVJyKHxQmbIK_PRLMdKEdXK4-22FdySdnMnIStXuE1LUQqKpoBafE4u5EZOLcGEunsmXicR4OjFbAbn5XVPmZPwrPia64m0sUsesJrJAvHj2zmnWH5HNf2vFqYMaPF0nc4sLSUfvcGWk8IbFFtgMnl4S8Fxrco3090dqdLCHRIZr_Y3F7seT",
    location: "Singapore, Changi Business Park",
    postedTime: "5 days ago",
    sponsorship: "Visa Sponsored",
    tags: ["Rust", "Kubernetes", "gRPC"],
    industry: "Technology",
    type: "Remote",
    jobUrl: "https://sc.taleo.net/careersection/sc-lab-singapore/jobdetail.ftl?job=2300010"
  },
  {
    id: "j7",
    title: "Senior Piping Designer",
    company: "Seatrium Limited",
    companyLogo: "https://lh3.googleusercontent.com/aida-public/AB6AXuAWEOhq_XcEn4dvN4drFuX5eLpC7HyMOPMoJmyVGfUEW4sb8pnqUCNW48UQIRNDHCU1b_3sRrw1XbJ1ucvHCYtqjR7N-JRi7yebGxw5g0JENgNEF-h490qgqDGDrBo5_3bv5dktCXDT-v8NdMseftuGDNV50_6C8X_mSpb3LBUVl2n29cIZGKziuDGybLoLHf4tqQOEkgGi-pDqhUJ4rewMTJuHEwOZ264LEIB8ujXond2ZSxqwkOhi1PUDG_sdmsdpMGkeVq5IvjkL",
    location: "Singapore, Tuas Boulevard Yard",
    postedTime: "Just now",
    sponsorship: "Visa Sponsored",
    tags: ["SP3D", "Piping Autodesk", "PDMS"],
    industry: "Engineering",
    type: "Full-time",
    jobUrl: "https://seatrium.wd3.myworkdayjobs.com/Careers/job/Tuas-Boulevard-Yard/Senior-Piping-Designer_JR1092"
  },
  {
    id: "j8",
    title: "Lead Piping Designer",
    company: "Seatrium (Jurong Island Yard)",
    companyLogo: "https://lh3.googleusercontent.com/aida-public/AB6AXuApg6AlY7BeC2kONxKPHXINLS8MIYMl3FJrY_AAz6tPraNnmZAecUpaOMa0QLlr8i8_L_HLFdDYymf9DMQSKf3glSaMcyH3FFvNBd3vN4wqiZdfSEKmu6cWYyPvMqbnYAOt9vLVHiGduNEFhVX8dGv8ZYhEZucCOqyZS-GlNd-4Cv2hAbUUCKS9VfEC7EMQ69Qyp8-EmyewRZkZ2WeEiGbw0tGb7Vc8P8mThnVBGJfrQlyV14sMGJYEivAkHbKP2lSPnKqfe6oHGsqJ",
    location: "Singapore, Jurong Island",
    postedTime: "2 days ago",
    sponsorship: "Visa Sponsored",
    tags: ["AutoCAD", "Piping Design", "Navisworks"],
    industry: "Engineering",
    type: "Full-time",
    jobUrl: "https://seatrium.wd3.myworkdayjobs.com/Careers/job/Jurong-Island/Lead-Piping-Designer_JR1085"
  }
];

export const INITIAL_APPLICATIONS: Application[] = [
  {
    id: "a1",
    company: "Sea Group",
    role: "Senior Product Designer",
    status: "Interviewing",
    dateApplied: "Oct 24, 2023",
    notes: "Completed initial portfolio showcase with lead designer. Technical whiteboarding round scheduled on June 25, 2026.",
    interviewDate: "2026-06-25"
  },
  {
    id: "a2",
    company: "Grab Singapore",
    role: "Lead Frontend Engineer",
    status: "Applied",
    dateApplied: "Oct 22, 2023",
    notes: "Applied via MerlionCareers. Sent customized cover letter detailing 8 years of React/TS experience."
  },
  {
    id: "a3",
    company: "TikTok ByteDance",
    role: "Systems Architect",
    status: "Offer Received",
    dateApplied: "Oct 15, 2023",
    notes: "Received written offer letter! Salary expectations met. Need to double-check Employment Pass (EP) COMPASS criteria with MOM guidelines."
  },
  {
    id: "a4",
    company: "DBS Bank",
    role: "UX Researcher",
    status: "Not Proceeding",
    dateApplied: "Oct 10, 2023",
    notes: "Role closed due to head-count freeze for Q4. HR recruiter was super friendly, offered to refer to APAC Innovation lab."
  }
];

export const INITIAL_REMINDERS: Reminder[] = [
  {
    id: "r1",
    type: "Follow-up",
    daysAgo: "8 days ago",
    role: "Senior Product Designer",
    company: "DBS Bank",
    location: "Singapore",
    avatarText: "HR"
  },
  {
    id: "r2",
    type: "Follow-up",
    daysAgo: "11 days ago",
    role: "Lead UX Architect",
    company: "Grab",
    location: "One-North",
    avatarText: "TA"
  }
];
