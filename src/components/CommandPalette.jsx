import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  BriefcaseBusiness,
  Code2,
  Copy,
  CornerDownLeft,
  Download,
  ExternalLink,
  Folder,
  Home,
  Mail,
  Palette,
  Search,
  SquareTerminal,
  User,
} from 'lucide-react';
import GithubIcon from './GithubIcon';
import { showToast } from './Toast';
import useModalLock from '../hooks/useModalLock';
import { allProjects, openProject } from '../data/projects';
import {
  ACCENTS,
  CONTACT_EMAIL,
  GITHUB_URL,
  LINKEDIN_URL,
  applyAccent,
  copyText,
  downloadResume,
  scrollToSection,
} from '../utils/site';

const openUrl = (url) => window.open(url, '_blank', 'noopener,noreferrer');

const buildCommands = () => [
  // Navigation
  { id: 'go-home', group: 'Navigate', label: 'Home', icon: Home, run: () => scrollToSection('home') },
  { id: 'go-about', group: 'Navigate', label: 'About me', icon: User, run: () => scrollToSection('about') },
  { id: 'go-skills', group: 'Navigate', label: 'Skills', icon: Code2, run: () => scrollToSection('skills') },
  { id: 'go-exp', group: 'Navigate', label: 'Experience', icon: BriefcaseBusiness, run: () => scrollToSection('experience') },
  { id: 'go-projects', group: 'Navigate', label: 'Projects', icon: Folder, run: () => scrollToSection('projects') },
  { id: 'go-github', group: 'Navigate', label: 'GitHub activity', icon: GithubIcon, run: () => scrollToSection('github') },
  { id: 'go-certs', group: 'Navigate', label: 'Certificates', icon: Award, run: () => scrollToSection('certificates') },
  { id: 'go-contact', group: 'Navigate', label: 'Contact', icon: Mail, run: () => scrollToSection('contact') },

  // Actions
  {
    id: 'resume',
    group: 'Actions',
    label: 'Download resume',
    hint: 'PDF',
    icon: Download,
    run: () => {
      downloadResume();
      showToast('Resume download started');
    },
  },
  {
    id: 'copy-email',
    group: 'Actions',
    label: 'Copy email address',
    hint: CONTACT_EMAIL,
    icon: Copy,
    run: async () => {
      const ok = await copyText(CONTACT_EMAIL);
      showToast(ok ? 'Email copied to clipboard' : 'Could not copy email');
    },
  },
  {
    id: 'terminal',
    group: 'Actions',
    label: 'Open developer terminal',
    hint: '>_',
    icon: SquareTerminal,
    run: () => window.dispatchEvent(new CustomEvent('open-terminal')),
  },
  { id: 'gh', group: 'Actions', label: 'Open GitHub profile', icon: GithubIcon, run: () => openUrl(GITHUB_URL) },
  { id: 'li', group: 'Actions', label: 'Open LinkedIn profile', icon: ExternalLink, run: () => openUrl(LINKEDIN_URL) },

  // Projects
  ...allProjects.map((project) => ({
    id: `project-${project.id}`,
    group: 'Projects',
    label: project.title,
    hint: project.category,
    icon: project.icon,
    keywords: project.tech.join(' '),
    run: () => {
      scrollToSection('projects');
      window.setTimeout(() => openProject(project.id), 350);
    },
  })),

  // Themes
  ...ACCENTS.map((accent) => ({
    id: `accent-${accent.id}`,
    group: 'Theme',
    label: `Accent: ${accent.label}`,
    icon: Palette,
    swatch: accent.swatch,
    keywords: 'theme color colour',
    run: () => {
      applyAccent(accent.id);
      showToast(`${accent.label} theme applied`);
    },
  })),
];

const matches = (command, query) => {
  if (!query) return true;
  const haystack = `${command.group} ${command.label} ${command.hint || ''} ${command.keywords || ''}`.toLowerCase();
  return query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean)
    .every((word) => haystack.includes(word));
};

const CommandPalette = () => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);
  const listRef = useRef(null);

  const commands = useMemo(buildCommands, []);
  const results = useMemo(
    () => commands.filter((command) => matches(command, query)),
    [commands, query]
  );

  const close = useCallback(() => setOpen(false), []);
  useModalLock(open, close);

  // Global shortcuts: Ctrl/Cmd + K, and custom open event.
  useEffect(() => {
    const handleKey = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setOpen((current) => !current);
      }
    };
    const handleOpen = () => setOpen(true);

    window.addEventListener('keydown', handleKey);
    window.addEventListener('open-command-palette', handleOpen);
    return () => {
      window.removeEventListener('keydown', handleKey);
      window.removeEventListener('open-command-palette', handleOpen);
    };
  }, []);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => setActiveIndex(0), [query]);

  // Keep the highlighted row visible.
  useEffect(() => {
    const row = listRef.current?.querySelector(`[data-index="${activeIndex}"]`);
    row?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex]);

  const runCommand = (command) => {
    setOpen(false);
    window.setTimeout(() => command.run(), 60);
  };

  const handleInputKey = (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      setActiveIndex((index) => (results.length ? (index + 1) % results.length : 0));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((index) =>
        results.length ? (index - 1 + results.length) % results.length : 0
      );
    } else if (event.key === 'Enter' && results[activeIndex]) {
      event.preventDefault();
      runCommand(results[activeIndex]);
    }
  };

  let lastGroup = null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="palette-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) close();
          }}
        >
          <motion.div
            className="palette"
            role="dialog"
            aria-modal="true"
            aria-label="Command palette"
            initial={{ opacity: 0, y: -14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
          >
            <div className="palette-search">
              <Search size={18} />
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                onKeyDown={handleInputKey}
                placeholder="Search sections, projects, actions…"
                aria-label="Search commands"
                role="combobox"
                aria-expanded="true"
                aria-controls="palette-list"
                aria-activedescendant={results[activeIndex] ? `cmd-${results[activeIndex].id}` : undefined}
              />
              <kbd>Esc</kbd>
            </div>

            <ul className="palette-list" id="palette-list" role="listbox" ref={listRef} data-lenis-prevent>
              {results.length === 0 && (
                <li className="palette-empty">No results for “{query}”</li>
              )}

              {results.map((command, index) => {
                const Icon = command.icon;
                const showGroup = command.group !== lastGroup;
                lastGroup = command.group;

                return (
                  <React.Fragment key={command.id}>
                    {showGroup && <li className="palette-group" role="presentation">{command.group}</li>}
                    <li
                      id={`cmd-${command.id}`}
                      role="option"
                      aria-selected={index === activeIndex}
                      data-index={index}
                      className={`palette-item ${index === activeIndex ? 'active' : ''}`}
                      onMouseMove={() => setActiveIndex(index)}
                      onClick={() => runCommand(command)}
                    >
                      <span className="palette-item-icon">
                        {command.swatch ? (
                          <span className="palette-swatch" style={{ background: command.swatch }} />
                        ) : (
                          <Icon size={16} />
                        )}
                      </span>
                      <span className="palette-item-label">{command.label}</span>
                      {command.hint && <span className="palette-item-hint">{command.hint}</span>}
                      {index === activeIndex && <CornerDownLeft size={14} className="palette-enter" />}
                    </li>
                  </React.Fragment>
                );
              })}
            </ul>

            <div className="palette-footer">
              <span><kbd>↑</kbd><kbd>↓</kbd> navigate</span>
              <span><kbd>Enter</kbd> select</span>
              <span><kbd>Ctrl</kbd><kbd>K</kbd> toggle</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CommandPalette;
