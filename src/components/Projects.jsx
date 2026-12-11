import React, { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Maximize2 } from "lucide-react";

import MagneticButton from "./MagneticButton";
import Tilt from "./Tilt";
import ProjectModal from "./ProjectModal";
import {
  allProjects,
  featuredProjects,
  otherProjects,
  projectFilters,
} from "../data/projects";

const ProjectLinks = ({ github, live }) => {
  if (!github && !live) return null;

  return (
    <div className="project-links" onClick={(event) => event.stopPropagation()}>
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

const cardMotion = {
  layout: true,
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, scale: 0.97 },
  whileHover: { y: -6 },
  transition: { duration: 0.3, ease: "easeOut" },
};

const countFor = (filter) =>
  filter === "All"
    ? allProjects.length
    : allProjects.filter((project) => project.area === filter).length;

const Projects = () => {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selected, setSelected] = useState(null);

  const closeModal = useCallback(() => setSelected(null), []);

  // Allow the command palette / terminal to open a case study.
  useEffect(() => {
    const handle = (event) => {
      const project = allProjects.find((item) => item.id === event.detail);
      if (project) setSelected(project);
    };
    window.addEventListener("open-project", handle);
    return () => window.removeEventListener("open-project", handle);
  }, []);

  const inFilter = (project) =>
    activeFilter === "All" || project.area === activeFilter;

  const visibleFeatured = featuredProjects.filter(inFilter);
  const visibleOther = otherProjects.filter(inFilter);

  const handleCardKey = (event, project) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setSelected(project);
    }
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
          Click any project to open its full case study — screenshots, problem,
          approach and highlights.
        </p>
      </div>

      <div className="filter-row" aria-label="Filter projects by area">
        {projectFilters.map((filter) => (
          <button
            type="button"
            key={filter}
            className={`filter-pill ${activeFilter === filter ? "active" : ""}`}
            onClick={() => setActiveFilter(filter)}
            aria-pressed={activeFilter === filter}
          >
            {activeFilter === filter && (
              <motion.span
                layoutId="filter-active"
                className="filter-pill-bg"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
            <span className="filter-pill-label">
              {filter}
              <span className="filter-count">{countFor(filter)}</span>
            </span>
          </button>
        ))}
      </div>

      {visibleFeatured.length > 0 && (
        <>
          <div className="project-group-heading">
            <span className="eyebrow">FEATURED WORK</span>
            <span>Resume highlights</span>
          </div>

          <motion.div layout className="projects-stack featured-projects-stack">
            <AnimatePresence mode="popLayout">
              {visibleFeatured.map((project) => (
                <motion.article
                  key={project.id}
                  {...cardMotion}
                  className="project-card featured-project resume-featured-project is-clickable"
                  onClick={() => setSelected(project)}
                  onKeyDown={(event) => handleCardKey(event, project)}
                  tabIndex={0}
                  role="button"
                  aria-label={`Open case study: ${project.title}`}
                >
                  <Tilt max={6} scale={1.01} className="project-preview-tilt">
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
                      <span className="project-preview-cta">
                        <Maximize2 size={14} /> Case study
                      </span>
                    </div>
                  </Tilt>

                  <div className="project-content">
                    <div className="project-topline">
                      <span className="project-index">{project.index}</span>
                      <span className="project-category">{project.category}</span>
                    </div>

                    <h3>{project.title}</h3>

                    <p className="project-summary">{project.summary}</p>

                    <div className="project-tech" aria-label="Technologies used">
                      {project.tech.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>

                    <div className="project-card-actions">
                      <span className="read-more-button">
                        View case study <ArrowUpRight size={16} />
                      </span>

                      <ProjectLinks github={project.github} live={project.live} />
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        </>
      )}

      {visibleOther.length > 0 && (
        <>
          <div className="project-group-heading other-projects-heading">
            <span className="eyebrow">MORE BUILDS</span>
            <span>Additional projects</span>
          </div>

          <motion.div layout className="other-projects-grid">
            <AnimatePresence mode="popLayout">
              {visibleOther.map((project) => {
                const Icon = project.icon;

                return (
                  <motion.article
                    key={project.id}
                    {...cardMotion}
                    className="other-project-card is-clickable"
                    onClick={() => setSelected(project)}
                    onKeyDown={(event) => handleCardKey(event, project)}
                    tabIndex={0}
                    role="button"
                    aria-label={`Open details: ${project.title}`}
                  >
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

                    <div className="other-project-actions">
                      <span className="read-more-button">
                        Details <ArrowUpRight size={15} />
                      </span>
                      <ProjectLinks github={project.github} live={project.live} />
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        </>
      )}

      {visibleFeatured.length === 0 && visibleOther.length === 0 && (
        <p className="empty-project-filter">No projects in this category yet.</p>
      )}

      <ProjectModal project={selected} onClose={closeModal} />
    </section>
  );
};

export default Projects;
