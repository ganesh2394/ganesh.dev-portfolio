import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BriefcaseBusiness,
  CalendarDays,
  CheckCircle2,
  Code2,
  Download,
  GraduationCap,
  Laptop,
  Lightbulb,
  Mail,
  MapPin,
  Rocket,
  Target,
  UserRound,
  Workflow,
} from "lucide-react";

import { useEffect, useState } from "react";
import { getPrimaryResume } from "../services/resumeService";

// -------------------------------------
// DATA
// -------------------------------------

const education = [
  {
    period: "2021 – 2025",
    title: "Bachelor of Engineering",
    subtitle: "Information Technology",
    institute: "Institute of Engineering & Technology, DAVV, Indore",
    score: "CGPA: 6.63",
    icon: GraduationCap,
  },
];

const experience = [
  {
    period: "22 July – 5 September 2024",
    title: "Cyber Gyan Internship",
    organization: "C-DAC",
    description:
      "Completed internship training in Ethical Hacking and Penetration Testing, gaining exposure to cybersecurity concepts and security fundamentals.",
    tags: ["Cybersecurity", "Ethical Hacking", "Penetration Testing"],
  },
  {
    period: "October – November 2023",
    title: "Salesforce Developer Virtual Internship",
    organization: "Salesforce",
    description:
      "Explored Salesforce platform fundamentals and learned application development concepts through a virtual internship.",
    tags: ["Salesforce", "Platform Fundamentals", "Development"],
  },
];

const values = [
  {
    icon: Lightbulb,
    title: "Continuous Learning",
    description:
      "I enjoy learning new technologies and improving my development skills step by step.",
  },
  {
    icon: Workflow,
    title: "Problem Solving",
    description:
      "I like breaking complex problems into smaller tasks and building practical solutions.",
  },
  {
    icon: Rocket,
    title: "Building Projects",
    description:
      "I turn ideas into functional web applications with a focus on useful user experiences.",
  },
];

const technologies = [
  "JavaScript",
  "React.js",
  "Node.js",
  "Express.js",
  "MongoDB",
  "MySQL",
  "HTML5",
  "CSS3",
  "Tailwind CSS",
  "REST APIs",
  "Git",
  "GitHub",
  "Postman",
];

const certifications = [
  {
    title: "Salesforce Certified Platform Foundations",
    organization: "Salesforce",
    description:
      "Certification covering foundational knowledge of the Salesforce platform.",
  },
];

// -------------------------------------
// ANIMATION VARIANTS
// -------------------------------------

const fadeUp = {
  hidden: { opacity: 0, y: 35 },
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
      staggerChildren: 0.15,
    },
  },
};

// -------------------------------------
// REUSABLE COMPONENTS
// -------------------------------------

function Reveal({ children, className = "", delay = 0 }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      variants={fadeUp}
      initial={shouldReduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mb-12 max-w-2xl">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-cyan-400 sm:text-sm">
        {eyebrow}
      </p>

      <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>

      {description && (
        <p className="mt-4 leading-7 text-slate-400">{description}</p>
      )}
    </div>
  );
}

// -------------------------------------
// ABOUT PAGE
// -------------------------------------

