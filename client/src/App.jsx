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
    <div className="flex min-h-[60vh] items-center justify-center bg-[#070d19]">
      <div className="flex flex-col items-center gap-4">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-500/20 border-t-blue-500" />

        <p className="text-sm text-slate-400">Loading...</p>
      </div>
    </div>
  );
}

function AppLayout() {
  const location = useLocation();

  const isAdminRoute = location.pathname.startsWith("/admin");
  const isLoginRoute = location.pathname === "/secure-admin-login";

  const isPrivateLayout = isAdminRoute || isLoginRoute;

  return (
    <>
      <ScrollToTop />

      <div className="min-h-screen flex flex-col bg-[#070d19] text-slate-100">
        {!isPrivateLayout && <Navbar />}

        <main className="flex-grow">
          <Suspense fallback={<PageLoader />}>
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
          </Suspense>
        </main>

        {!isPrivateLayout && <Footer />}
      </div>
    </>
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
