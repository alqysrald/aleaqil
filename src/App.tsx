import { useState, useEffect, useCallback } from "react";
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { HighlightsAndProjects } from "./components/HighlightsAndProjects";
import { ContentSections } from "./components/ContentSections";
import { Footer } from "./components/Footer";
import { AiAssistantWidget } from "./components/AiAssistantWidget";
import {
  ProjectDetailModal,
  AllProjectsModal,
  ServiceDetailModal,
  BlogArticleModal,
  SearchResultsModal,
} from "./components/SiteModals";
import { ProjectItem, ServiceItem, BlogPost } from "./data/siteData";

const SECTION_IDS = ["home", "projects", "services", "testimonials", "blog", "contact"];

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [allProjectsOpen, setAllProjectsOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [searchQuery, setSearchQuery] = useState<string | null>(null);

  const handleNavigate = useCallback((sectionId: string) => {
    setActiveSection(sectionId);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const scrollPos = window.scrollY + 140;
      for (let i = SECTION_IDS.length - 1; i >= 0; i--) {
        const id = SECTION_IDS[i];
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div dir="rtl" className="min-h-screen flex flex-col bg-[#f4f7fc] text-[#0b1e4f] font-cairo">
      <Header
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onSearch={(q) => setSearchQuery(q)}
        onSelectService={(srv) => setSelectedService(srv)}
      />

      <main className="flex-1 w-full">
        <HeroSection onSelectService={(srv) => setSelectedService(srv)} />

        <HighlightsAndProjects
          onContactClick={() => handleNavigate("contact")}
          onSelectProject={(proj) => setSelectedProject(proj)}
          onViewAllProjects={() => setAllProjectsOpen(true)}
        />

        <ContentSections
          onSelectService={(srv) => setSelectedService(srv)}
          onSelectPost={(post) => setSelectedPost(post)}
        />
      </main>

      <Footer />

      <AiAssistantWidget />

      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <AllProjectsModal
        open={allProjectsOpen}
        onClose={() => setAllProjectsOpen(false)}
        onSelectProject={(proj) => setSelectedProject(proj)}
      />

      <ServiceDetailModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
      />

      <BlogArticleModal
        post={selectedPost}
        onClose={() => setSelectedPost(null)}
      />

      <SearchResultsModal
        query={searchQuery}
        onClose={() => setSearchQuery(null)}
        onSelectProject={(proj) => setSelectedProject(proj)}
        onSelectService={(srv) => setSelectedService(srv)}
        onSelectPost={(post) => setSelectedPost(post)}
      />
    </div>
  );
}
