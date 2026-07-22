'use client';

import { motion } from 'framer-motion';
import {
  GraduationCap,
  Briefcase,
  ClipboardList,
  Sparkles,
  Trophy,
  Users,
  Mail,
  Phone,
  MapPin,
  BookOpen,
} from 'lucide-react';

const educationRows = [
  {
    institution: 'Indian Institute of Management, Bodh Gaya',
    degree: 'MBA',
    percentage: 'Awaited',
    year: '2028',
  },
  {
    institution: 'Jaypee Institute of Information Technology, Noida',
    degree: 'B.Tech (CSE)',
    percentage: '72%',
    year: '2023',
  },
  {
    institution: 'Delhi Public School, Jharkhand',
    degree: '12th (CBSE)',
    percentage: '91.17%',
    year: '2018',
  },
  {
    institution: 'Delhi Public School, Jharkhand',
    degree: '10th (CBSE)',
    percentage: '95%',
    year: '2016',
  },
];

const skills = [
  'Leadership',
  'Stakeholder Management',
  'Sponsorship & Fundraising',
  'Analytical Thinking',
  'Research & Data Analysis',
  'Public Speaking',
  'Team Management',
  'Mentorship & Teaching',
  'Structured Problem Solving',
  'Machine Learning',
  'Decision Making',
  'Teamwork & Collaboration',
  'Time & Priority Management',
];