function AboutPage() {
  const shouldReduceMotion = useReducedMotion();
  const [primaryResume, setPrimaryResume] = useState(null);
  const resumeUrl = primaryResume?.secureUrl || "/resume/ganeshprasad_sft.pdf";
  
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

  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[#080b14] text-white">
      {/* Background Decoration */}

      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />
        <div className="absolute -right-40 top-[40%] h-96 w-96 rounded-full bg-violet-500/10 blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-blue-500/5 blur-[120px]" />
      </div>

      <div className="relative z-10">
        {/* ================================= */}
        {/* HERO SECTION */}
        {/* ================================= */}

        <section className="mx-auto grid max-w-7xl items-center gap-14 px-6 pb-24 pt-28 sm:px-10 lg:grid-cols-[1.2fr_0.8fr] lg:px-12 lg:pb-32 lg:pt-36">
          {/* Left Content (Completely Unchanged) */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, x: -35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2 text-sm text-cyan-300">
              <UserRound size={16} />
              Get to know me
            </div>

            <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              About
              <span className="block bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400 bg-clip-text text-transparent">
                Me.
              </span>
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300">
              Hello! I'm{" "}
              <span className="font-semibold text-white">Ganesh Prasad</span>,
              an Information Technology graduate and aspiring Full-Stack
              Developer. I enjoy building web applications and turning ideas
              into practical digital solutions.
            </p>

            <p className="mt-4 max-w-2xl leading-8 text-slate-400">
              My primary interests are frontend and backend development. I have
              explored technologies like React, JavaScript, Node.js, Express.js,
              and MongoDB while developing practical projects.
            </p>

            {/* Buttons */}
            <div className="mt-8 flex flex-wrap gap-4">
              
                <a
                  href={resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3 font-semibold text-white shadow-lg shadow-cyan-500/20 transition duration-300 hover:-translate-y-1 hover:shadow-cyan-500/30"
                >
                  <Download size={18} />
                  Download Resume
                </a>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-6 py-3 font-semibold text-white transition duration-300 hover:-translate-y-1 hover:border-cyan-400/50 hover:bg-white/5"
              >
                Let's Connect
                <ArrowUpRight size={18} />
              </Link>
            </div>

            {/* Basic Details */}
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-400">
              <span className="inline-flex items-center gap-2">
                <MapPin size={16} className="text-cyan-400" />
                Indore, Madhya Pradesh
              </span>

              <span className="inline-flex items-center gap-2">
                <BriefcaseBusiness size={16} className="text-cyan-400" />
                Open to opportunities
              </span>
            </div>
          </motion.div>

          {/* Right Dynamic Floating Visual (No Card Box) */}
          <motion.div
            initial={
              shouldReduceMotion ? false : { opacity: 0, scale: 0.9, x: 25 }
            }
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative mx-auto flex w-full max-w-md items-center justify-center py-6"
          >
            {/* 1. Dynamic Multi-Color Ambient Background Glow */}
            <motion.div
              animate={
                shouldReduceMotion
                  ? {}
                  : {
                      scale: [1, 1.08, 1],
                      rotate: [0, 180, 360],
                    }
              }
              transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
              className="absolute h-72 w-72 rounded-full bg-gradient-to-tr from-cyan-500/25 via-blue-500/20 to-violet-500/25 blur-3xl sm:h-80 sm:w-80"
            />

            {/* 2. Outer Dashed Orbit Ring */}
            <motion.div
              animate={shouldReduceMotion ? {} : { rotate: 360 }}
              transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
              className="absolute h-[310px] w-[310px] rounded-full border border-dashed border-cyan-400/25 sm:h-[370px] sm:w-[370px]"
            >
              {/* Orbiting Glowing Dot 1 */}
              <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-cyan-400 shadow-[0_0_12px_#22d3ee]" />
            </motion.div>

            {/* 3. Inner Subtle Orbit Ring (Counter-Rotating) */}
            <motion.div
              animate={shouldReduceMotion ? {} : { rotate: -360 }}
              transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
              className="absolute h-[265px] w-[265px] rounded-full border border-violet-400/20 sm:h-[320px] sm:w-[320px]"
            >
              {/* Orbiting Glowing Dot 2 */}
              <span className="absolute -bottom-1.5 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-violet-400 shadow-[0_0_12px_#a78bfa]" />
            </motion.div>

            {/* 4. Floating Circular Portrait with Gradient Ring */}
            <motion.div
              animate={shouldReduceMotion ? {} : { y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="group relative z-10 h-60 w-60 rounded-full bg-gradient-to-tr from-cyan-400 via-blue-500 to-violet-500 p-[3px] shadow-[0_0_50px_-12px_rgba(34,211,238,0.45)] sm:h-72 sm:w-72"
            >
              <div className="relative h-full w-full overflow-hidden rounded-full bg-[#0b1120]">
                {/* Replace src with your actual photo, e.g. "/ganesh.jpg" */}
                <img
                  src="/images/ganesh-profile.jpg"
                  alt="Ganesh Prasad"
                  className="h-full w-full object-cover object-[50%_30%] transition duration-500 ease-out group-hover:scale-105"
                />
                {/* Subtle bottom inner vignette for depth */}
                <div className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-white/15" />
              </div>
            </motion.div>

            {/* 5. Floating Glass Pill: Top Left (Clean Code) */}
            <motion.div
              animate={shouldReduceMotion ? {} : { y: [0, -8, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute left-0 top-6 z-20 flex items-center gap-2 rounded-full border border-cyan-400/25 bg-[#0f172a]/80 px-4 py-2 text-xs font-medium text-cyan-300 shadow-lg backdrop-blur-md sm:-left-4"
            >
              <Code2 size={15} />
              Full-Stack Dev
            </motion.div>

            {/* 6. Floating Glass Pill: Top Right (Education) */}
            <motion.div
              animate={shouldReduceMotion ? {} : { y: [0, 8, 0] }}
              transition={{
                duration: 4.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute right-0 top-10 z-20 flex items-center gap-2 rounded-full border border-violet-400/25 bg-[#0f172a]/80 px-4 py-2 text-xs font-medium text-violet-300 shadow-lg backdrop-blur-md sm:-right-4"
            >
              <GraduationCap size={15} />
              B.E. IT (2025)
            </motion.div>

            {/* 7. Floating Glass Pill: Bottom Left (Always Learning) */}
            <motion.div
              animate={shouldReduceMotion ? {} : { y: [0, 7, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute bottom-8 left-0 z-20 flex items-center gap-2 rounded-full border border-emerald-400/25 bg-[#0f172a]/80 px-4 py-2 text-xs font-medium text-emerald-300 shadow-lg backdrop-blur-md sm:-left-2"
            >
              <CheckCircle2 size={15} />
              Always Learning
            </motion.div>

            {/* 8. Floating Glass Pill: Bottom Right (Quick Email) */}
            <motion.a
              href="mailto:gp2581739@gmail.com"
              animate={shouldReduceMotion ? {} : { y: [0, -7, 0] }}
              transition={{
                duration: 4.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute bottom-6 right-0 z-20 flex items-center gap-2 rounded-full border border-white/15 bg-[#0f172a]/85 px-4 py-2 text-xs font-medium text-slate-200 shadow-lg backdrop-blur-md transition hover:border-cyan-400/50 hover:text-cyan-300 sm:-right-2"
            >
              <Mail size={14} className="text-cyan-400" />
              Say Hello
              <ArrowUpRight size={13} />
            </motion.a>
          </motion.div>
        </section>

        {/* ================================= */}
        {/* MY STORY */}
        {/* ================================= */}

        <section className="border-y border-white/5 bg-white/[0.02] px-6 py-24 sm:px-10 lg:px-12">
          <div className="mx-auto max-w-7xl">
            <Reveal>
              <SectionHeading
                eyebrow="My story"
                title="A little more about my journey"
                description="My journey in technology is driven by curiosity, practical learning, and the desire to build useful applications."
              />
            </Reveal>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              className="grid gap-6 md:grid-cols-3"
            >
              {values.map((item) => {
                const Icon = item.icon;

                return (
                  <motion.article
                    key={item.title}
                    variants={fadeUp}
                    whileHover={shouldReduceMotion ? {} : { y: -7 }}
                    className="group rounded-2xl border border-white/10 bg-[#101522] p-7 transition-colors duration-300 hover:border-cyan-400/30 hover:shadow-xl hover:shadow-cyan-950/20"
                  >
                    <div className="mb-6 inline-flex rounded-xl bg-cyan-400/10 p-3 text-cyan-300 transition group-hover:bg-cyan-400/20">
                      <Icon size={25} />
                    </div>

                    <h3 className="text-xl font-semibold text-white">
                      {item.title}
                    </h3>

                    <p className="mt-3 leading-7 text-slate-400">
                      {item.description}
                    </p>
                  </motion.article>
                );
              })}
            </motion.div>
          </div>
        </section>

        {/* ================================= */}
        {/* EDUCATION */}
        {/* ================================= */}

        <section className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-12">
          <Reveal>
            <SectionHeading
              eyebrow="Education"
              title="My academic background"
              description="The foundation of my technical knowledge and learning journey."
            />
          </Reveal>

          <div className="relative ml-3 border-l border-cyan-400/30 pl-8">
            {education.map((item, index) => {
              const Icon = item.icon;

              return (
                <Reveal key={item.title} delay={index * 0.1}>
                  <article className="relative">
                    <span className="absolute -left-[43px] top-1 flex h-7 w-7 items-center justify-center rounded-full border border-cyan-400/40 bg-[#080b14] text-cyan-300">
                      <Icon size={15} />
                    </span>

                    <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#111827] to-[#0c111d] p-6 transition duration-300 hover:border-cyan-400/30 sm:p-8">
                      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                        <span className="inline-flex items-center gap-2 text-sm font-medium text-cyan-300">
                          <CalendarDays size={16} />
                          {item.period}
                        </span>

                        <span className="rounded-full border border-emerald-400/20 bg-emerald-400/5 px-3 py-1 text-xs text-emerald-300">
                          Completed
                        </span>
                      </div>

                      <h3 className="text-xl font-bold text-white sm:text-2xl">
                        {item.title}
                      </h3>

                      <p className="mt-1 text-cyan-300">{item.subtitle}</p>

                      <p className="mt-4 text-slate-300">{item.institute}</p>

                      <p className="mt-3 text-sm text-slate-400">
                        {item.score}
                      </p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* ================================= */}
        {/* EXPERIENCE */}
        {/* ================================= */}

        <section className="border-y border-white/5 bg-white/[0.02] px-6 py-24 sm:px-10 lg:px-12">
          <div className="mx-auto max-w-7xl">
            <Reveal>
              <SectionHeading
                eyebrow="Experience & learning"
                title="Internships and training"
                description="Opportunities that helped me explore technology and gain exposure to practical concepts."
              />
            </Reveal>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.1 }}
              className="grid gap-6 lg:grid-cols-2"
            >
              {experience.map((item) => (
                <motion.article
                  key={item.title}
                  variants={fadeUp}
                  whileHover={shouldReduceMotion ? {} : { y: -5 }}
                  className="rounded-2xl border border-white/10 bg-[#101522] p-7 transition-colors duration-300 hover:border-violet-400/30"
                >
                  <div className="mb-5 flex items-center justify-between gap-3">
                    <span className="rounded-lg bg-violet-400/10 p-3 text-violet-300">
                      <BriefcaseBusiness size={22} />
                    </span>

                    <span className="text-right text-xs text-slate-500 sm:text-sm">
                      {item.period}
                    </span>
                  </div>

                  <p className="text-sm font-medium text-cyan-300">
                    {item.organization}
                  </p>

                  <h3 className="mt-2 text-xl font-bold text-white">
                    {item.title}
                  </h3>

                  <p className="mt-4 leading-7 text-slate-400">
                    {item.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.article>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ================================= */}
        {/* CERTIFICATIONS */}
        {/* ================================= */}

        <section className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-12">
          <Reveal>
            <SectionHeading
              eyebrow="Certifications"
              title="Learning achievements"
              description="Certifications that reflect my interest in learning and exploring technology."
            />
          </Reveal>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="grid gap-5 md:grid-cols-2"
          >
            {certifications.map((item) => (
              <motion.article
                key={item.title}
                variants={fadeUp}
                className="flex gap-5 rounded-2xl border border-white/10 bg-[#101522] p-6 transition duration-300 hover:border-cyan-400/30"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-300">
                  <Award size={24} />
                </div>

                <div>
                  <p className="text-sm font-medium text-cyan-300">
                    {item.organization}
                  </p>

                  <h3 className="mt-1 font-semibold text-white">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-slate-400">
                    {item.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </section>

        {/* ================================= */}
        {/* TECH STACK */}
        {/* ================================= */}

        <section className="border-y border-white/5 bg-white/[0.02] px-6 py-24 sm:px-10 lg:px-12">
          <div className="mx-auto max-w-7xl">
            <Reveal>
              <SectionHeading
                eyebrow="Technical toolkit"
                title="Technologies I work with"
                description="Tools and technologies I have explored and used while learning and building projects."
              />
            </Reveal>

            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="flex flex-wrap gap-3"
            >
              {technologies.map((technology) => (
                <motion.span
                  key={technology}
                  variants={fadeUp}
                  whileHover={shouldReduceMotion ? {} : { y: -4 }}
                  className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#111827] px-4 py-3 text-sm font-medium text-slate-300 transition duration-300 hover:border-cyan-400/40 hover:bg-cyan-400/5 hover:text-cyan-200"
                >
                  <Code2 size={15} className="text-cyan-400" />
                  {technology}
                </motion.span>
              ))}
            </motion.div>

            {/* Learning Banner */}

            <Reveal>
              <div className="mt-12 rounded-2xl border border-white/10 bg-gradient-to-r from-cyan-500/10 via-blue-500/5 to-violet-500/10 p-7 sm:p-9">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-white">
                      Always learning, always building.
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-slate-400">
                      I am continuously improving my development fundamentals
                      and exploring better ways to build applications.
                    </p>
                  </div>

                  <Link
                    to="/projects"
                    className="inline-flex shrink-0 items-center gap-2 font-semibold text-cyan-300 transition hover:text-white"
                  >
                    Explore my projects
                    <ArrowRight size={18} />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ================================= */}
        {/* CAREER GOAL / CTA */}
        {/* ================================= */}

        <section className="px-6 py-24 sm:px-10 lg:px-12">
          <Reveal>
            <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-[#122033] via-[#111827] to-[#17112c] p-8 text-center sm:p-14">
              <motion.span
                animate={shouldReduceMotion ? {} : { y: [0, -5, 0] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="mx-auto mb-6 inline-flex rounded-2xl bg-cyan-400/10 p-4 text-cyan-300"
              >
                <Target size={30} />
              </motion.span>

              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">
                What's next?
              </p>

              <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-bold leading-tight text-white sm:text-4xl">
                Looking forward to building something meaningful.
              </h2>

              <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-400">
                I am interested in entry-level opportunities where I can
                contribute, learn from experienced developers, and grow as a
                software developer.
              </p>

              <Link
                to="/contact"
                className="mt-8 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-7 py-3.5 font-semibold text-white transition duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-cyan-500/20"
              >
                Get in Touch
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </Reveal>
        </section>
      </div>
    </main>
  );
}

export default AboutPage;
