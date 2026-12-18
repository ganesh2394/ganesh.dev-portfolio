import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useLocation,
} from "react-router-dom";

import { Toaster } from "sonner";
import { AdminAuthProvider } from "./context/AdminAuthContext";
import { lazy, Suspense } from "react";

import "./App.css";

import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import ScrollToTop from "./components/ScrollToTop";

import ProtectedRoute from "./components/admin/ProtectedRoute";

const HomePage = lazy(() => import("./pages/HomePage"));
const AboutPage = lazy(() => import("./pages/AboutPage"));
const SkillsPage = lazy(() => import("./pages/SkillsPage"));
const ProjectsPage = lazy(() => import("./pages/ProjectsPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));

const AdminLoginPage = lazy(() => import("./pages/admin/AdminLoginPage"));

const ResumeManagerPage = lazy(() => import("./pages/admin/ResumeManagerPage"));

// Page loading fallback

function PageLoader() {
  return (
    <div className="relative flex min-h-[70vh] flex-col items-center justify-center overflow-hidden bg-[#070d19] px-5">
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/[0.06] blur-[100px]" />

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center text-center">
        {/* Logo */}
        <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-2xl border border-white/[0.08] bg-white/[0.03] shadow-[0_0_40px_rgba(34,211,238,0.08)]">
          <img
            src="/gp-logo.svg"
            alt="GP Logo"
            width="64"
            height="64"
            loading="eager"
            decoding="sync"
            fetchPriority="high"
            className="h-14 w-14 object-contain"
          />
        </div>

        {/* Name */}
        <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
          Ganesh Prasad
        </h2>

        {/* Profession */}
        <p className="mt-3 text-sm font-medium tracking-wide text-slate-400">
          Full-Stack Developer
          <span className="mx-2 text-cyan-400">•</span>
          MERN Stack
        </p>

        {/* Short Description */}
        <p className="mt-5 max-w-xs text-sm leading-6 text-slate-500">
          Building modern, responsive and user-friendly web experiences.
        </p>

        {/* Animated Loader */}
        <div className="mt-10 h-[3px] w-48 overflow-hidden rounded-full bg-slate-800 sm:w-56">
          <div className="h-full w-1/2 animate-[loader_1.5s_ease-in-out_infinite] rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 shadow-[0_0_12px_rgba(34,211,238,0.5)]" />
        </div>

        {/* Loading Status */}
        <div className="mt-2 flex items-center gap-2">
          <p className="text-[10px] font-semibold tracking-[0.22em] text-slate-500">
            PREPARING YOUR EXPERIENCE
          </p>
        </div>
      </div>

      {/* Bottom Text */}
      <div className="absolute bottom-7 text-center">
        <p className="text-[10px] tracking-wider text-slate-600">
          DESIGNED & DEVELOPED WITH PASSION
        </p>
      </div>

      <style>
        {`
          @keyframes loader {
            0% {
              transform: translateX(-100%);
            }
            100% {
              transform: translateX(200%);
            }
          }
        `}
      </style>
    </div>
  );
}

function AppLayout() {
  const location = useLocation();

  const isAdminRoute = location.pathname.startsWith("/admin");
  const isLoginRoute = location.pathname === "/secure-admin-login";

  const isPrivateLayout = isAdminRoute || isLoginRoute;

  return (
    <Suspense fallback={<PageLoader />}>
      <>
        <ScrollToTop />

        <div className="min-h-screen flex flex-col bg-[#070d19] text-slate-100">
          {!isPrivateLayout && <Navbar />}

          <main className="flex-grow">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/skills" element={<SkillsPage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/contact" element={<ContactPage />} />

              {/* Private Admin Login */}
              <Route path="/secure-admin-login" element={<AdminLoginPage />} />

              {/* Protected Admin Routes */}
              <Route element={<ProtectedRoute />}>
                <Route path="/admin/resumes" element={<ResumeManagerPage />} />
              </Route>

              {/* 404 Page */}
              <Route
                path="*"
                element={
                  <div className="min-h-[60vh] flex flex-col items-center justify-center px-5 text-center">
                    <h1 className="mb-4 text-7xl font-bold text-blue-400">
                      404
                    </h1>

                    <h2 className="mb-3 text-2xl font-bold text-white">
                      Page Not Found
                    </h2>

                    <p className="mb-7 max-w-md text-slate-400">
                      Sorry, the page you are looking for doesn't exist. Let's
                      get you back to the homepage.
                    </p>

                    <Link
                      to="/"
                      className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-blue-500"
                    >
                      Back to Home
                    </Link>
                  </div>
                }
              />
            </Routes>
          </main>

          {!isPrivateLayout && <Footer />}
        </div>
      </>
    </Suspense>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AdminAuthProvider>
        <AppLayout />
        <Toaster
          position="top-right"
          richColors
          theme="light"
          closeButton
          duration={3000}
          visibleToasts={3}
          expand={false}
          gap={10}
          toastOptions={{
            className: "my-toast",
            style: {
              borderRadius: "12px",
              padding: "14px 16px",
              fontSize: "14px",
              fontWeight: "500",
            },
          }}
        />
      </AdminAuthProvider>
    </BrowserRouter>
  );
}

export default App;
