
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";

import {
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
  Search,
  Code2,
  Layers,
  X,
  BriefcaseBusiness,
  Sparkles,
  Monitor,
  Database,
  Globe,
  Rocket,
  CheckCircle2,
  FolderCode,
} from "lucide-react";

import { FaGithub } from "react-icons/fa";

// --------------------------------------------------
// PROJECT DATA
// --------------------------------------------------

const projects = [
  {
    id: 1,
    title: "Blood4U",
    category: "Full Stack",
    subtitle: "Blood Donor Connection Platform",
    description:
      "A web application created to help connect people looking for blood donors with potential donors. This project helped me practice application development and build a solution around a real-world problem.",
    problem:
      "Finding a suitable blood donor when someone needs help can be challenging. Blood4U explores how a digital platform can make donor discovery and connection easier.",
    solution:
      "I developed a web application with a frontend and backend that supports a blood donor connection workflow.",
    features: [
      "Blood donor connection concept",
      "User-focused application interface",
      "Frontend and backend integration",
      "API-based application communication",
    ],
    technologies: [
      "React.js",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "REST API",
    ],
    github: "",
    liveDemo: "",
    image: "/projects/blood4u.png",
    imageAlt: "Blood4U application preview",
    accent: "rose",
    icon: Layers,
  },
  {
    id: 2,
    title: "HomeHive",
    category: "Full Stack",
    subtitle: "Property Listing & Rental Platform",
    description:
      "A full-stack web application designed around property listings and rental discovery. It was developed to strengthen my understanding of frontend and backend integration using the MERN stack.",
    problem:
      "Finding and exploring property information online can involve multiple steps. HomeHive focuses on bringing property listing and rental-related information into a single web application.",
    solution:
      "I developed a web application using React on the frontend and Node.js, Express.js and MongoDB on the backend.",
    features: [
      "Property listing and discovery experience",
      "Frontend and backend integration",
      "REST API-based communication",
      "Database integration with MongoDB",
    ],
    technologies: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "JavaScript",
    ],
    github: "",
    liveDemo: "",
    image: "/projects/homehive.png",
    imageAlt: "HomeHive property listing application preview",
    accent: "cyan",
    icon: Globe,
  },
];

const filters = ["All Projects", "Full Stack", "Frontend", "Backend"];

const frontendTechnologies = [
  "React.js",
  "Tailwind CSS",
  "HTML5",
  "CSS3",
];

const backendTechnologies = [
  "Node.js",
  "Express.js",
  "MongoDB",
  "REST API",
  "MySQL",
];

// --------------------------------------------------
// ANIMATION SETTINGS
// --------------------------------------------------

const createFadeUp = (reduceMotion) => ({
  hidden: {
    opacity: reduceMotion ? 1 : 0,
    y: reduceMotion ? 0 : 25,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: reduceMotion ? 0 : 0.55,
      ease: "easeOut",
    },
  },
});

