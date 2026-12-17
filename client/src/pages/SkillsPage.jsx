
import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Braces,
  Code2,
  Database,
  Globe,
  Layers,
  Layout,
  Server,
  Terminal,
  Wrench,
  Workflow,
  Sparkles,
  GitBranch,
  Monitor,
  Search,
  CheckCircle2,
  Rocket,
  X,
} from "lucide-react";

// ======================================
// SKILL CATEGORIES
// ======================================

const skillCategories = [
  { id: "all", label: "All Skills", icon: Layers },
  { id: "frontend", label: "Frontend", icon: Layout },
  { id: "backend", label: "Backend", icon: Server },
  { id: "database", label: "Database", icon: Database },
  { id: "programming", label: "Programming", icon: Braces },
  { id: "tools", label: "Tools", icon: Wrench },
];

// ======================================
// SKILLS DATA
// ======================================

const skills = [
  {
    name: "HTML5",
    category: "frontend",
    description: "Building structured and semantic web pages.",
    icon: Globe,
    level: "Core technology",
    color: "text-orange-400",
    bg: "bg-orange-400/10",
  },
  {
    name: "CSS3",
    category: "frontend",
    description: "Styling responsive and visually appealing interfaces.",
    icon: Layout,
    level: "Core technology",
    color: "text-blue-400",
    bg: "bg-blue-400/10",
  },
  {
    name: "JavaScript",
    category: "programming",
    description: "Working with ES6+, functions, arrays, objects and DOM concepts.",
    icon: Braces,
    level: "Programming",
    color: "text-yellow-400",
    bg: "bg-yellow-400/10",
  },
  {
    name: "React.js",
    category: "frontend",
    description: "Creating component-based and interactive user interfaces.",
    icon: Code2,
    level: "Frontend",
    color: "text-cyan-400",
    bg: "bg-cyan-400/10",
  },
  {
    name: "Tailwind CSS",
    category: "frontend",
    description: "Building responsive layouts with utility-first styling.",
    icon: Layers,
    level: "Frontend",
    color: "text-teal-400",
    bg: "bg-teal-400/10",
  },
  {
    name: "Node.js",
    category: "backend",
    description: "Developing server-side applications using JavaScript.",
    icon: Server,
    level: "Backend",
    color: "text-green-400",
    bg: "bg-green-400/10",
  },
  {
    name: "Express.js",
    category: "backend",
    description: "Creating REST APIs and handling server-side routes.",
    icon: Workflow,
    level: "Backend",
    color: "text-slate-300",
    bg: "bg-slate-400/10",
  },
  {
    name: "MongoDB",
    category: "database",
    description: "Working with document-based data and collections.",
    icon: Database,
    level: "Database",
    color: "text-green-400",
    bg: "bg-green-400/10",
  },
  {
    name: "MySQL",
    category: "database",
    description: "Understanding relational databases and SQL queries.",
    icon: Database,
    level: "Database",
    color: "text-blue-400",
    bg: "bg-blue-400/10",
  },
  {
    name: "Java",
    category: "programming",
    description: "Learning object-oriented programming and core concepts.",
    icon: Braces,
    level: "Programming",
    color: "text-red-400",
    bg: "bg-red-400/10",
  },
  {
    name: "Git & GitHub",
    category: "tools",
    description: "Managing source code and version control workflows.",
    icon: GitBranch,
    level: "Development tools",
    color: "text-orange-400",
    bg: "bg-orange-400/10",
  },
  {
    name: "Postman",
    category: "tools",
    description: "Testing API endpoints and checking request responses.",
    icon: Terminal,
    level: "Development tools",
    color: "text-orange-400",
    bg: "bg-orange-400/10",
  },
  {
    name: "REST APIs",
    category: "backend",
    description: "Understanding HTTP methods and API communication.",
    icon: Workflow,
    level: "Backend concepts",
    color: "text-violet-400",
    bg: "bg-violet-400/10",
  },
  {
    name: "Mongoose",
    category: "database",
    description: "Working with MongoDB through schemas and models.",
    icon: Database,
    level: "Database",
    color: "text-red-400",
    bg: "bg-red-400/10",
  },
];

