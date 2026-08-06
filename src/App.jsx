import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import AboutPage from "./pages/AboutPage";
import ProjectsPage from "./pages/ProjectsPage";
import SkillsPage from "./pages/SkillsPage";
import ExperiencePage from "./pages/ExperiencePage";
import ContactPage from "./pages/ContactPage";
import "./App.css";

export default function App() {
  return (
    <ThemeProvider>
      <Router>
        <div className="flex min-h-screen" style={{ backgroundColor: "var(--bg-page)" }}>
          {/* Left-side Navbar (desktop sidebar / mobile top bar + drawer) */}
          <Navbar />

          {/* Main content: shifted right on desktop (md:ml-64), full width
              with top padding for the mobile top bar below md */}
          <div className="flex flex-col flex-grow min-h-screen md:ml-64 pt-16 md:pt-0">
            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/projects" element={<ProjectsPage />} />
                <Route path="/skills" element={<SkillsPage />} />
                <Route path="/experience" element={<ExperiencePage />} />
                <Route path="/contact" element={<ContactPage />} />
              </Routes>
            </main>

            <Footer />
          </div>
        </div>
      </Router>
    </ThemeProvider>
  );
}
