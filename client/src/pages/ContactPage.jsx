
import { useEffect, useState } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";

import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Send,
  Sparkles,
  Code2,
  BriefcaseBusiness,
} from "lucide-react";

import { FaGithub, FaLinkedin } from "react-icons/fa";

const EMAIL = "gp2581739@gmail.com";

const contactMethods = [
  {
    title: "Email",
    value: EMAIL,
    description: "For job opportunities and professional inquiries.",
    icon: Mail,
    href: `mailto:${EMAIL}`,
    label: "Send an email",
  },
  {
    title: "LinkedIn",
    value: "Let's connect professionally",
    description: "Connect with me and explore opportunities.",
    icon: FaLinkedin,
    href: "", // Add your actual LinkedIn URL here
    label: "Visit LinkedIn",
  },
  {
    title: "GitHub",
    value: "Explore my code",
    description: "Take a look at my projects and development work.",
    icon: FaGithub,
    href: "", // Add your actual GitHub URL here
    label: "Visit GitHub",
  },
];

const isValidExternalUrl = (url) =>
  typeof url === "string" &&
  /^https?:\/\//i.test(url) &&
  !url.includes("your-username") &&
  !url.includes("YOUR_");

// --------------------------------------------------
// ANIMATION VARIANTS
// --------------------------------------------------

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

const fadeLeft = {
  hidden: { opacity: 0, x: -25 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.65,
      ease: "easeOut",
    },
  },
};

