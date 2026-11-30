import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import AboutPage from "./pages/AboutPage";
import ProjectsPage from "./pages/ProjectsPage";
import SkillsPage from "./pages/SkillsPage";
import ExperiencePage from "./pages/ExperiencePage";
import ContactPage from "./pages/ContactPage";
import { CursorClouds, useScrollDepth } from "./components/Effects";
import "./App.css";

// One continuous page: header links scroll to these sections in order.
const sections = [
  { id: "home", Component: Home },
  { id: "about", Component: AboutPage },
  { id: "projects", Component: ProjectsPage },
  { id: "skills", Component: SkillsPage },
  { id: "experience", Component: ExperiencePage },
  { id: "contact", Component: ContactPage },
];

export default function App() {
  useScrollDepth(); // 3D swing-in/out of each section while scrolling
  return (
      <div className="page-bg flex flex-col min-h-screen">
        <CursorClouds />
        <Navbar />

        <main className="flex-grow w-full pt-16">
          {sections.map(({ id, Component }, i) => (
            <section
              key={id}
              id={id}
              className={`scroll-mt-16 ${i % 2 ? "section-white" : "section-cream"}`}
            >
              <div data-depth>
                <Component />
              </div>
            </section>
          ))}
        </main>

        <Footer />
      </div>
  );
}
