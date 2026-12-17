
import { Link } from "react-router-dom";
import {
  Code2,
  ArrowUpRight,
  Heart,
  Mail,
} from "lucide-react";

import {
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

import { personalInfo } from "../../data/portfolioData";

const Footer = () => {
  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Skills", path: "/skills" },
    { name: "Projects", path: "/projects" },
    { name: "Contact", path: "/contact" },
  ];

  const email = personalInfo.email
    ? personalInfo.email.startsWith("mailto:")
      ? personalInfo.email
      : `mailto:${personalInfo.email}`
    : null;

  const displayEmail = personalInfo.email?.replace("mailto:", "");

  return (
    <footer className="relative border-t border-white/[0.06] bg-[#080e1b]">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">

        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-12 py-14 md:grid-cols-3">

          {/* Brand Information */}
          <div className="md:col-span-1">
            <Link
              to="/"
              className="group mb-5 inline-flex items-center gap-3"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-400 transition-all group-hover:bg-blue-500/20">
                <Code2 size={21} />
              </span>

              <span className="text-xl font-bold text-white">
                GP<span className="text-blue-400">.dev</span>
              </span>
            </Link>

            <p className="max-w-sm text-sm leading-7 text-slate-400">
              Building modern, scalable and user-friendly web
              applications with clean code and innovative solutions.
            </p>

            {/* Social Links */}
            <div className="mt-6 flex items-center gap-3">

              {personalInfo.github && (
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-400 transition-all hover:border-blue-500 hover:text-white"
                >
                  <FaGithub size={18} />
                </a>
              )}

              {personalInfo.linkedin && (
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-400 transition-all hover:border-blue-500 hover:text-blue-400"
                >
                  <FaLinkedin size={18} />
                </a>
              )}

              {email && (
                <a
                  href={email}
                  aria-label="Email"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-400 transition-all hover:border-emerald-500 hover:text-emerald-400"
                >
                  <Mail size={18} />
                </a>
              )}

            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-6 text-sm font-bold text-white">
              Quick Links
            </h3>

            <ul className="flex flex-col gap-4">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    className="group inline-flex items-center gap-2 text-sm text-slate-400 transition-colors hover:text-blue-400"
                  >
                    {link.name}

                    <ArrowUpRight
                      size={13}
                      className="opacity-0 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-6 text-sm font-bold text-white">
              Let's Connect
            </h3>

            <p className="mb-5 text-sm leading-7 text-slate-400">
              Have a project in mind or an opportunity to discuss?
              I'd love to hear from you.
            </p>

            {email && (
              <a
                href={email}
                className="inline-flex items-center gap-2 break-all text-sm font-medium text-blue-400 transition-colors hover:text-blue-300"
              >
                <Mail size={16} className="shrink-0" />
                {displayEmail}
              </a>
            )}

            <div className="mt-6">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 rounded-lg border border-blue-500/30 bg-blue-500/10 px-4 py-2.5 text-sm font-semibold text-blue-400 transition-all hover:bg-blue-500 hover:text-white"
              >
                Contact Me
                <ArrowUpRight
                  size={16}
                  className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-slate-800/80 py-6 sm:flex-row">

          <p className="text-center text-xs text-slate-500">
            © {new Date().getFullYear()} {personalInfo.name}.
            All rights reserved.
          </p>

          <p className="flex items-center gap-1.5 text-xs text-slate-500">
            Crafted with
            <Heart
              size={13}
              className="fill-red-400 text-red-400"
            />
            using React & Tailwind CSS
          </p>

        </div>

      </div>
    </footer>
  );
};

export default Footer;
