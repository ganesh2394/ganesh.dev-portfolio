
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  Code2,
  Menu,
  X,
  ArrowUpRight,
} from "lucide-react";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/", end: true },
    { name: "About", path: "/about" },
    { name: "Skills", path: "/skills" },
    { name: "Projects", path: "/projects" },
    { name: "Contact", path: "/contact" },
  ];

  const closeMenu = () => setMenuOpen(false);

  const navLinkClass = ({ isActive }) =>
    `relative text-sm font-medium transition-all duration-300 ${
      isActive
        ? "text-blue-400"
        : "text-slate-400 hover:text-white"
    }`;

  const mobileLinkClass = ({ isActive }) =>
    `block rounded-lg px-4 py-3 text-sm font-medium transition-all duration-300 ${
      isActive
        ? "bg-blue-500/10 text-blue-400 border border-blue-400/20"
        : "text-slate-300 hover:text-blue-400 hover:bg-slate-800/60"
    }`;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/[0.06] bg-[#080e1b]/85 backdrop-blur-xl">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">

        <div className="flex h-[76px] items-center justify-between">

          {/* Logo */}
          <Link
            to="/"
            onClick={closeMenu}
            className="group flex items-center gap-3"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-500/10 text-blue-400 transition-all group-hover:bg-blue-500/20">
              <Code2 size={21} />
            </span>

            <span className="text-xl font-bold tracking-tight text-white">
              GP<span className="text-blue-400">.dev</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                end={link.end}
                className={navLinkClass}
              >
                {({ isActive }) => (
                  <span className="relative py-2">
                    {link.name}

                    {/* Active underline */}
                    <span
                      className={`absolute -bottom-1 left-0 h-[2px] rounded-full bg-blue-400 transition-all duration-300 ${
                        isActive ? "w-full" : "w-0"
                      }`}
                    />
                  </span>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Hire Me Button */}
          <Link
            to="/contact"
            className="hidden items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition-all hover:-translate-y-0.5 hover:bg-blue-500 md:inline-flex"
          >
            Hire Me
            <ArrowUpRight size={16} />
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="rounded-lg border border-slate-700 bg-slate-800/60 p-2.5 text-slate-300 transition-all hover:text-white md:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {menuOpen && (
          <nav className="border-t border-slate-800 pb-6 pt-3 md:hidden">
            <div className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  end={link.end}
                  onClick={closeMenu}
                  className={mobileLinkClass}
                >
                  {link.name}
                </NavLink>
              ))}

              <Link
                to="/contact"
                onClick={closeMenu}
                className="mx-1 mt-3 flex items-center justify-center gap-2 rounded-lg bg-blue-600 py-3 text-sm font-semibold text-white transition-all hover:bg-blue-500"
              >
                Hire Me
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </nav>
        )}

      </div>
    </header>
  );
};

export default Navbar;