// ======================================
// DEVELOPMENT WORKFLOW
// ======================================

const workflow = [
  {
    number: "01",
    title: "Understand",
    description:
      "Understand requirements, identify the problem and plan the application.",
    icon: Search,
  },
  {
    number: "02",
    title: "Design",
    description:
      "Plan the interface, components and overall application structure.",
    icon: Layout,
  },
  {
    number: "03",
    title: "Develop",
    description:
      "Build frontend components, backend functionality and database operations.",
    icon: Code2,
  },
  {
    number: "04",
    title: "Test & Improve",
    description:
      "Test application features, fix issues and improve the user experience.",
    icon: CheckCircle2,
  },
];

// ======================================
// LEARNING GOALS
// ======================================

const learningGoals = [
  "Strengthening JavaScript fundamentals",
  "Improving React development skills",
  "Understanding backend architecture",
  "Practicing data structures and problem solving",
];

// ======================================
// ANIMATION VARIANTS
// ======================================

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const stagger = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

// ======================================
// REUSABLE REVEAL COMPONENT
// ======================================

function Reveal({ children, className = "" }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      variants={fadeUp}
      initial={reduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ======================================
// SECTION HEADING
// ======================================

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

// ======================================
// CODE VISUAL
// ======================================

function CodeVisual() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, scale: 0.9, y: 25 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="relative mx-auto w-full max-w-md"
    >
      <div className="absolute -inset-5 rounded-3xl bg-gradient-to-br from-cyan-500/15 to-violet-500/15 blur-2xl" />

      <motion.div
        animate={reduceMotion ? {} : { y: [0, -6, 0] }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#101725] shadow-2xl shadow-black/40"
      >
        {/* Editor Header */}

        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <div className="flex gap-2">
            <span className="h-3 w-3 rounded-full bg-red-400" />
            <span className="h-3 w-3 rounded-full bg-yellow-400" />
            <span className="h-3 w-3 rounded-full bg-green-400" />
          </div>

          <span className="text-xs text-slate-500">developer.js</span>

          <Code2 size={17} className="text-cyan-400" />
        </div>

        {/* Code */}

        <div className="space-y-4 p-6 font-mono text-xs sm:p-8 sm:text-sm">
          <p className="text-violet-400">const developer = {"{"}</p>

          <p className="pl-5 text-slate-400">
            name: <span className="text-emerald-300">"Ganesh"</span>,
          </p>

          <p className="pl-5 text-slate-400">
            role:{" "}
            <span className="text-emerald-300">
              "Full-Stack Developer"
            </span>
            ,
          </p>

          <p className="pl-5 text-slate-400">
            frontend: <span className="text-cyan-300">"React.js"</span>,
          </p>

          <p className="pl-5 text-slate-400">
            backend: <span className="text-cyan-300">"Node.js"</span>,
          </p>

          <p className="pl-5 text-slate-400">
            database: <span className="text-cyan-300">"MongoDB"</span>,
          </p>

          <p className="pl-5 text-slate-400">
            mindset:{" "}
            <span className="text-emerald-300">"Always Learning"</span>
          </p>

          <p className="text-violet-400">{"}"}</p>

          <div className="border-t border-white/10 pt-4">
            <p className="text-slate-500">
              <span className="text-cyan-400">➜</span> Building something
              meaningful
              <motion.span
                animate={reduceMotion ? {} : { opacity: [1, 0, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="ml-1 text-cyan-400"
              >
                |
              </motion.span>
            </p>
          </div>
        </div>
      </motion.div>

      {/* Floating Label */}

      <motion.div
        animate={reduceMotion ? {} : { y: [0, 8, 0] }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -bottom-5 -right-3 rounded-xl border border-cyan-400/20 bg-[#101725] px-4 py-3 shadow-xl sm:-right-6"
      >
        <div className="flex items-center gap-2 text-sm font-medium text-cyan-300">
          <Sparkles size={16} />
          Always Learning
        </div>
      </motion.div>
    </motion.div>
  );
}

// ======================================
// SKILL CARD
// ======================================

function SkillCard({ skill }) {
  const Icon = skill.icon;
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      layout
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3 }}
      whileHover={reduceMotion ? {} : { y: -6 }}
      className="group rounded-2xl border border-white/10 bg-[#101725] p-6 transition-colors duration-300 hover:border-cyan-400/30 hover:shadow-xl hover:shadow-cyan-950/20"
    >
      <div className="mb-6 flex items-start justify-between">
        <div
          className={`rounded-xl p-3 ${skill.bg} ${skill.color} transition duration-300 group-hover:scale-110`}
        >
          <Icon size={25} />
        </div>

        <ArrowUpRight
          size={18}
          className="text-slate-600 transition group-hover:text-cyan-300"
        />
      </div>

      <h3 className="text-lg font-semibold text-white">{skill.name}</h3>

      <p className="mt-3 min-h-[52px] text-sm leading-6 text-slate-400">
        {skill.description}
      </p>

      <div className="mt-5 border-t border-white/10 pt-4">
        <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
          {skill.level}
        </span>
      </div>
    </motion.article>
  );
}

// ======================================
// MAIN SKILLS PAGE
// ======================================

function SkillsPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const reduceMotion = useReducedMotion();

  const filteredSkills = skills.filter((skill) => {
    const matchesCategory =
      activeCategory === "all" || skill.category === activeCategory;

    const matchesSearch = skill.name
      .toLowerCase()
      .includes(searchTerm.trim().toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[#080b14] text-white">

      {/* Background Decoration */}

      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />
        <div className="absolute -right-40 top-[35rem] h-96 w-96 rounded-full bg-violet-500/10 blur-[120px]" />
      </div>

      <div className="relative z-10">

        {/* ================================= */}
        {/* HERO */}
        {/* ================================= */}

        <section className="mx-auto max-w-7xl px-6 pb-24 pt-28 sm:px-10 lg:px-12 lg:pb-32 lg:pt-36">
          <div className="grid items-center gap-14 lg:grid-cols-[1.2fr_0.8fr]">

            {/* Hero Content */}

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2 text-sm text-cyan-300">
                <Code2 size={16} />
                My Technical Skills
              </div>

              <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                My Tech
                <span className="block bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400 bg-clip-text text-transparent">
                  Stack.
                </span>
              </h1>

              <p className="mt-7 max-w-2xl text-lg leading-8 text-slate-300">
                Technologies, tools and concepts I use while learning and
                building web applications. I enjoy exploring both frontend
                and backend development to understand how complete
                applications work.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3 font-semibold text-white shadow-lg shadow-cyan-500/20 transition hover:-translate-y-1"
                >
                  View My Projects
                  <ArrowRight size={18} />
                </Link>

                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-6 py-3 font-semibold text-white transition hover:-translate-y-1 hover:border-cyan-400/40 hover:bg-white/5"
                >
                  About Me
                  <ArrowUpRight size={18} />
                </Link>
              </div>

              <div className="mt-9 flex flex-wrap gap-x-7 gap-y-3 text-sm text-slate-400">
                {[
                  "Practical learning",
                  "Project-focused",
                  "Continuous improvement",
                ].map((item) => (
                  <span key={item} className="flex items-center gap-2">
                    <CheckCircle2 size={16} className="text-cyan-400" />
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Code Visual */}

            <CodeVisual />
          </div>
        </section>

        {/* ================================= */}
        {/* SKILLS SECTION */}
        {/* ================================= */}

        <section className="border-y border-white/5 bg-white/[0.02] px-6 py-24 sm:px-10 lg:px-12">
          <div className="mx-auto max-w-7xl">

            <Reveal>
              <SectionHeading
                eyebrow="Technical expertise"
                title="Technologies I work with"
                description="Explore my technical toolkit by category. Select a category or search for a particular technology."
              />
            </Reveal>

            {/* Search */}

            <Reveal>
              <div className="mb-7 flex max-w-lg items-center gap-3 rounded-xl border border-white/10 bg-[#101725] px-4 py-3 transition focus-within:border-cyan-400/50">
                <Search size={18} className="shrink-0 text-slate-500" />

                <input
                  type="text"
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder="Search a technology..."
                  aria-label="Search technologies"
                  className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
                />

                {searchTerm && (
                  <button
                    onClick={() => setSearchTerm("")}
                    aria-label="Clear search"
                    className="text-slate-500 transition hover:text-white"
                  >
                    <X size={17} />
                  </button>
                )}
              </div>
            </Reveal>

            {/* Category Filters */}

            <div className="mb-9 flex flex-wrap gap-3">
              {skillCategories.map((category) => {
                const Icon = category.icon;
                const isActive = activeCategory === category.id;

                return (
                  <button
                    key={category.id}
                    onClick={() => setActiveCategory(category.id)}
                    className={`relative inline-flex items-center gap-2 overflow-hidden rounded-xl border px-4 py-3 text-sm font-medium transition duration-300 ${
                      isActive
                        ? "border-cyan-400/40 text-cyan-300"
                        : "border-white/10 bg-[#101725] text-slate-400 hover:border-white/20 hover:text-white"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="activeSkillCategory"
                        className="absolute inset-0 rounded-xl bg-cyan-400/10"
                        transition={{ type: "spring", stiffness: 350, damping: 30 }}
                      />
                    )}

                    <span className="relative z-10 flex items-center gap-2">
                      <Icon size={16} />
                      {category.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Result Count */}

            <div className="mb-5 flex items-center justify-between">
              <p className="text-sm text-slate-500">
                Showing{" "}
                <span className="font-semibold text-cyan-300">
                  {filteredSkills.length}
                </span>{" "}
                technologies
              </p>

              {(activeCategory !== "all" || searchTerm) && (
                <button
                  onClick={() => {
                    setActiveCategory("all");
                    setSearchTerm("");
                  }}
                  className="text-xs font-medium text-slate-400 transition hover:text-cyan-300"
                >
                  Clear filters
                </button>
              )}
            </div>

            {/* Skill Cards */}

            <motion.div
              layout
              className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
            >
              <AnimatePresence mode="popLayout">
                {filteredSkills.map((skill) => (
                  <SkillCard key={skill.name} skill={skill} />
                ))}
              </AnimatePresence>
            </motion.div>

            {/* Empty State */}

            {filteredSkills.length === 0 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-2xl border border-white/10 bg-[#101725] px-5 py-12 text-center"
              >
                <Search className="mx-auto mb-3 text-slate-500" size={28} />

                <p className="font-semibold text-white">No skills found</p>

                <p className="mt-2 text-sm text-slate-400">
                  Try another technology name or category.
                </p>

                <button
                  onClick={() => {
                    setSearchTerm("");
                    setActiveCategory("all");
                  }}
                  className="mt-5 text-sm font-semibold text-cyan-300 hover:text-white"
                >
                  Clear filters
                </button>
              </motion.div>
            )}
          </div>
        </section>

        {/* ================================= */}
        {/* DEVELOPMENT WORKFLOW */}
        {/* ================================= */}

        <section className="mx-auto max-w-7xl px-6 py-24 sm:px-10 lg:px-12">
          <Reveal>
            <SectionHeading
              eyebrow="My development process"
              title="How I approach development"
              description="A simple workflow I follow when working on an application or learning a new technology."
            />
          </Reveal>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.15 }}
            className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
          >
            {workflow.map((step) => {
              const Icon = step.icon;

              return (
                <motion.article
                  key={step.number}
                  variants={fadeUp}
                  whileHover={reduceMotion ? {} : { y: -7 }}
                  className="group relative rounded-2xl border border-white/10 bg-[#101725] p-6 transition-colors hover:border-cyan-400/30"
                >
                  <div className="mb-7 flex items-center justify-between">
                    <span className="text-3xl font-bold text-white/10">
                      {step.number}
                    </span>

                    <div className="rounded-xl bg-cyan-400/10 p-3 text-cyan-300 transition group-hover:bg-cyan-400/20">
                      <Icon size={23} />
                    </div>
                  </div>

                  <h3 className="text-lg font-semibold text-white">
                    {step.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-400">
                    {step.description}
                  </p>
                </motion.article>
              );
            })}
          </motion.div>
        </section>

        {/* ================================= */}
        {/* CURRENT LEARNING */}
        {/* ================================= */}

        <section className="border-y border-white/5 bg-white/[0.02] px-6 py-24 sm:px-10 lg:px-12">
          <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">

            <div>
              <Reveal>
                <SectionHeading
                  eyebrow="Growth mindset"
                  title="Always improving my skills"
                  description="Technology keeps evolving, and I believe consistent practice is important for becoming a better developer."
                />
              </Reveal>

              <motion.div
                variants={stagger}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="space-y-4"
              >
                {learningGoals.map((goal) => (
                  <motion.div
                    key={goal}
                    variants={fadeUp}
                    className="flex items-start gap-3 rounded-xl border border-white/10 bg-[#101725] p-4 transition hover:border-cyan-400/30"
                  >
                    <CheckCircle2
                      size={19}
                      className="mt-0.5 shrink-0 text-cyan-400"
                    />

                    <p className="text-sm leading-6 text-slate-300">{goal}</p>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Learning Card */}

            <Reveal>
              <motion.div
                whileHover={reduceMotion ? {} : { y: -5 }}
                className="relative overflow-hidden rounded-3xl border border-violet-400/20 bg-gradient-to-br from-violet-500/10 via-[#101725] to-cyan-500/10 p-8 sm:p-10"
              >
                <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-violet-400/10 blur-3xl" />

                <div className="relative">
                  <div className="mb-8 inline-flex rounded-2xl bg-violet-400/10 p-4 text-violet-300">
                    <Rocket size={30} />
                  </div>

                  <h3 className="text-2xl font-bold text-white">
                    Learning by building.
                  </h3>

                  <p className="mt-4 leading-7 text-slate-400">
                    My goal is to strengthen my fundamentals, gain practical
                    development experience and contribute to real-world
                    software projects.
                  </p>

                  <Link
                    to="/projects"
                    className="mt-8 inline-flex items-center gap-2 font-semibold text-cyan-300 transition hover:text-white"
                  >
                    See what I've built
                    <ArrowRight size={18} />
                  </Link>
                </div>
              </motion.div>
            </Reveal>
          </div>
        </section>

        {/* ================================= */}
        {/* FINAL CTA */}
        {/* ================================= */}

        <section className="px-6 py-24 sm:px-10 lg:px-12">
          <Reveal>
            <div className="mx-auto max-w-7xl rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-[#122033] via-[#111827] to-[#17112c] p-8 text-center sm:p-14">
              <motion.div
                animate={reduceMotion ? {} : { y: [0, -5, 0] }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="mx-auto mb-6 inline-flex rounded-2xl bg-cyan-400/10 p-4 text-cyan-300"
              >
                <Monitor size={30} />
              </motion.div>

              <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-300">
                Let's work together
              </p>

              <h2 className="mx-auto mt-4 max-w-3xl text-3xl font-bold text-white sm:text-4xl">
                Have a project or opportunity in mind?
              </h2>

              <p className="mx-auto mt-5 max-w-2xl leading-7 text-slate-400">
                I would love to connect, discuss ideas and explore
                opportunities to contribute as a developer.
              </p>

              <Link
                to="/contact"
                className="mt-8 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-7 py-3.5 font-semibold text-white transition hover:-translate-y-1 hover:shadow-lg hover:shadow-cyan-500/20"
              >
                Contact Me
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </Reveal>
        </section>
      </div>
    </main>
  );
}

export default SkillsPage;