function Reveal({ children, delay = 0, className = "" }) {
  const reduceMotion = useReducedMotion();
  const fadeUp = createFadeUp(reduceMotion);

  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// --------------------------------------------------
// SECTION HEADING
// --------------------------------------------------

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="mb-10 max-w-2xl">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.25em] text-cyan-400 sm:text-sm">
        {eyebrow}
      </p>

      <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>

      {description && (
        <p className="mt-4 text-sm leading-7 text-slate-400 sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}

// --------------------------------------------------
// PROJECT IMAGE / PREVIEW
// --------------------------------------------------

function ProjectVisual({ project, large = false }) {
  const [imageFailed, setImageFailed] = useState(false);
  const Icon = project.icon;

  const background =
    project.accent === "rose"
      ? "from-rose-500/20 via-[#151321] to-[#101725]"
      : "from-cyan-500/20 via-[#111b2b] to-[#101725]";

  return (
    <div
      className={`group/visual relative flex items-center justify-center overflow-hidden bg-gradient-to-br ${background} ${
        large ? "min-h-[220px] sm:min-h-[320px]" : "h-52"
      }`}
    >
      {!imageFailed ? (
        <img
          src={project.image}
          alt={project.imageAlt}
          onError={() => setImageFailed(true)}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover/visual:scale-105"
        />
      ) : (
        <div className="relative flex w-full flex-col items-center justify-center p-8">
          <div
            className={`absolute h-48 w-48 rounded-full blur-3xl ${
              project.accent === "rose"
                ? "bg-rose-400/10"
                : "bg-cyan-400/10"
            }`}
          />

          <div className="relative rounded-2xl border border-white/10 bg-white/[0.05] p-6 shadow-2xl backdrop-blur">
            <Icon
              size={large ? 58 : 48}
              className={
                project.accent === "rose"
                  ? "text-rose-300"
                  : "text-cyan-300"
              }
            />
          </div>

          <p className="relative mt-4 font-display text-xl font-bold text-white">
            {project.title}
          </p>

          <p className="relative mt-1 text-xs text-slate-500">
            Project preview
          </p>
        </div>
      )}

      <div className="absolute left-4 top-4 rounded-full border border-white/10 bg-black/50 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md">
        {project.category}
      </div>
    </div>
  );
}

// --------------------------------------------------
// PROJECT CARD
// --------------------------------------------------

function ProjectCard({ project, onViewDetails, index }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.article
      layout
      initial={{
        opacity: reduceMotion ? 1 : 0,
        y: reduceMotion ? 0 : 25,
      }}
      animate={{ opacity: 1, y: 0 }}
      exit={{
        opacity: reduceMotion ? 1 : 0,
        y: reduceMotion ? 0 : 15,
      }}
      transition={{
        duration: reduceMotion ? 0 : 0.4,
        delay: reduceMotion ? 0 : index * 0.08,
      }}
      whileHover={reduceMotion ? undefined : { y: -5 }}
      className="group overflow-hidden rounded-2xl border border-white/10 bg-[#101725] transition-colors duration-300 hover:border-cyan-400/30 hover:shadow-xl hover:shadow-cyan-950/20"
    >
      <ProjectVisual project={project} />

      <div className="p-6 sm:p-7">
        <div className="mb-3 flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
              {project.category}
            </p>

            <h3 className="mt-2 font-display text-2xl font-bold text-white">
              {project.title}
            </h3>
          </div>

          <span className="rounded-xl border border-white/10 bg-white/[0.04] p-3 text-slate-300 transition group-hover:text-cyan-300">
            <Code2 size={21} />
          </span>
        </div>

        <p className="text-sm font-medium text-slate-300">
          {project.subtitle}
        </p>

        <p className="mt-4 min-h-[72px] text-sm leading-7 text-slate-400">
          {project.description}
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.map((technology) => (
            <span
              key={technology}
              className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-slate-300"
            >
              {technology}
            </span>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
          <button
            type="button"
            onClick={() => onViewDetails(project)}
            className="inline-flex items-center gap-2 rounded-lg bg-cyan-500/10 px-4 py-2.5 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-500/20"
          >
            View Details
            <ArrowUpRight size={16} />
          </button>

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2.5 text-sm font-semibold text-slate-300 transition hover:border-white/30 hover:text-white"
            >
              <FaGithub size={16} />
              GitHub
            </a>
          )}

          {project.liveDemo && (
            <a
              href={project.liveDemo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2.5 text-sm font-semibold text-slate-300 transition hover:border-cyan-400/30 hover:text-cyan-300"
            >
              <ExternalLink size={15} />
              Live Demo
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

// --------------------------------------------------
// PROJECT DETAILS MODAL
// --------------------------------------------------

function ProjectDetailsModal({ project, onClose }) {
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-3 backdrop-blur-sm sm:p-5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.2 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{
              opacity: reduceMotion ? 1 : 0,
              scale: reduceMotion ? 1 : 0.96,
              y: reduceMotion ? 0 : 20,
            }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{
              opacity: 0,
              scale: reduceMotion ? 1 : 0.97,
              y: reduceMotion ? 0 : 10,
            }}
            transition={{ duration: reduceMotion ? 0 : 0.25 }}
            className="max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-white/10 bg-[#101725] shadow-2xl"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/10 bg-[#101725]/95 px-5 py-4 backdrop-blur sm:px-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-cyan-400">
                  Project details
                </p>

                <h2
                  id="project-modal-title"
                  className="mt-1 font-display text-xl font-bold text-white"
                >
                  {project.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="rounded-lg border border-white/10 p-2 text-slate-400 transition hover:bg-white/10 hover:text-white"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-5 sm:p-8">
              <ProjectVisual project={project} large />

              <p className="mt-6 text-sm leading-7 text-slate-300">
                {project.description}
              </p>

              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
                  <h3 className="font-semibold text-white">Problem</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-400">
                    {project.problem}
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
                  <h3 className="font-semibold text-white">My approach</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-400">
                    {project.solution}
                  </p>
                </div>
              </div>

              <div className="mt-7">
                <h3 className="font-semibold text-white">Key highlights</h3>

                <ul className="mt-4 space-y-3">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-3 text-sm leading-6 text-slate-400"
                    >
                      <CheckCircle2
                        size={17}
                        className="mt-0.5 shrink-0 text-cyan-400"
                      />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7">
                <h3 className="font-semibold text-white">
                  Technology stack
                </h3>

                <div className="mt-4 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-lg border border-cyan-400/10 bg-cyan-400/5 px-3 py-2 text-xs text-cyan-200"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>

              {(project.github || project.liveDemo) && (
                <div className="mt-8 flex flex-wrap gap-3 border-t border-white/10 pt-6">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
                    >
                      <FaGithub size={17} />
                      Source Code
                      <ArrowUpRight size={15} />
                    </a>
                  )}

                  {project.liveDemo && (
                    <a
                      href={project.liveDemo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5"
                    >
                      Live Demo
                      <ExternalLink size={16} />
                    </a>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// --------------------------------------------------
// MAIN PROJECTS PAGE
// --------------------------------------------------

function ProjectsPage() {
  const [activeFilter, setActiveFilter] = useState("All Projects");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProject, setSelectedProject] = useState(null);

  const reduceMotion = useReducedMotion();

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesFilter =
        activeFilter === "All Projects" ||
        project.category === activeFilter ||
        (activeFilter === "Frontend" &&
          project.technologies.some((tech) =>
            frontendTechnologies.includes(tech)
          )) ||
        (activeFilter === "Backend" &&
          project.technologies.some((tech) =>
            backendTechnologies.includes(tech)
          ));

      const searchText = [
        project.title,
        project.subtitle,
        project.description,
        project.problem,
        project.solution,
        ...project.features,
        ...project.technologies,
      ]
        .join(" ")
        .toLowerCase();

      return (
        matchesFilter &&
        searchText.includes(searchTerm.trim().toLowerCase())
      );
    });
  }, [activeFilter, searchTerm]);

  const clearFilters = () => {
    setActiveFilter("All Projects");
    setSearchTerm("");
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#080b14] text-white">
      {/* BACKGROUND DECORATION */}
      <div className="pointer-events-none fixed inset-0 -z-0 overflow-hidden">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />
        <div className="absolute -right-40 top-[35rem] h-96 w-96 rounded-full bg-violet-500/10 blur-[120px]" />
      </div>

      <div className="relative z-10">

        {/* HERO SECTION */}
        <section className="mx-auto max-w-7xl px-6 pb-20 pt-28 sm:px-10 lg:px-12 lg:pb-28 lg:pt-36">
          <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">

            <motion.div
              initial={{ opacity: 0, y: reduceMotion ? 0 : 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.65 }}
            >
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2 text-sm text-cyan-300">
                <BriefcaseBusiness size={16} />
                My Work & Projects
              </div>

              <h1 className="font-display text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Things I've
                <span className="block bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400 bg-clip-text text-transparent">
                  Built.
                </span>
              </h1>

              <p className="mt-7 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                A collection of projects where I apply my development
                knowledge, explore technologies and turn ideas into
                practical web applications.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#project-list"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-3 font-semibold text-white shadow-lg shadow-cyan-500/20 transition hover:-translate-y-1"
                >
                  Explore Projects
                  <ArrowRight size={18} />
                </a>

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-6 py-3 font-semibold text-white transition hover:border-cyan-400/40 hover:bg-white/5"
                >
                  Contact Me
                  <ArrowUpRight size={18} />
                </Link>
              </div>
            </motion.div>

            {/* SIMPLE PROJECT OVERVIEW CARD */}
            <motion.div
              initial={{
                opacity: 0,
                x: reduceMotion ? 0 : 25,
              }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: reduceMotion ? 0 : 0.7,
                delay: reduceMotion ? 0 : 0.15,
              }}
              className="relative mx-auto w-full max-w-md"
            >
              <div className="absolute -inset-5 rounded-3xl bg-gradient-to-br from-cyan-500/15 to-violet-500/15 blur-2xl" />

              <div className="relative rounded-3xl border border-white/10 bg-[#101725] p-7 shadow-2xl shadow-black/30 sm:p-9">
                <div className="mb-7 flex items-center justify-between">
                  <div className="rounded-xl bg-cyan-400/10 p-3 text-cyan-300">
                    <FolderCode size={27} />
                  </div>

                  <span className="text-xs uppercase tracking-widest text-slate-500">
                    Development space
                  </span>
                </div>

                <h2 className="font-display text-2xl font-bold text-white">
                  Ideas into applications.
                </h2>

                <p className="mt-3 text-sm leading-7 text-slate-400">
                  Learning through hands-on development, exploring
                  technologies and solving practical problems.
                </p>

                <div className="mt-8 space-y-3">
                  {[
                    {
                      name: "HomeHive",
                      detail: "Property listing platform",
                      icon: Globe,
                    },
                    {
                      name: "Blood4U",
                      detail: "Blood donor connection",
                      icon: Layers,
                    },
                  ].map((item) => {
                    const Icon = item.icon;

                    return (
                      <div
                        key={item.name}
                        className="flex items-center gap-4 rounded-xl border border-white/10 bg-white/[0.03] p-4 transition hover:border-cyan-400/25 hover:bg-white/[0.05]"
                      >
                        <div className="rounded-lg bg-cyan-400/10 p-2.5 text-cyan-300">
                          <Icon size={20} />
                        </div>

                        <div>
                          <p className="font-semibold text-white">
                            {item.name}
                          </p>
                          <p className="mt-1 text-xs text-slate-500">
                            {item.detail}
                          </p>
                        </div>

                        <ArrowUpRight
                          size={17}
                          className="ml-auto text-slate-500"
                        />
                      </div>
                    );
                  })}
                </div>
              </div>

              <motion.div
                animate={
                  reduceMotion
                    ? undefined
                    : { y: [0, -6, 0] }
                }
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="absolute -bottom-5 -right-3 rounded-xl border border-violet-400/20 bg-[#101725] px-4 py-3 shadow-xl sm:-right-6"
              >
                <div className="flex items-center gap-2 text-sm font-medium text-violet-300">
                  <Sparkles size={16} />
                  Keep Building
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* PROJECT LIST SECTION */}
        <section
          id="project-list"
          className="scroll-mt-24 border-y border-white/5 bg-white/[0.02] px-6 py-20 sm:px-10 lg:px-12 lg:py-24"
        >
          <div className="mx-auto max-w-7xl">
            <Reveal>
              <SectionHeading
                eyebrow="Portfolio showcase"
                title="Featured projects"
                description="Explore my work, the technologies behind it and the problems each project aims to address."
              />
            </Reveal>

            {/* FILTERS AND SEARCH */}
            <Reveal delay={0.1}>
              <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                <div className="flex flex-wrap gap-2">
                  {filters.map((filter) => (
                    <button
                      key={filter}
                      type="button"
                      onClick={() => setActiveFilter(filter)}
                      aria-pressed={activeFilter === filter}
                      className={`rounded-xl border px-4 py-2.5 text-sm font-medium transition ${
                        activeFilter === filter
                          ? "border-cyan-400/40 bg-cyan-400/10 text-cyan-300"
                          : "border-white/10 bg-[#101725] text-slate-400 hover:border-white/20 hover:text-white"
                      }`}
                    >
                      {filter}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-[#101725] px-4 py-3 transition focus-within:border-cyan-400/40 lg:w-72">
                  <Search
                    size={18}
                    className="shrink-0 text-slate-500"
                  />

                  <input
                    type="text"
                    value={searchTerm}
                    onChange={(event) => setSearchTerm(event.target.value)}
                    placeholder="Search projects..."
                    aria-label="Search projects"
                    className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
                  />

                  {searchTerm && (
                    <button
                      type="button"
                      onClick={() => setSearchTerm("")}
                      aria-label="Clear search"
                      className="text-slate-500 transition hover:text-white"
                    >
                      <X size={16} />
                    </button>
                  )}
                </div>
              </div>
            </Reveal>

            {/* RESULTS COUNT */}
            <div className="mb-6 flex items-center justify-between">
              <p className="text-sm text-slate-400">
                Showing{" "}
                <span className="font-semibold text-white">
                  {filteredProjects.length}
                </span>{" "}
                {filteredProjects.length === 1 ? "project" : "projects"}
              </p>

              {(activeFilter !== "All Projects" || searchTerm) && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="text-sm font-medium text-cyan-300 transition hover:text-white"
                >
                  Clear filters
                </button>
              )}
            </div>

            {/* PROJECT CARDS */}
            <AnimatePresence mode="popLayout">
              {filteredProjects.length > 0 ? (
                <motion.div
                  layout
                  className="grid gap-7 lg:grid-cols-2"
                >
                  {filteredProjects.map((project, index) => (
                    <ProjectCard
                      key={project.id}
                      project={project}
                      index={index}
                      onViewDetails={setSelectedProject}
                    />
                  ))}
                </motion.div>
              ) : (
                <motion.div
                  key="empty-state"
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="rounded-2xl border border-white/10 bg-[#101725] px-5 py-16 text-center"
                >
                  <Search
                    size={30}
                    className="mx-auto mb-4 text-slate-500"
                  />

                  <h3 className="font-display text-lg font-semibold text-white">
                    No projects found
                  </h3>

                  <p className="mt-2 text-sm text-slate-400">
                    Try a different search term or category.
                  </p>

                  <button
                    type="button"
                    onClick={clearFilters}
                    className="mt-5 text-sm font-semibold text-cyan-300 hover:text-white"
                  >
                    Reset filters
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </section>

        {/* DEVELOPMENT APPROACH */}
        <section className="mx-auto max-w-7xl px-6 py-20 sm:px-10 lg:px-12 lg:py-24">
          <Reveal>
            <SectionHeading
              eyebrow="What matters to me"
              title="Beyond writing code"
              description="I focus on understanding the problem, building useful features and continuously improving my development approach."
            />
          </Reveal>

          <div className="grid gap-5 sm:grid-cols-3">
            {[
              {
                icon: Monitor,
                title: "User Experience",
                text: "Creating clear, responsive and accessible interfaces.",
              },
              {
                icon: Database,
                title: "Application Logic",
                text: "Understanding data flow, APIs and backend functionality.",
              },
              {
                icon: Layers,
                title: "Maintainable Code",
                text: "Organizing components and writing code that is easier to understand.",
              },
            ].map((item, index) => {
              const Icon = item.icon;

              return (
                <Reveal key={item.title} delay={index * 0.1}>
                  <motion.article
                    whileHover={reduceMotion ? undefined : { y: -5 }}
                    className="h-full rounded-2xl border border-white/10 bg-[#101725] p-7 transition-colors hover:border-cyan-400/30"
                  >
                    <div className="mb-5 inline-flex rounded-xl bg-cyan-400/10 p-3 text-cyan-300">
                      <Icon size={24} />
                    </div>

                    <h3 className="font-display text-lg font-semibold text-white">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-slate-400">
                      {item.text}
                    </p>
                  </motion.article>
                </Reveal>
              );
            })}
          </div>
        </section>

        {/* CTA SECTION */}
        <section className="px-6 pb-20 sm:px-10 lg:px-12 lg:pb-24">
          <Reveal>
            <div className="mx-auto max-w-7xl rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-[#122033] via-[#111827] to-[#17112c] p-8 text-center sm:p-14">
              <div className="mx-auto mb-6 inline-flex rounded-2xl bg-cyan-400/10 p-4 text-cyan-300">
                <Rocket size={30} />
              </div>

              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cyan-300 sm:text-sm">
                Have an idea?
              </p>

              <h2 className="mx-auto mt-4 max-w-3xl font-display text-3xl font-bold text-white sm:text-4xl">
                Let's build something great together.
              </h2>

              <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
                I'm open to entry-level development opportunities,
                collaborations and interesting projects.
              </p>

              <Link
                to="/contact"
                className="mt-8 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-7 py-3.5 font-semibold text-white transition hover:-translate-y-1 hover:shadow-lg hover:shadow-cyan-500/20"
              >
                Let's Connect
                <ArrowUpRight size={18} />
              </Link>
            </div>
          </Reveal>
        </section>
      </div>

      {/* PROJECT DETAILS MODAL */}
      <ProjectDetailsModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </main>
  );
}

export default ProjectsPage;