export default function Resume() {
  return (
    <section
      id="resume"
      className="relative mx-auto max-w-7xl px-6 py-24 sm:px-10 md:py-32"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7 }}
        className="mb-16 text-center"
      >
        <span className="text-sm font-semibold uppercase tracking-[0.3em] text-iimgold-bright">
          Resume
        </span>
        <h2 className="mt-4 text-4xl font-bold sm:text-5xl md:text-6xl">
          A polished summary of experience, education, and impact.
        </h2>
      </motion.div>

      <div className="grid gap-8">
        <div className="rounded-3xl border border-white/10 bg-charcoal/70 p-8 backdrop-blur-md sm:p-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-iimgold-bright">
                Kartikey
              </p>
              <h3 className="mt-3 text-3xl font-bold sm:text-4xl">Resume Overview</h3>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-e0e0e0/70 sm:text-base">
                MBA candidate at IIM Bodh Gaya with a Computer Science foundation, published research,
                internship experience, leadership roles, and strong analytical capabilities.
              </p>
            </div>

            <div className="grid gap-3 text-sm text-e0e0e0/80 sm:text-right">
              <div className="inline-flex items-center gap-2">
                <Phone className="h-4 w-4 text-electric" />
                +91 9709023550
              </div>
              <div className="inline-flex items-center gap-2">
                <Mail className="h-4 w-4 text-iimgold-bright" />
                kartikeysingh110520@gmail.com
              </div>
              <div className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-electric" />
                Indian Institute of Management, Bodh Gaya, Bihar
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-6">
            <div className="overflow-hidden rounded-3xl border border-white/10 bg-charcoal/60 shadow-[0_0_40px_rgba(0,0,0,0.16)]">
              <div className="border-b border-white/10 bg-white/5 px-6 py-5">
                <div className="flex items-center gap-3 text-lg font-semibold text-white">
                  <GraduationCap className="h-5 w-5 text-iimgold-bright" />
                  Educational Qualification
                </div>
              </div>
              <div className="overflow-x-auto px-6 py-6">
                <table className="min-w-full border-separate border-spacing-0 text-sm text-e0e0e0">
                  <thead>
                    <tr>
                      <th className="border-b border-white/10 px-4 py-3 text-left text-xs uppercase tracking-[0.25em] text-white/70">
                        College / School
                      </th>
                      <th className="border-b border-white/10 px-4 py-3 text-left text-xs uppercase tracking-[0.25em] text-white/70">
                        Degree / Class
                      </th>
                      <th className="border-b border-white/10 px-4 py-3 text-left text-xs uppercase tracking-[0.25em] text-white/70">
                        Percentage
                      </th>
                      <th className="border-b border-white/10 px-4 py-3 text-left text-xs uppercase tracking-[0.25em] text-white/70">
                        Year
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {educationRows.map((row) => (
                      <tr key={row.institution} className="border-b border-white/10 last:border-0">
                        <td className="px-4 py-4 align-top text-sm text-e0e0e0/85">{row.institution}</td>
                        <td className="px-4 py-4 align-top text-sm text-e0e0e0/85">{row.degree}</td>
                        <td className="px-4 py-4 align-top text-sm text-e0e0e0/85">{row.percentage}</td>
                        <td className="px-4 py-4 align-top text-sm text-e0e0e0/85">{row.year}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-white/10 bg-charcoal/60 shadow-[0_0_40px_rgba(0,0,0,0.16)]">
              <div className="border-b border-white/10 bg-white/5 px-6 py-5">
                <div className="flex items-center gap-3 text-lg font-semibold text-white">
                  <Briefcase className="h-5 w-5 text-electric" />
                  Internships
                </div>
              </div>
              <div className="px-6 py-6 text-sm text-e0e0e0/85">
                <div className="grid gap-3 rounded-2xl border border-white/10 bg-white/5 p-5">
                  <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                    <span className="font-semibold text-white">Bharat Coking Coal Limited (BCCL)</span>
                    <span className="text-sm text-e0e0e0/70">May 2022 — Jul 2022</span>
                  </div>
                  <div className="text-sm text-e0e0e0/85">Software Development Intern</div>
                </div>
                <div className="mt-5 space-y-3 text-sm text-e0e0e0/80">
                  <p>• Collaborated with cross-functional teams to gather requirements and deliver software solutions on schedule, supporting operational excellence.</p>
                  <p>• Contributed to software development projects, assisting in coding, testing, and documentation while gaining hands-on industry experience in a public sector enterprise.</p>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-white/10 bg-charcoal/60 shadow-[0_0_40px_rgba(0,0,0,0.16)]">
              <div className="border-b border-white/10 bg-white/5 px-6 py-5">
                <div className="flex items-center gap-3 text-lg font-semibold text-white">
                  <ClipboardList className="h-5 w-5 text-iimgold-bright" />
                  Certifications & Skills
                </div>
              </div>
              <div className="px-6 py-6 text-sm text-e0e0e0/85">
                <p className="mb-4 text-e0e0e0/70">
                  Virtual Job Simulation — Completed Forage strategy consulting simulation, analyzing competitor performance across four competitors and designing customer surveys to develop data-driven pricing recommendations.
                </p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {skills.map((skill) => (
                    <span key={skill} className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-e0e0e0/85">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="overflow-hidden rounded-3xl border border-white/10 bg-charcoal/60 shadow-[0_0_40px_rgba(0,0,0,0.16)]">
              <div className="border-b border-white/10 bg-white/5 px-6 py-5">
                <div className="flex items-center gap-3 text-lg font-semibold text-white">
                  <Users className="h-5 w-5 text-electric" />
                  Position of Responsibilities
                </div>
              </div>
              <div className="space-y-5 px-6 py-6 text-sm text-e0e0e0/85">
                <div>
                  <h4 className="font-semibold text-white">Head of IEEE (College Chapter)</h4>
                  <p className="mt-2 text-e0e0e0/70">
                    Led external communications and sponsorship outreach initiatives, contributing to raising ₹2.5 lakhs for the college technical fest Xenith.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-white">Volunteer, eVidyakola NGO</h4>
                  <p className="mt-2 text-e0e0e0/70">
                    Taught 42 underprivileged students over a 6-week period, strengthening mentoring, communication, and instructional skills.
                  </p>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-white/10 bg-charcoal/60 shadow-[0_0_40px_rgba(0,0,0,0.16)]">
              <div className="border-b border-white/10 bg-white/5 px-6 py-5">
                <div className="flex items-center gap-3 text-lg font-semibold text-white">
                  <Trophy className="h-5 w-5 text-iimgold-bright" />
                  Achievements & Extracurricular Activities
                </div>
              </div>
              <div className="space-y-5 px-6 py-6 text-sm text-e0e0e0/85">
                <div>
                  <h4 className="font-semibold text-white">Research Publication</h4>
                  <p className="mt-2 text-e0e0e0/70">
                    Published a research chapter titled “Image Forgery Detection” (2025) in Computational Intelligence for Connective Cognition Networks, CRC Press (Taylor & Francis Group), based on an undergraduate major project involving data analysis and structured experimentation.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-white">UPSC Civil Services Examination</h4>
                  <p className="mt-2 text-e0e0e0/70">
                    Prepared for two years, appearing for two attempts, developing strong competencies in analytical thinking, structured problem-solving, economic understanding, and disciplined self-study.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-white">Event Planning & Execution</h4>
                  <p className="mt-2 text-e0e0e0/70">
                    Played a key role in planning and execution of large-scale college events, coordinating with multiple stakeholders under tight timelines to ensure seamless execution.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-white">Sports Achievement</h4>
                  <p className="mt-2 text-e0e0e0/70">
                    Secured 1st place in an inter-college volleyball tournament held during the college fest Converge (March 2023), demonstrating teamwork, discipline, and competitive resilience.
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold text-white">Academic Excellence</h4>
                  <p className="mt-2 text-e0e0e0/70">
                    Consistently ranked among the top academic performers during schooling at Delhi Public School, Dhanbad, building a strong foundation of discipline and academic rigor.
                  </p>
                </div>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-white/10 bg-charcoal/60 shadow-[0_0_40px_rgba(0,0,0,0.16)]">
              <div className="border-b border-white/10 bg-white/5 px-6 py-5">
                <div className="flex items-center gap-3 text-lg font-semibold text-white">
                  <BookOpen className="h-5 w-5 text-electric" />
                  Other Details
                </div>
              </div>
              <div className="px-6 py-6 text-sm text-e0e0e0/85">
                <div className="grid gap-4">
                  <div>
                    <p className="font-semibold text-white">Language Proficiency</p>
                    <p className="mt-2 text-e0e0e0/70">English, Hindi, Thethi</p>
                  </div>
                  <div>
                    <p className="font-semibold text-white">Hobbies</p>
                    <p className="mt-2 text-e0e0e0/70">Reading, Sports, Traveling, Public Speaking</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