const fadeRight = {
  hidden: { opacity: 0, x: 25 },
  visible: {
    opacity: 1,
    x: 0,
    transition: {
      duration: 0.65,
      ease: "easeOut",
    },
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

// --------------------------------------------------
// REVEAL COMPONENT
// --------------------------------------------------

function Reveal({ children, className = "", delay = 0 }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={fadeUp}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// --------------------------------------------------
// CONTACT CARD
// --------------------------------------------------

function ContactCard({ item, index }) {
  const Icon = item.icon;

  const isEmail = item.title === "Email";

  const content = (
    <>
      <motion.div
        whileHover={{ rotate: isEmail ? -5 : 5, scale: 1.06 }}
        transition={{ duration: 0.25 }}
        className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300 transition-colors duration-300 group-hover:bg-cyan-400 group-hover:text-slate-950"
      >
        <Icon size={22} />
      </motion.div>

      <div className="min-w-0 flex-1">
        <h3 className="font-semibold text-white">{item.title}</h3>

        <p className="mt-1 truncate text-sm text-slate-400">
          {item.value}
        </p>

        <p className="mt-1 text-xs leading-5 text-slate-500">
          {item.description}
        </p>
      </div>

      <ArrowUpRight
        size={19}
        className="shrink-0 text-slate-500 transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-cyan-300"
      />
    </>
  );

  return (
    <motion.div
      variants={fadeUp}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25 }}
    >
      <a
        href={item.href}
        target={isEmail ? undefined : "_blank"}
        rel={isEmail ? undefined : "noopener noreferrer"}
        aria-label={item.label}
        className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-[#101725]/80 p-5 transition-colors duration-300 hover:border-cyan-400/40 hover:bg-[#131e30]"
      >
        {content}
      </a>
    </motion.div>
  );
}

// --------------------------------------------------
// FORM FIELD
// --------------------------------------------------

function FormField({
  label,
  id,
  name,
  type = "text",
  value,
  onChange,
  placeholder,
  required = true,
  textarea = false,
  rows = 5,
}) {
  const Component = textarea ? motion.textarea : motion.input;

  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-medium text-slate-300"
      >
        {label} {required && <span className="text-cyan-400">*</span>}
      </label>

      <Component
        id={id}
        name={name}
        type={textarea ? undefined : type}
        required={required}
        rows={textarea ? rows : undefined}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        whileFocus={{ borderColor: "rgba(34,211,238,0.7)" }}
        className={`w-full rounded-xl border border-white/10 bg-[#080b14] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/10 ${
          textarea ? "resize-y" : ""
        }`}
      />
    </div>
  );
}

// --------------------------------------------------
// MAIN CONTACT PAGE
// --------------------------------------------------

export default function ContactPage() {
  const [copied, setCopied] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const reduceMotion = useReducedMotion();

  // Reset copied feedback after a short delay.
  useEffect(() => {
    if (!copied) return;

    const timeout = window.setTimeout(() => {
      setCopied(false);
    }, 2200);

    return () => window.clearTimeout(timeout);
  }, [copied]);

  // Form input handler.
  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Copy email address.
  const handleCopyEmail = async () => {
    try {
      if (!navigator.clipboard) {
        throw new Error("Clipboard unavailable");
      }

      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  // Open email application with prepared message.
  const handleSubmit = (event) => {
    event.preventDefault();

    const subject = encodeURIComponent(
      form.subject || `Portfolio inquiry from ${form.name}`
    );

    const body = encodeURIComponent(
      `Hello Ganesh,\n\n${form.message}\n\nRegards,\n${form.name}\nEmail: ${form.email}`
    );

    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#080b14] px-5 pb-24 pt-28 text-white sm:px-8 lg:px-12">

      {/* --------------------------------
          BACKGROUND EFFECTS
      -------------------------------- */}

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          animate={
            reduceMotion
              ? undefined
              : { y: [0, 25, 0], x: [0, 15, 0] }
          }
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-40 top-20 h-80 w-80 rounded-full bg-cyan-500/10 blur-[120px]"
        />

        <motion.div
          animate={
            reduceMotion
              ? undefined
              : { y: [0, -25, 0], x: [0, -15, 0] }
          }
          transition={{
            duration: 14,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-40 top-[35rem] h-96 w-96 rounded-full bg-violet-500/10 blur-[130px]"
        />
      </div>

      <div className="relative mx-auto max-w-7xl">

        {/* --------------------------------
            HERO SECTION
        -------------------------------- */}

        <section className="mb-16 text-center">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2 text-sm text-cyan-300">
              <Sparkles size={16} />
              <span>Let's work together</span>
            </div>
          </motion.div>

          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl"
          >
            Get in{" "}
            <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-violet-400 bg-clip-text text-transparent">
              Touch
            </span>
          </motion.h1>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg"
          >
            Have a project idea, job opportunity, or just want to connect?
            I'd love to hear from you. Let's discuss how we can work together.
          </motion.p>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="mx-auto mt-8 h-1 w-20 rounded-full bg-gradient-to-r from-cyan-400 to-violet-500"
          />
        </section>

        {/* --------------------------------
            CONTACT CONTENT
        -------------------------------- */}

        <section className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">

          {/* LEFT SIDE */}
          <motion.div
            initial={reduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={staggerContainer}
            className="space-y-6"
          >
            {/* Introduction */}
            <motion.div variants={fadeLeft}>
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-cyan-400 sm:text-sm">
                Contact information
              </p>

              <h2 className="font-display text-2xl font-bold sm:text-3xl">
                Let's start a conversation.
              </h2>

              <p className="mt-3 text-sm leading-7 text-slate-400 sm:text-base">
                I'm interested in entry-level software development
                opportunities, collaborations, and meaningful projects.
              </p>
            </motion.div>

            {/* Contact Cards */}
            <motion.div
              variants={staggerContainer}
              className="space-y-4"
            >
              {contactMethods
                .filter(
                  (item) =>
                    item.title === "Email" ||
                    isValidExternalUrl(item.href)
                )
                .map((item, index) => (
                  <ContactCard
                    key={item.title}
                    item={item}
                    index={index}
                  />
                ))}
            </motion.div>

            {/* Location and Availability */}
            <motion.div
              variants={fadeUp}
              className="rounded-2xl border border-white/10 bg-[#101725]/80 p-5 transition-colors duration-300 hover:border-white/20"
            >
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-violet-400/10 p-3 text-violet-300">
                  <MapPin size={21} />
                </div>

                <div>
                  <h3 className="font-semibold">Location</h3>
                  <p className="mt-1 text-sm text-slate-400">
                    Indore, Madhya Pradesh, India
                  </p>
                </div>
              </div>

              <div className="my-5 border-t border-white/10" />

              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-emerald-400/10 p-3 text-emerald-300">
                  <Clock size={21} />
                </div>

                <div>
                  <h3 className="font-semibold">Opportunities</h3>
                  <p className="mt-1 text-sm text-slate-400">
                    Open to entry-level software development roles
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Copy Email */}
            <motion.button
              type="button"
              variants={fadeUp}
              whileHover={reduceMotion ? undefined : { y: -3 }}
              whileTap={reduceMotion ? undefined : { scale: 0.98 }}
              onClick={handleCopyEmail}
              className="flex w-full items-center justify-center gap-2 rounded-xl border border-cyan-400/30 bg-cyan-400/5 px-5 py-4 font-medium text-cyan-300 transition hover:bg-cyan-400/10"
            >
              <AnimatePresence mode="wait" initial={false}>
                {copied ? (
                  <motion.span
                    key="copied"
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    className="flex items-center gap-2"
                  >
                    <Check size={18} />
                    Email copied!
                  </motion.span>
                ) : (
                  <motion.span
                    key="copy"
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    className="flex items-center gap-2"
                  >
                    <Copy size={18} />
                    Copy my email address
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </motion.div>

          {/* --------------------------------
              RIGHT SIDE - CONTACT FORM
          -------------------------------- */}

          <motion.div
            initial={reduceMotion ? false : "hidden"}
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={fadeRight}
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#101725]/90 p-6 shadow-2xl shadow-black/20 sm:p-8 lg:p-10"
          >
            {/* Card glow */}
            <div className="pointer-events-none absolute -right-20 -top-20 h-52 w-52 rounded-full bg-cyan-400/5 blur-[80px]" />

            <div className="relative">

              {/* Form Heading */}
              <div className="mb-8">
                <motion.div
                  whileHover={reduceMotion ? undefined : { rotate: 5, scale: 1.05 }}
                  className="mb-4 inline-flex rounded-xl bg-cyan-400/10 p-3 text-cyan-300"
                >
                  <MessageCircle size={23} />
                </motion.div>

                <h2 className="font-display text-2xl font-bold">
                  Send me a message
                </h2>

                <p className="mt-2 text-sm leading-6 text-slate-400">
                  Fill out the form below. Your email application will open
                  with your message ready to send.
                </p>
              </div>

              {/* Contact Form */}
              <form onSubmit={handleSubmit} className="space-y-5">

                {/* Name and Email */}
                <div className="grid gap-5 sm:grid-cols-2">
                  <FormField
                    label="Your name"
                    id="name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                  />

                  <FormField
                    label="Your email"
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                  />
                </div>

                {/* Subject */}
                <FormField
                  label="Subject"
                  id="subject"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="What would you like to discuss?"
                />

                {/* Message */}
                <FormField
                  label="Your message"
                  id="message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  textarea
                  rows={6}
                />

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  whileHover={
                    reduceMotion
                      ? undefined
                      : { y: -3, scale: 1.005 }
                  }
                  whileTap={
                    reduceMotion
                      ? undefined
                      : { scale: 0.98 }
                  }
                  className="group flex w-full items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 px-6 py-4 font-semibold text-slate-950 transition duration-300 hover:shadow-lg hover:shadow-cyan-500/20"
                >
                  Send Message

                  <Send
                    size={18}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </motion.button>

                <p className="text-center text-xs leading-5 text-slate-500">
                  Your message will be prepared in your default email application.
                </p>
              </form>
            </div>
          </motion.div>
        </section>

        {/* --------------------------------
            BOTTOM CTA
        -------------------------------- */}

        <Reveal>
          <motion.section
            whileHover={reduceMotion ? undefined : { y: -3 }}
            className="relative mt-16 overflow-hidden rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-cyan-500/10 via-[#101725] to-violet-500/10 p-8 text-center sm:p-12"
          >
            <div className="pointer-events-none absolute -right-20 -top-20 h-52 w-52 rounded-full bg-violet-500/10 blur-[90px]" />

            <div className="relative">
              <motion.div
                animate={
                  reduceMotion
                    ? undefined
                    : { y: [0, -5, 0] }
                }
                transition={{
                  duration: 3.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-400/20 bg-cyan-400/10 text-cyan-300"
              >
                <Code2 size={27} />
              </motion.div>

              <h2 className="font-display text-2xl font-bold sm:text-3xl">
                Have an opportunity in mind?
              </h2>

              <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
                I'm always interested in learning, building useful
                applications, and growing as a software developer.
              </p>

              <motion.a
                href={`mailto:${EMAIL}`}
                whileHover={reduceMotion ? undefined : { y: -3 }}
                whileTap={reduceMotion ? undefined : { scale: 0.97 }}
                className="mt-7 inline-flex items-center gap-2 rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-6 py-3 font-semibold text-cyan-300 transition hover:bg-cyan-400 hover:text-slate-950"
              >
                Let's connect
                <ArrowRight size={18} />
              </motion.a>
            </div>
          </motion.section>
        </Reveal>
      </div>
    </main>
  );
}
