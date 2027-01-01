import 'dotenv/config';
import bcrypt from 'bcryptjs';
import mongoose from 'mongoose';
import { connectDB } from '../config/db.js';
import Profile from '../models/Profile.js';
import Project from '../models/Project.js';
import AdminUser from '../models/AdminUser.js';

const seed = async () => {
  await connectDB();

  await Profile.deleteMany({});
  await Profile.create({
    fullName: 'Victor Kiprotich Ngetich',
    monogram: 'V.A.N',
    roleTitle: 'V.A.N — Web Application Designer',
    tagline: 'Quiet craft. Efficient systems. Smooth interfaces.',
    yearsExperience: 17,
    location: 'Nairobi, Kenya (EAT)',
    education: 'BSc IT, Edith Cowan University',
    email: process.env.ADMIN_EMAIL || 'victor@van-design.example',
    availabilityStatus: 'Available for Select Projects',
    philosophyHeading: 'Interfaces that feel inevitable, never overly styled.',
    bioParagraphs: [
      'Victor Kiprotich Ngetich (V.A.N) unites art, advertising, product design, and full-stack web development within an AI-assisted design practice. Treating modern AI tools as creative instruments rather than shortcuts, he shapes original ideas into digital products built on calm clarity, durable structure, and human trust.',
      'That creative range rests on steady technical footing. Grounded in a BSc in Information Technology (double major in Network Administration, and Design), he continually hones his craft to produce well-thought-out systems—treating every layout as both refined composition and dependable engineering.',
      'Today, his craft sits at the intersection of restrained UI/UX design, responsive Tailwind CSS systems, full-stack MERN applications, and thoughtful AI-assisted web workflows.',
    ],
    craftEras: [
      {
        period: '2009 — 2013',
        title: 'Standards & Information Architecture',
        focus: 'Semantic HTML, CSS grid discipline, network-aware web performance, and clarity-first page hierarchy.',
        tools: ['HTML5', 'CSS3', 'JavaScript', 'UI Wireframing'],
        deliverable: 'Organizational portals & institutional information systems',
      },
      {
        period: '2014 — 2018',
        title: 'Responsive Web & Human-Centered UX',
        focus: 'Mobile-first fluid layouts, accessible typography, and M&E reporting interfaces built for everyday reliability.',
        tools: ['Responsive Grid', 'Accessibility (WCAG)', 'System Admin UI', 'Prototyping'],
        deliverable: 'Cross-device dashboards & low-bandwidth responsive sites',
      },
      {
        period: '2019 — 2023',
        title: 'Component Architecture & Design Systems',
        focus: 'Reusable UI libraries, token-driven spacing/type scales, and bridging visual restraint with front-end code.',
        tools: ['React', 'Design Tokens', 'REST APIs', 'Git Workflows'],
        deliverable: 'Modular component systems & multi-page web platforms',
      },
      {
        period: '2024 — Present',
        title: 'Full-Stack MERN, Tailwind v4 & AI-Era UX',
        focus: 'End-to-end full-stack engineering, automated Playwright verification, Tailwind CSS v4 architectures, and agentic AI integrations.',
        tools: ['MongoDB', 'Express', 'React', 'Node.js', 'Tailwind CSS v4', 'Playwright'],
        deliverable: 'Production web apps, EdTech platforms & bespoke digital products',
      },
    ],
  });

  await Project.deleteMany({});
  await Project.insertMany([
    {
      title: 'AthenaLib',
      slug: 'athenalib',
      category: 'Full-Stack',
      year: '2026',
      role: 'Lead Designer & Full-Stack Engineer',
      timeline: '10 Weeks',
      coreOutcome: 'End-to-end catalog & borrowing workflow verified with automated Playwright suites',
      summary: 'A calm, architectural library management platform engineered for frictionless book discovery, circulation tracking, and administrative clarity.',
      challenge: 'Conventional library management tools bury librarians and readers under dense tables, inconsistent forms, and fragile manual borrowing logs.',
      uxApproach: 'Stripped navigation down to three high-clarity views—Catalog, Circulation, and Member Ledger—using hairline tables, crisp typography, and instant keyboard-friendly search.',
      architecture: 'Structured full-stack architecture with relational data integrity, RESTful API boundaries, containerized deployments across Render and Vercel, and Playwright end-to-end regression tests.',
      impact: 'Reduced check-out interactions from 6 clicks to 2 and established automated test coverage across critical circulation paths.',
      metrics: [
        { label: 'Checkout Steps', value: '2 Clicks' },
        { label: 'E2E Coverage', value: 'Playwright' },
        { label: 'Layout Shift', value: '0.00 CLS' },
      ],
      techStack: ['React', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'Playwright'],
      heroImage: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1400&q=80',
      galleryImages: [
        'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1521587760476-6c12a4b040da?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=80',
      ],
      featured: true,
      order: 1,
    },
    {
      title: 'EOS — English Operating System',
      slug: 'eos-english-operating-system',
      category: 'Product UI/UX',
      year: '2026',
      role: 'Product Designer & Web Architect',
      timeline: '12 Weeks',
      coreOutcome: 'AI-guided language mastery interface designed for sustained, distraction-free study',
      summary: 'An AI-augmented English learning environment combining structured curriculum pacing with real-time Gemini-powered feedback.',
      challenge: 'Language learning apps often overload learners with gamified noise, distracting badges, and chaotic screen hierarchy that undermine deep focus.',
      uxApproach: 'Built a quiet, paper-inspired reading and writing workspace with deliberate whitespace, progressive disclosure for AI hints, and fluid responsive reading widths.',
      architecture: 'Modern React/Next.js frontend backed by structured persistence (Drizzle ORM & Firestore) and low-latency Google AI Studio / Gemini integration.',
      impact: 'Delivered an unhurried learning UX where AI guidance feels like a calm mentor sitting beside the page rather than an intrusive chatbot.',
      metrics: [
        { label: 'Focus Workspace', value: 'Distraction-Free' },
        { label: 'AI Integration', value: 'Gemini API' },
        { label: 'Responsive', value: 'Mobile to 4K' },
      ],
      techStack: ['React', 'Next.js', 'Tailwind CSS', 'Gemini AI', 'Firestore'],
      heroImage: 'https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1400&q=80',
      galleryImages: [
        'https://images.unsplash.com/photo-1513475382585-d06e58bcb0e0?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1499750310107-5fef28a66643?auto=format&fit=crop&w=900&q=80',
      ],
      featured: true,
      order: 2,
    },
    {
      title: 'Gilead & Forge',
      slug: 'gilead-and-forge',
      category: 'Bespoke Web',
      year: '2026',
      role: 'UI/UX Designer & Front-End Engineer',
      timeline: '6 Weeks',
      coreOutcome: 'Architectural web identity with precision Tailwind CSS responsive layout',
      summary: 'A restrained, editorial web presence pairing strong typographic cadence with crisp grid geometry and tactile visual pacing.',
      challenge: 'Establishing digital credibility without falling into generic agency animations or bloated, slow-loading landing templates.',
      uxApproach: 'Applied an editorial hairline grid, high-contrast monochrome anchors, and disciplined spacing tokens so content leads every viewport.',
      architecture: 'Component-driven React & Tailwind CSS architecture optimized for sub-second First Contentful Paint and clean semantic markup.',
      impact: 'Created a timeless visual foundation that scales effortlessly across mobile, tablet, and desktop displays.',
      metrics: [
        { label: 'Grid System', value: 'Editorial 1px' },
        { label: 'Styling', value: 'Tailwind CSS' },
        { label: 'Performance', value: '98+ Lighthouse' },
      ],
      techStack: ['React', 'Tailwind CSS', 'Responsive UI', 'Design Systems'],
      heroImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80',
      galleryImages: [
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=80',
      ],
      featured: true,
      order: 3,
    },
    {
      title: 'Elewa (Soma Andika)',
      slug: 'elewa-soma-andika',
      category: 'Design Systems',
      year: '2026',
      role: 'Platform Architecture & UX Auditor',
      timeline: '4 Weeks',
      coreOutcome: 'Curriculum-aligned feature & architecture audit mapped to the KICD framework',
      summary: 'A comprehensive structural, UX, and domain audit for an East African digital learning platform designed to scale cleanly for students and educators.',
      challenge: 'Aligning complex curriculum frameworks with intuitive student navigation while preparing the platform infrastructure and domain architecture for growth.',
      uxApproach: 'Mapped learner journeys from first login to lesson mastery, identifying friction points and reorganizing information architecture around clear curriculum milestones.',
      architecture: 'Evaluated feature modules, content taxonomy, domain/DNS architecture (elewa.co.ke), and scalability checkpoints to create an actionable engineering roadmap.',
      impact: 'Equipped stakeholders with a clear technical and UX blueprint balancing pedagogical alignment with maintainable web engineering.',
      metrics: [
        { label: 'Alignment', value: 'KICD Framework' },
        { label: 'Deliverable', value: 'Full Audit' },
        { label: 'Focus', value: 'EdTech UX' },
      ],
      techStack: ['UX Architecture', 'System Audit', 'EdTech', 'Domain Strategy'],
      heroImage: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=1400&q=80',
      galleryImages: [
        'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80',
        'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=80',
      ],
      featured: false,
      order: 4,
    },
  ]);

  const adminEmail = (process.env.ADMIN_EMAIL || 'victor@van-design.example').toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD || 'ChangeMeToStrongPassword!2026';
  const passwordHash = await bcrypt.hash(adminPassword, 12);

  await AdminUser.findOneAndUpdate(
    { email: adminEmail },
    { email: adminEmail, passwordHash },
    { upsert: true, new: true }
  );

  console.log('Seeded V.A.N profile, 4 case studies, and admin credentials successfully.');
  await mongoose.disconnect();
};

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
