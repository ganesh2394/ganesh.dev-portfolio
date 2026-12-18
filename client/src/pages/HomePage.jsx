import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

import {
  ArrowRight,
  ArrowUpRight,
  Code2,
  Database,
  Layout,
  Server,
  Mail,
  ExternalLink,
  Download,
  BriefcaseBusiness,
  GraduationCap,
  Sparkles,
  Terminal,
  Layers,
  CheckCircle2,
  MessageCircle,
  MapPin,
  Monitor,
} from "lucide-react";

import { FaGithub, FaLinkedin } from "react-icons/fa";

import { personalInfo, skills, projects } from "../data/portfolioData";

import { useEffect, useState } from "react";
import { getPrimaryResume } from "../services/resumeService";

/* --------------------------------
   REUSABLE ANIMATION SETTINGS
--------------------------------- */

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" },
  },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

/* --------------------------------
   HELPER FUNCTIONS
--------------------------------- */

// Ignore placeholder URLs until real links are added.
const isValidUrl = (url) => {
  if (!url || typeof url !== "string") return false;

  const value = url.trim();

  return (
    /^https?:\/\//i.test(value) &&
    !value.includes("YOUR_") &&
    !value.includes("your-username")
  );
};

const getEmailLink = (email) => {
  if (!email) return null;

  return email.startsWith("mailto:") ? email : `mailto:${email}`;
};

/* --------------------------------
   SKILL ICONS
--------------------------------- */

const renderIcon = (iconName, colorClass = "text-blue-400") => {
  const iconProps = {
    size: 23,
    className: colorClass,
    strokeWidth: 1.8,
  };

  const icons = {
    Layout: <Layout {...iconProps} />,
    Server: <Server {...iconProps} />,
    Database: <Database {...iconProps} />,
    Code2: <Code2 {...iconProps} />,
  };

  return icons[iconName] || <Code2 {...iconProps} />;
};

/* --------------------------------
   SECTION HEADING
--------------------------------- */

const SectionHeading = ({ eyebrow, title, highlight, description }) => (
  <motion.div variants={fadeUp} className="mb-12 max-w-2xl">
    <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.22em] text-cyan-400">
      <span className="h-px w-7 bg-cyan-400" />
      {eyebrow}
    </span>

    <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
      {title} <span className="gradient-text">{highlight}</span>
    </h2>

    <p className="mt-5 max-w-xl text-sm leading-8 text-slate-400 sm:text-base">
      {description}
    </p>
  </motion.div>
);

/* --------------------------------
   PROJECT VISUAL
--------------------------------- */

