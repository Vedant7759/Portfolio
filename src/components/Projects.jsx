import React, { useState } from "react";

import {
  ArrowUpRight,
  BrainCircuit,
  ChevronDown,
  ChevronUp,
  Landmark,
  LockKeyhole,
  Microscope,
  ShieldAlert,
  ShoppingCart,
} from "lucide-react";

import MagneticButton from "./MagneticButton";

const featuredProjects = [
  {
    index: "01",

    title: "Multiple Myeloma Cell Detection System",

    category: "AI & Computer Vision",

    icon: Microscope,

    visualClass: "myeloma-visual",

    summary:
      "A computer-vision system designed to detect Multiple Myeloma / plasma cells in microscopic bone-marrow images.",

    details: [
  'Developed a computer-vision approach to identify Multiple Myeloma / plasma cells in microscopic bone-marrow images using YOLO-based object detection.',
  'Worked with a dataset of 512 microscopic images and explored CNN-based image analysis for cell detection.',
  'Evaluated model performance using Precision, Recall, mAP@50, mAP@50:95, and F1-score to assess detection quality.',
  'The project explores AI-assisted microscopic image analysis as a research prototype, not a replacement for clinical diagnosis.',
],

    tech: ["Python", "YOLO", "CNN", "Computer Vision"],

    github: "",

    live: "",
  },

  {
    index: "02",

    title: "Smart Accident Alert System",

    category: "IoT & Embedded",

    icon: ShieldAlert,

    visualClass: "accident-visual",

    summary:
      "An IoT-based accident-alert prototype that uses GPS and GSM modules to share location and send SMS notifications to emergency contacts.",

    details: [
  'Built an IoT-based accident-alert prototype using Arduino / ESP32, GPS, and GSM modules to support incident reporting and location sharing.',
  'Integrated the Blynk app to monitor the connected system remotely through a mobile interface.',
  'Used an LCD to display system status and provide local feedback during operation.',
  'Designed the alert workflow to communicate incident information and location to emergency contacts through SMS.',
],

    tech: ["Arduino", "ESP32", "GPS", "GSM", "Embedded C"],

    github: "",

    live: "",
  },

  {
    index: "03",

    title: "Heritage Heaven",

    category: "Web Development",

    icon: Landmark,

    visualClass: "heritage-visual",

    summary:
      "A responsive web platform showcasing India’s heritage sites through categorized destinations, galleries, and informative content.",

    details: [
  'Developed a responsive web platform that brings Indian heritage destinations together in an organized and accessible digital experience.',
  'Created categorized destination sections, image galleries, and informative content to help visitors explore historical places.',
  'Built the interface using HTML5, CSS3, JavaScript, and Bootstrap, with Firebase included in the project stack.',
  'Focused on responsive layouts, intuitive navigation, and a visually engaging experience across desktop and mobile screens.',
],

    tech: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "Firebase"],

    github: "",

    live: "https://heritage-heaven.web.app/#home",
  },
];

const otherProjects = [
  {
    index: "04",

    title: "ReasonX",

    category: "Generative AI",

    icon: BrainCircuit,

    summary:
      "A local-first LLM reasoning and evaluation platform for experimenting with prompting strategies and comparing model outputs.",

    tech: ["Python", "Ollama", "LLMs", "Evaluation"],

    details:
      "The project explores zero-shot, few-shot, structured prompting, and self-verification workflows for local model evaluation.",

    github: "",

    live: "",
  },

  {
    index: "05",

    title: "Smart Trolley System",

    category: "IoT",

    icon: ShoppingCart,

    summary:
      "An RFID-enabled smart trolley concept combining embedded hardware with a connected shopping and checkout dashboard.",

    tech: ["ESP32", "RFID", "OLED", "React", "Node.js"],

    details:
      "The prototype connects item scanning and cart status with a web dashboard to demonstrate a more streamlined shopping flow.",

    github: "",

    live: "",
  },

  {
    index: "06",

    title: "SecureShare",

    category: "Security",

    icon: LockKeyhole,

    summary: "A supporting project focused on secure file sharing.",

    tech: [],

    details:
      "The project is listed on my resume. Detailed features and the final technology stack will be added once the project information is confirmed.",

    github: "",

    live: "",
  },
];

const filters = [
  "All",
  "AI & Computer Vision",
  "IoT & Embedded",
  "Web Development",
  "Generative AI",
  "Security",
];

