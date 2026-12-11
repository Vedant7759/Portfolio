import React, { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react';
import useModalLock from '../hooks/useModalLock';

/** Full-screen case study for a single project. */
const ProjectModal = ({ project, onClose }) => {
  const [slide, setSlide] = useState(0);
  const open = Boolean(project);
  const images = project?.images || [];

  useModalLock(open, onClose);

  useEffect(() => setSlide(0), [project]);

  const step = useCallback(
    (direction) => {
      if (images.length < 2) return;
      setSlide((current) => (current + direction + images.length) % images.length);
    },
    [images.length]
  );

  useEffect(() => {
    if (!open) return undefined;
    const handleKey = (event) => {
      if (event.key === 'ArrowRight') step(1);
      if (event.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, step]);

  const Icon = project?.icon;

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          className="case-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) onClose();
          }}
        >
          <motion.article
            className="case-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-title"
            initial={{ opacity: 0, y: 30, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            data-lenis-prevent
          >
            <button type="button" className="case-close" onClick={onClose} aria-label="Close case study">
              <X size={20} />
            </button>

            {images.length > 0 ? (
              <div className="case-gallery">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={images[slide]}
                    src={images[slide]}
                    alt={`${project.title} screenshot ${slide + 1}`}
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.25 }}
                  />
                </AnimatePresence>

                {images.length > 1 && (
                  <>
                    <button type="button" className="case-nav prev" onClick={() => step(-1)} aria-label="Previous image">
                      <ChevronLeft size={20} />
                    </button>
                    <button type="button" className="case-nav next" onClick={() => step(1)} aria-label="Next image">
                      <ChevronRight size={20} />
                    </button>
                    <div className="case-dots">
                      {images.map((image, index) => (
                        <button
                          type="button"
                          key={image}
                          className={index === slide ? 'active' : ''}
                          onClick={() => setSlide(index)}
                          aria-label={`Show image ${index + 1}`}
                        />
                      ))}
                    </div>
                  </>
                )}
              </div>
            ) : (
              <div className="case-gallery case-gallery-empty">
                {Icon && <Icon size={56} />}
              </div>
            )}

            <div className="case-body">
              <div className="case-topline">
                <span className="project-index">{project.index}</span>
                <span className="project-category">{project.category}</span>
              </div>

              <h3 id="case-title">{project.title}</h3>
              <p className="case-summary">{project.summary}</p>

              {project.metrics && (
                <div className="case-metrics">
                  {project.metrics.map((metric) => (
                    <div key={metric.label}>
                      <strong>{metric.value}</strong>
                      <span>{metric.label}</span>
                    </div>
                  ))}
                </div>
              )}

              {(project.problem || project.approach) && (
                <div className="case-columns">
                  {project.problem && (
                    <div>
                      <p className="project-label">The problem</p>
                      <p>{project.problem}</p>
                    </div>
                  )}
                  {project.approach && (
                    <div>
                      <p className="project-label">My approach</p>
                      <p>{project.approach}</p>
                    </div>
                  )}
                </div>
              )}

              <p className="project-label">Highlights</p>
              <ul className="case-list">
                {project.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>

              {project.tech.length > 0 && (
                <div className="project-tech" aria-label="Technologies used">
                  {project.tech.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              )}

              {(project.github || project.live) && (
                <div className="case-links">
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noreferrer" className="project-link">
                      GitHub <ArrowUpRight size={15} />
                    </a>
                  )}
                  {project.live && (
                    <a href={project.live} target="_blank" rel="noreferrer" className="project-link secondary">
                      Live Demo <ArrowUpRight size={15} />
                    </a>
                  )}
                </div>
              )}
            </div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
};

export default ProjectModal;