const ProjectVisual = ({ project, index }) => {
  const isHomeHive = project.id === "homehive";

  return (
    <div
      className={`group/visual relative flex h-56 items-center justify-center overflow-hidden sm:h-64 ${
        isHomeHive
          ? "bg-gradient-to-br from-blue-950 via-[#101b32] to-[#111827]"
          : "bg-gradient-to-br from-rose-950 via-[#251827] to-[#111827]"
      }`}
    >
      {/* Decorative background */}
      <div
        className="absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage: "radial-gradient(#cbd5e1 0.8px, transparent 0.8px)",
          backgroundSize: "20px 20px",
        }}
      />

      <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-blue-500/10 blur-3xl transition-transform duration-700 group-hover/visual:scale-150" />

      <div className="absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-purple-500/10 blur-3xl" />

      {/* Project preview window */}
      <div className="relative w-[82%] max-w-sm rounded-xl border border-white/15 bg-[#0b1220]/90 p-3 shadow-2xl backdrop-blur-md transition-transform duration-500 group-hover/visual:-translate-y-2 group-hover/visual:scale-[1.02]">
        <div className="flex items-center gap-1.5 border-b border-white/10 pb-3">
          <span className="h-2 w-2 rounded-full bg-rose-400" />
          <span className="h-2 w-2 rounded-full bg-amber-400" />
          <span className="h-2 w-2 rounded-full bg-emerald-400" />

          <span className="ml-2 text-[9px] text-slate-500">
            {project.title} — Project Preview
          </span>
        </div>

        <div className="flex min-h-28 items-center gap-4 px-3 py-5">
          <div
            className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border ${
              isHomeHive
                ? "border-blue-400/20 bg-blue-500/10 text-blue-300"
                : "border-rose-400/20 bg-rose-500/10 text-rose-300"
            }`}
          >
            {isHomeHive ? <Layers size={29} /> : <MessageCircle size={29} />}
          </div>

          <div className="min-w-0">
            <p className="font-display text-lg font-bold text-white">
              {project.title}
            </p>

            <p className="mt-1 text-[10px] leading-5 text-slate-400">
              {isHomeHive
                ? "Property Listing & Rental Platform"
                : "Blood Donor Connection Platform"}
            </p>

            <div className="mt-3 flex gap-1.5">
              <span className="h-1.5 w-12 rounded-full bg-blue-400/60" />
              <span className="h-1.5 w-8 rounded-full bg-slate-600" />
              <span className="h-1.5 w-6 rounded-full bg-slate-700" />
            </div>
          </div>
        </div>
      </div>

      <span className="absolute left-5 top-5 rounded-full border border-white/10 bg-black/20 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-widest text-slate-300">
        Project 0{index + 1}
      </span>

      <span className="absolute bottom-5 right-5 text-[10px] font-medium text-slate-400">
        Full-Stack Application
      </span>
    </div>
  );
};

/* --------------------------------
   MAIN HOME PAGE
--------------------------------- */

const HomePage = () => {
  const email = getEmailLink(personalInfo.email);
  const [primaryResume, setPrimaryResume] = useState(null);

  useEffect(() => {
    const fetchPrimaryResume = async () => {
      try {
        const response = await getPrimaryResume();

        if (response.success && response.resume) {
          setPrimaryResume(response.resume);
        }
      } catch (error) {
        console.error("Failed to fetch primary resume:", error);
        setPrimaryResume(null);
      }
    };

    fetchPrimaryResume();
  }, []);

  const strengths = [
    "Responsive and user-friendly interfaces",
    "REST API development and integration",
    "Database design and backend development",
    "Clean and maintainable code",
  ];

  const hasGithub = isValidUrl(personalInfo.github);
  const hasLinkedin = isValidUrl(personalInfo.linkedin);
  const resumeUrl = primaryResume?.secureUrl || "/resume/ganeshprasad_sft.pdf";

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#070d19] font-sans text-slate-100">
      {/* ================= BACKGROUND EFFECTS ================= */}

      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-48 -top-40 h-[450px] w-[450px] rounded-full bg-blue-600/[0.09] blur-[140px]" />
        <div className="absolute -right-48 top-[35%] h-[450px] w-[450px] rounded-full bg-cyan-500/[0.06] blur-[140px]" />
        <div className="absolute bottom-0 left-1/3 h-[400px] w-[400px] rounded-full bg-purple-600/[0.06] blur-[140px]" />
      </div>

      {/* ================= HERO SECTION ================= */}

      <section
        id="home"
        className="relative z-10 px-5 pb-24 pt-20 sm:px-6 sm:pb-32 sm:pt-28"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2 lg:gap-10">
          {/* Hero content */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="text-center lg:text-left"
          >
            <motion.div variants={fadeUp}>
              <span className="inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-500/[0.08] px-4 py-2 text-xs font-medium text-blue-300 sm:text-sm">
                <Sparkles size={15} />
                Hello, I'm {personalInfo.name}
              </span>
            </motion.div>

            <motion.h1
              variants={fadeUp}
              className="mt-8 font-display text-4xl font-bold leading-[1.15] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[64px]"
            >
              Building Modern
              <span className="mt-2 block gradient-text">
                Digital Experiences.
              </span>
            </motion.h1>

            <motion.p
              variants={fadeUp}
              className="mx-auto mt-7 max-w-xl text-sm leading-8 text-slate-400 sm:text-base lg:mx-0"
            >
              I'm a Full-Stack Developer interested in creating responsive,
              user-friendly web applications using React, Node.js, Express.js
              and MongoDB.
            </motion.p>

            {/* Hero action buttons */}

            <motion.div
              variants={fadeUp}
              className="mt-9 flex flex-wrap justify-center gap-4 lg:justify-start"
            >
              <Link
                to="/projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition-all duration-300 hover:-translate-y-1 hover:bg-blue-500 hover:shadow-blue-500/30"
              >
                Explore My Work
                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/70 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:border-cyan-400/40 hover:bg-slate-800"
                >
                  <Download size={17} />
                  View Resume
                </a>
             
            </motion.div>

            {/* Social links */}

            <motion.div
              variants={fadeUp}
              className="mt-9 flex items-center justify-center gap-5 lg:justify-start"
            >
              {hasGithub && (
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="text-slate-400 transition-all hover:-translate-y-1 hover:text-white"
                >
                  <FaGithub size={21} />
                </a>
              )}

              {hasLinkedin && (
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="text-slate-400 transition-all hover:-translate-y-1 hover:text-blue-400"
                >
                  <FaLinkedin size={21} />
                </a>
              )}

              {email && (
                <a
                  href={email}
                  aria-label="Send email"
                  className="text-slate-400 transition-all hover:-translate-y-1 hover:text-cyan-400"
                >
                  <Mail size={21} />
                </a>
              )}
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="mt-12 flex items-center justify-center gap-2 text-xs text-slate-500 lg:justify-start"
            >
              <MapPin size={14} />
              Indore, Madhya Pradesh, India
            </motion.div>
          </motion.div>

          {/* Developer Profile Photo */}

          <motion.div
            initial={{ opacity: 0, scale: 0.92, x: 25 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative mx-auto w-full max-w-md"
          >
            {/* Background glow */}
            <div className="absolute inset-8 rounded-full bg-blue-500/20 blur-[100px]" />
            <div className="absolute -right-5 top-10 h-32 w-32 rounded-full bg-purple-500/10 blur-[70px]" />

            {/* Main photo frame */}
            <div className="relative mx-auto max-w-[360px]">
              {/* Gradient border */}
              <div className="absolute -inset-[2px] rounded-[32px] bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-500 opacity-70 blur-[1px]" />

              <div className="relative overflow-hidden rounded-[30px] border border-white/10 bg-[#101827] p-2 shadow-2xl shadow-blue-950/40">
                {/* Profile image */}
                <div className="relative overflow-hidden rounded-[24px] bg-gradient-to-br from-[#172b49] to-[#111827]">
                  <img
                    src="/images/ganesh-profile.jpg"
                    alt="Ganesh Prasad - Full Stack Developer"
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                    width="400"
                    height="500"
                    className="aspect-[4/5] w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                  />

                  {/* Bottom gradient overlay */}
                  <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#07111f] via-[#07111f]/40 to-transparent pointer-events-none" />

                  {/* Name on image */}
                  <div className="absolute bottom-5 left-5 right-5">
                    <p className="text-xs font-medium uppercase tracking-[0.2em] text-cyan-300">
                      Hello, I'm
                    </p>

                    <h2 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
                      {personalInfo.name}
                    </h2>

                    <p className="mt-1 text-sm text-slate-300">
                      Full-Stack Developer
                    </p>
                  </div>
                </div>

                {/* Small bottom information */}
                <div className="flex items-center justify-between gap-3 px-3 py-4">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.7)]" />
                    <span className="text-xs font-medium text-slate-300">
                      Open to Opportunities
                    </span>
                  </div>

                  <span className="font-display text-xs font-bold text-slate-500">
                    GP<span className="text-cyan-400">.dev</span>
                  </span>
                </div>
              </div>
            </div>

            {/* Floating label - Clean Code */}
            <motion.div
              animate={{ y: [0, -7, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-5 top-16 hidden rounded-xl border border-blue-400/20 bg-[#111c30] px-4 py-3 shadow-xl sm:block"
            >
              <div className="flex items-center gap-2 text-xs font-medium text-blue-300">
                <Code2 size={15} />
                Clean Code
              </div>
            </motion.div>

            {/* Floating label - Always Learning */}
            <motion.div
              animate={{ y: [0, 7, 0] }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute -right-5 bottom-24 hidden rounded-xl border border-emerald-400/20 bg-[#111c30] px-4 py-3 shadow-xl sm:block"
            >
              <div className="flex items-center gap-2 text-xs font-medium text-emerald-300">
                <CheckCircle2 size={15} />
                Always Learning
              </div>
            </motion.div>
          </motion.div>
        </div>

        <div className="relative mx-auto mt-20 flex max-w-6xl flex-col items-center gap-2 text-slate-500">
          <span className="text-[10px] uppercase tracking-[0.3em]">
            Scroll to explore
          </span>
          <div className="h-10 w-px bg-gradient-to-b from-blue-400 to-transparent" />
        </div>
      </section>

      {/* ================= ABOUT SECTION ================= */}

      <section
        id="about"
        className="relative z-10 mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-6"
      >
        <SectionHeading
          eyebrow="Get to know me"
          title="About"
          highlight="Me."
          description="A little about my background, education, interests and approach to software development."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
          {/* Main About Card */}

          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="rounded-2xl border border-white/[0.08] bg-[#101827]/90 p-7 sm:p-9 lg:col-span-3"
          >
            <div className="mb-7 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 text-blue-400">
                <Code2 size={22} />
              </div>

              <div>
                <h3 className="font-display text-lg font-bold text-white">
                  Who I Am
                </h3>
                <p className="text-xs text-slate-500">Full-Stack Developer</p>
              </div>
            </div>

            <div className="space-y-5 text-sm leading-8 text-slate-400 sm:text-base">
              <p>
                I'm{" "}
                <span className="font-semibold text-white">
                  {personalInfo.name}
                </span>
                , a 2025 B.E. Information Technology graduate with an interest
                in web development and modern software technologies.
              </p>

              <p>
                I enjoy building web applications using the MERN stack, working
                on frontend interfaces and backend functionality. My focus is on
                responsive user experiences, REST APIs and database-driven
                applications.
              </p>

              <p>
                Through projects like HomeHive and Blood4U, I've gained
                practical experience in application development and strengthened
                my understanding of full-stack development.
              </p>

              <p>
                I'm continuously learning, improving my problem-solving
                abilities and looking forward to contributing to real-world
                development projects.
              </p>
            </div>

            <div className="mt-8 border-t border-slate-800 pt-7">
              <h4 className="mb-5 text-sm font-semibold text-white">
                What I Focus On
              </h4>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {strengths.map((item) => (
                  <div key={item} className="flex items-start gap-2.5">
                    <CheckCircle2
                      size={17}
                      className="mt-1 shrink-0 text-emerald-400"
                    />
                    <span className="text-xs text-slate-400 sm:text-sm">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Information Cards */}

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="flex flex-col gap-5 lg:col-span-2"
          >
            <motion.div variants={fadeUp} className="surface-card flex-1 p-7">
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 text-blue-400">
                <GraduationCap size={23} />
              </div>

              <p className="mb-2 text-xs uppercase tracking-wider text-slate-500">
                Education
              </p>

              <h3 className="font-display text-lg font-bold text-white">
                B.E. Information Technology
              </h3>

              <p className="mt-2 text-sm text-slate-400">IET-DAVV, Indore</p>

              <p className="mt-3 text-xs text-blue-400">2021 – 2025</p>
            </motion.div>

            <motion.div variants={fadeUp} className="surface-card flex-1 p-7">
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-400">
                <BriefcaseBusiness size={22} />
              </div>

              <p className="mb-2 text-xs uppercase tracking-wider text-slate-500">
                Professional Interest
              </p>

              <h3 className="font-display text-lg font-bold text-white">
                Full-Stack Development
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-400">
                Interested in frontend development, backend systems, API
                development and building complete web applications.
              </p>
            </motion.div>

            <motion.div variants={fadeUp} className="surface-card flex-1 p-7">
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-purple-500/20 bg-purple-500/10 text-purple-400">
                <Terminal size={22} />
              </div>

              <p className="mb-2 text-xs uppercase tracking-wider text-slate-500">
                Development Approach
              </p>

              <h3 className="font-display text-lg font-bold text-white">
                Learn. Build. Improve.
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-400">
                Focused on practical learning, maintainable code and
                continuously improving development skills.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ================= SKILLS SECTION ================= */}

      <section
        id="skills"
        className="relative z-10 mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-6"
      >
        <SectionHeading
          eyebrow="My Expertise"
          title="Technical"
          highlight="Skills."
          description="Technologies, programming languages and tools I use while learning and developing modern web applications."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {skills.map((skill, index) => (
            <motion.div
              key={skill.category}
              variants={fadeUp}
              whileHover={{ y: -6 }}
              className="group relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#101827] p-6 transition-colors duration-300 hover:border-blue-500/40"
            >
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-blue-500/[0.04] blur-2xl transition-all duration-500 group-hover:bg-blue-500/[0.12]" />

              <div className="relative">
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-slate-800 transition-all duration-300 group-hover:border-blue-400/30 group-hover:bg-blue-500/10">
                  {renderIcon(skill.iconName, skill.color)}
                </div>

                <span className="text-[10px] font-semibold uppercase tracking-widest text-slate-500">
                  Category 0{index + 1}
                </span>

                <h3 className="mb-3 mt-2 font-display text-lg font-bold text-white transition-colors group-hover:text-blue-400">
                  {skill.category}
                </h3>

                <p className="text-xs leading-7 text-slate-400">
                  {skill.items}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-8 flex flex-col gap-4 rounded-2xl border border-white/[0.08] bg-[#101827]/70 p-6 sm:flex-row sm:items-center sm:p-8"
        >
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-500/20 bg-cyan-500/10 text-cyan-400">
            <Layers size={22} />
          </div>

          <div className="flex-1">
            <h3 className="font-display text-base font-bold text-white">
              My Development Toolkit
            </h3>

            <p className="mt-1 text-xs leading-6 text-slate-400 sm:text-sm">
              A combination of frontend, backend and development tools for
              building complete applications.
            </p>
          </div>

          <Link
            to="/skills"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-blue-400 transition-colors hover:text-cyan-300"
          >
            Explore Skills
            <ArrowUpRight size={16} />
          </Link>
        </motion.div>
      </section>

      {/* ================= PROJECTS SECTION ================= */}

      <section
        id="projects"
        className="relative z-10 mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-6"
      >
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Selected Work"
            title="Featured"
            highlight="Projects."
            description="A selection of applications I've worked on, showcasing my development skills and practical learning."
          />

          <p className="mb-12 text-xs text-slate-500">
            {projects.length} Featured Projects
          </p>
        </div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 gap-7 md:grid-cols-2"
        >
          {projects.map((project, index) => {
            const validGithub = isValidUrl(project.github);
            const validDemo = isValidUrl(project.liveDemo);

            return (
              <motion.article
                key={project.id}
                variants={fadeUp}
                whileHover={{ y: -6 }}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#101827] transition-colors duration-300 hover:border-blue-500/40"
              >
                <ProjectVisual project={project} index={index} />

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <div className="mb-4 flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-xl font-bold text-white transition-colors group-hover:text-blue-400">
                        {project.title}
                      </h3>

                      <p className="mt-1 text-xs text-slate-500">
                        Full-Stack Web Application
                      </p>
                    </div>

                    <span className="rounded-lg bg-slate-800 p-2.5 text-blue-400">
                      <Code2 size={19} />
                    </span>
                  </div>

                  <p className="mb-6 text-sm leading-7 text-slate-400">
                    {project.shortDescription}
                  </p>

                  <div className="mb-7">
                    <p className="mb-3 text-[10px] font-bold uppercase tracking-widest text-slate-500">
                      Technologies Used
                    </p>

                    <div className="flex flex-wrap gap-2">
                      {(project.tech || []).map((tech, idx) => (
                        <span
                          key={`${project.id}-${tech}-${idx}`}
                          className="rounded-lg border border-slate-700/80 bg-slate-800/80 px-3 py-1.5 text-xs text-slate-300 transition-colors hover:border-blue-400/30 hover:text-blue-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-auto flex flex-wrap items-center gap-5 border-t border-slate-800 pt-5">
                    {validGithub && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-xs font-semibold text-slate-300 transition-colors hover:text-white"
                      >
                        <FaGithub size={16} />
                        Source Code
                      </a>
                    )}

                    {validDemo && (
                      <a
                        href={project.liveDemo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-xs font-semibold text-blue-400 transition-colors hover:text-cyan-300"
                      >
                        <ExternalLink size={15} />
                        Live Demo
                      </a>
                    )}

                    {!validGithub && !validDemo && (
                      <span className="text-xs text-slate-500">
                        Project links coming soon
                      </span>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>

        <div className="mt-9 text-center">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800/60 px-6 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-1 hover:border-blue-400/40 hover:bg-slate-800"
          >
            View All Projects
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* ================= CONTACT SECTION ================= */}

      <section
        id="contact"
        className="relative z-10 mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:px-6"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7 }}
          className="relative overflow-hidden rounded-3xl border border-blue-500/20 bg-gradient-to-br from-[#111e37] via-[#101827] to-[#101827] p-8 sm:p-14"
        >
          <div className="absolute -right-24 -top-32 h-80 w-80 rounded-full bg-blue-500/10 blur-[100px]" />
          <div className="absolute -bottom-32 -left-20 h-72 w-72 rounded-full bg-cyan-500/[0.08] blur-[100px]" />

          <div className="relative z-10 mx-auto max-w-3xl text-center">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-xs font-semibold text-emerald-400">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              Open to Opportunities
            </div>

            <div className="mx-auto mb-7 flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-500/20 bg-blue-500/10 text-blue-400">
              <Mail size={27} />
            </div>

            <span className="text-xs font-bold uppercase tracking-[0.25em] text-cyan-400">
              Get In Touch
            </span>

            <h2 className="mt-4 font-display text-3xl font-bold leading-tight text-white sm:text-4xl md:text-5xl">
              Let's Build Something
              <span className="mt-2 block gradient-text">Together.</span>
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-slate-400 sm:text-base">
              I'm interested in entry-level Full-Stack Developer opportunities
              and collaborative projects. If you have an opportunity or an idea,
              let's connect.
            </p>

            <div className="mt-9 mb-6 flex flex-wrap justify-center gap-4">
              {email && (
                <a
                  href={email}
                  className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition-all hover:-translate-y-1 hover:bg-blue-500"
                >
                  <Mail size={17} />
                  Let's Talk
                  <ArrowRight size={17} />
                </a>
              )}

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-800 px-7 py-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-1 hover:border-blue-500/50"
              >
                Contact Me
                <ArrowUpRight size={17} />
              </Link>
            </div>

            {personalInfo.email && (
              <p className="mt-12 break-all text-xs text-slate-500">
                Or email me directly:{" "}
                {personalInfo.email.replace("mailto:", "")}
              </p>
            )}
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default HomePage;