const ProjectLinks = ({ github, live }) => {
  if (!github && !live) return null;

  return (
    <div className="project-links">
      {github && (
        <MagneticButton
          href={github}
          target="_blank"
          rel="noreferrer"
          className="project-link"
        >
          GitHub <ArrowUpRight size={15} />
        </MagneticButton>
      )}

      {live && (
        <MagneticButton
          href={live}
          target="_blank"
          rel="noreferrer"
          className="project-link secondary"
        >
          Live Demo <ArrowUpRight size={15} />
        </MagneticButton>
      )}
    </div>
  );
};

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const [expandedProjects, setExpandedProjects] = useState({});

  const visibleFeatured = featuredProjects.filter(
    (project) => activeFilter === "All" || project.category === activeFilter,
  );

  const visibleOther = otherProjects.filter(
    (project) => activeFilter === "All" || project.category === activeFilter,
  );

  const toggleProject = (title) => {
    setExpandedProjects((current) => ({
      ...current,
      [title]: !current[title],
    }));
  };

  return (
    <section id="projects" className="section-shell">
      <div className="section-heading">
        <div className="section-title-backdrop">PROJECTS</div>

        <p className="eyebrow">04 / PROJECTS</p>

        <h2>
          Selected projects, from computer vision and connected systems to
          useful web experiences.
        </h2>

        <p className="section-description">
          Three featured projects are shown first. Additional builds sit in a
          compact grid below.
        </p>
      </div>

      <div className="filter-row" aria-label="Filter projects by area">
        {filters.map((filter) => (
          <button
            type="button"
            key={filter}
            className={`filter-pill ${activeFilter === filter ? "active" : ""}`}
            onClick={() => setActiveFilter(filter)}
            aria-pressed={activeFilter === filter}
          >
            {filter}
          </button>
        ))}
      </div>

      {visibleFeatured.length > 0 && (
        <>
          <div className="project-group-heading">
            <span className="eyebrow">FEATURED WORK</span>

            <span>Resume highlights</span>
          </div>

          <div className="projects-stack featured-projects-stack">
            {visibleFeatured.map((project) => {
              const expanded = Boolean(expandedProjects[project.title]);

              return (
                <article
                  key={project.title}
                  className="project-card featured-project resume-featured-project"
                >
                  <div
                    className={`project-preview project-preview-featured project-css-image ${project.visualClass}`}
                    role="img"
                    aria-label={`${project.title} project image`}
                  >
                    <div className="project-preview-inner project-preview-image-overlay">
                      <span className="project-preview-index">
                        {project.index} / 03
                      </span>
                      <span className="project-preview-label">
                        {project.category}
                      </span>
                    </div>
                  </div>

                  <div className="project-content">
                    <div className="project-topline">
                      <span className="project-index">{project.index}</span>

                      <span className="project-category">
                        {project.category}
                      </span>
                    </div>

                    <h3>{project.title}</h3>

                    <p className="project-summary">{project.summary}</p>

                    <div
                      className="project-tech"
                      aria-label="Technologies used"
                    >
                      {project.tech.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>

                    {expanded && (
                      <div className="project-expanded-details">
                        <p className="project-label">Project details</p>

                        <ul>
                          {project.details.map((detail) => (
                            <li key={detail}>{detail}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="project-card-actions">
                      <button
                        type="button"
                        className="read-more-button"
                        onClick={() => toggleProject(project.title)}
                        aria-expanded={expanded}
                      >
                        {expanded ? "Read less" : "Read more"}

                        {expanded ? (
                          <ChevronUp size={16} />
                        ) : (
                          <ChevronDown size={16} />
                        )}
                      </button>

                      <ProjectLinks
                        github={project.github}
                        live={project.live}
                      />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </>
      )}

      {visibleOther.length > 0 && (
        <>
          <div className="project-group-heading other-projects-heading">
            <span className="eyebrow">MORE BUILDS</span>

            <span>Additional projects</span>
          </div>

          <div className="other-projects-grid">
            {visibleOther.map((project) => {
              const Icon = project.icon;

              const expanded = Boolean(expandedProjects[project.title]);

              return (
                <article key={project.title} className="other-project-card">
                  <div className="other-project-topline">
                    <span className="other-project-icon">
                      <Icon size={22} />
                    </span>

                    <span className="project-index">{project.index}</span>
                  </div>

                  <p className="project-category">{project.category}</p>

                  <h3>{project.title}</h3>

                  <p className="other-project-summary">{project.summary}</p>

                  {project.tech.length > 0 && (
                    <div className="project-tech compact-project-tech">
                      {project.tech.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>
                  )}

                  {expanded && (
                    <p className="other-project-details">{project.details}</p>
                  )}

                  <div className="other-project-actions">
                    <button
                      type="button"
                      className="read-more-button"
                      onClick={() => toggleProject(project.title)}
                      aria-expanded={expanded}
                    >
                      {expanded ? "Read less" : "Details"}

                      {expanded ? (
                        <ChevronUp size={15} />
                      ) : (
                        <ChevronDown size={15} />
                      )}
                    </button>

                    <ProjectLinks github={project.github} live={project.live} />
                  </div>
                </article>
              );
            })}
          </div>
        </>
      )}

      {visibleFeatured.length === 0 && visibleOther.length === 0 && (
        <p className="empty-project-filter">
          No projects in this category yet.
        </p>
      )}
    </section>
  );
};

export default Projects;
