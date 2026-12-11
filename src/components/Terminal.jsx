import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Command, SquareTerminal, X } from 'lucide-react';
import { showToast } from './Toast';
import useModalLock from '../hooks/useModalLock';
import { allProjects, openProject } from '../data/projects';
import {
  ACCENTS,
  CONTACT_EMAIL,
  GITHUB_URL,
  LINKEDIN_URL,
  SECTIONS,
  applyAccent,
  copyText,
  downloadResume,
  scrollToSection,
} from '../utils/site';

const PROMPT = 'visitor@vedant:~$';

const SKILLS = {
  languages: 'Python · JavaScript · TypeScript · SQL · C++ · C · Embedded C',
  frontend: 'React.js · HTML5 · CSS3 · Tailwind CSS · Bootstrap',
  backend: 'Node.js · Express.js · REST APIs',
  databases: 'Firebase · MySQL · MongoDB (learning)',
  'ai/ml': 'Computer Vision · Machine Learning · Generative AI · Agentic AI',
  iot: 'Arduino · ESP32 · RFID · GPS · GSM',
  tools: 'Git · GitHub · Overleaf',
};

const HELP = [
  ['help', 'show this list'],
  ['whoami', 'who is Vedant?'],
  ['skills', 'tech stack overview'],
  ['projects', 'list all projects'],
  ['open <n>', 'open a project case study, e.g. open 2'],
  ['experience', 'work experience'],
  ['education', 'academic background'],
  ['contact', 'ways to reach me'],
  ['email', 'copy my email address'],
  ['resume', 'download my resume'],
  ['github / linkedin', 'open my profiles'],
  ['goto <section>', `scroll to: ${SECTIONS.join(', ')}`],
  ['theme <name>', `accent: ${ACCENTS.map((a) => a.id).join(', ')}`],
  ['clear', 'clear the screen'],
  ['exit', 'close the terminal'],
];

const COMMAND_NAMES = [
  'help', 'whoami', 'skills', 'projects', 'open', 'experience', 'education',
  'contact', 'email', 'resume', 'github', 'linkedin', 'goto', 'theme',
  'clear', 'exit', 'date', 'echo', 'ls', 'neofetch', 'sudo',
];

const welcome = () => [
  { type: 'out', text: 'Vedant OS v2.0 — interactive portfolio shell' },
  { type: 'out', text: "Type 'help' to see available commands. Tab autocompletes." },
];

const openUrl = (url) => window.open(url, '_blank', 'noopener,noreferrer');

const Terminal = () => {
  const [open, setOpen] = useState(false);
  const [lines, setLines] = useState(welcome);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef = useRef(null);
  const bodyRef = useRef(null);

  const close = useCallback(() => setOpen(false), []);
  useModalLock(open, close);

  useEffect(() => {
    const handleOpen = () => setOpen(true);
    const handleKey = (event) => {
      // Ctrl + ` toggles the terminal like in VS Code.
      if (event.ctrlKey && event.key === '`') {
        event.preventDefault();
        setOpen((current) => !current);
      }
    };
    window.addEventListener('open-terminal', handleOpen);
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('open-terminal', handleOpen);
      window.removeEventListener('keydown', handleKey);
    };
  }, []);

  useEffect(() => {
    if (open) window.setTimeout(() => inputRef.current?.focus(), 30);
  }, [open]);

  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
  }, [lines, open]);

  const execute = (raw) => {
    const trimmed = raw.trim();
    const [cmd = '', ...args] = trimmed.split(/\s+/);
    const name = cmd.toLowerCase();
    const arg = args.join(' ').toLowerCase();
    const out = [];
    const print = (text, type = 'out') => out.push({ type, text });

    switch (name) {
      case '':
        break;
      case 'help':
        HELP.forEach(([c, d]) => print(`${c.padEnd(20, ' ')}${d}`));
        break;
      case 'whoami':
        print('Vedant Vasundekar');
        print('Computer Science Engineer · Full Stack Developer · IoT Builder · Cloud Enthusiast');
        print('B.Tech CSE @ Pimpri Chinchwad University — CGPA 8.8/10');
        print('Currently: open to internships & full-time opportunities.', 'accent');
        break;
      case 'skills':
        Object.entries(SKILLS).forEach(([group, list]) => print(`${group.padEnd(11, ' ')}${list}`));
        break;
      case 'projects':
      case 'ls':
        allProjects.forEach((project, index) =>
          print(`[${index + 1}] ${project.title.padEnd(42, ' ')}${project.category}`)
        );
        print("Run 'open <number>' to view a case study.", 'muted');
        break;
      case 'open': {
        const number = Number.parseInt(arg, 10);
        const project = Number.isNaN(number)
          ? allProjects.find((p) => p.id === arg || p.title.toLowerCase().includes(arg))
          : allProjects[number - 1];
        if (!arg || !project) {
          print("Usage: open <number>. Run 'projects' to see the list.", 'error');
        } else {
          print(`Opening ${project.title}…`, 'accent');
          window.setTimeout(() => {
            setOpen(false);
            scrollToSection('projects');
            window.setTimeout(() => openProject(project.id), 400);
          }, 350);
        }
        break;
      }
      case 'experience':
        print('Mar–Apr 2026  Intern — Bosch Global Software Technologies (via AGR), Pune');
        print('              Documentation, data management & inventory workflows.', 'muted');
        break;
      case 'education':
        print('B.Tech, Computer Science & Engineering — Pimpri Chinchwad University (CGPA 8.8/10)');
        print('MIT Arts, Commerce and Science College', 'muted');
        break;
      case 'contact':
        print(`email     ${CONTACT_EMAIL}`);
        print(`github    ${GITHUB_URL}`);
        print(`linkedin  https://${LINKEDIN_URL.replace(/^https?:\/\//, '')}`);
        print("Tip: run 'email' to copy my address.", 'muted');
        break;
      case 'email':
        copyText(CONTACT_EMAIL).then((ok) => showToast(ok ? 'Email copied to clipboard' : 'Could not copy email'));
        print(`Copied ${CONTACT_EMAIL} to clipboard ✓`, 'accent');
        break;
      case 'resume':
        downloadResume();
        print('Downloading Resume_VasundekarVedant.pdf…', 'accent');
        break;
      case 'github':
        openUrl(GITHUB_URL);
        print(`Opening ${GITHUB_URL}`, 'accent');
        break;
      case 'linkedin':
        openUrl(LINKEDIN_URL);
        print('Opening LinkedIn…', 'accent');
        break;
      case 'goto':
        if (SECTIONS.includes(arg)) {
          print(`Scrolling to ${arg}…`, 'accent');
          window.setTimeout(() => {
            setOpen(false);
            window.setTimeout(() => scrollToSection(arg), 80);
          }, 300);
        } else {
          print(`Usage: goto <${SECTIONS.join('|')}>`, 'error');
        }
        break;
      case 'theme':
        if (ACCENTS.some((a) => a.id === arg)) {
          applyAccent(arg);
          print(`Accent set to ${arg} ✓`, 'accent');
        } else {
          print(`Usage: theme <${ACCENTS.map((a) => a.id).join('|')}>`, 'error');
        }
        break;
      case 'date':
        print(new Date().toString());
        break;
      case 'echo':
        print(args.join(' '));
        break;
      case 'neofetch':
        print('   ██╗   ██╗██╗   ██╗   visitor@vedant');
        print('   ██║   ██║██║   ██║   ──────────────');
        print('   ╚██╗ ██╔╝╚██╗ ██╔╝   OS: Portfolio v2.0');
        print('    ╚████╔╝  ╚████╔╝    Stack: React + Vite + Framer Motion');
        print('     ╚═══╝    ╚═══╝     Focus: Full Stack · AI · IoT');
        break;
      case 'sudo':
        print('Nice try 😄 — but you already have full access to my portfolio.', 'accent');
        break;
      case 'clear':
        setLines([]);
        return;
      case 'exit':
        setOpen(false);
        break;
      default:
        print(`command not found: ${cmd}. Type 'help' for a list of commands.`, 'error');
    }

    setLines((current) => [...current, { type: 'cmd', text: trimmed }, ...out]);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    execute(input);
    if (input.trim()) setHistory((current) => [...current, input.trim()]);
    setHistoryIndex(-1);
    setInput('');
  };

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (!history.length) return;
      const next = historyIndex === -1 ? history.length - 1 : Math.max(0, historyIndex - 1);
      setHistoryIndex(next);
      setInput(history[next]);
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (historyIndex === -1) return;
      const next = historyIndex + 1;
      if (next >= history.length) {
        setHistoryIndex(-1);
        setInput('');
      } else {
        setHistoryIndex(next);
        setInput(history[next]);
      }
    } else if (event.key === 'Tab') {
      event.preventDefault();
      const [first, ...rest] = input.split(' ');
      if (rest.length === 0) {
        const match = COMMAND_NAMES.filter((name) => name.startsWith(first.toLowerCase()));
        if (match.length === 1) setInput(`${match[0]} `);
        else if (match.length > 1) {
          setLines((current) => [...current, { type: 'cmd', text: input }, { type: 'muted', text: match.join('  ') }]);
        }
      } else {
        const pool = first === 'goto' ? SECTIONS : first === 'theme' ? ACCENTS.map((a) => a.id) : [];
        const partial = rest.join(' ').toLowerCase();
        const match = pool.filter((item) => item.startsWith(partial));
        if (match.length === 1) setInput(`${first} ${match[0]}`);
      }
    } else if (event.key === 'l' && event.ctrlKey) {
      event.preventDefault();
      setLines([]);
    }
  };

  return (
    <>
      <div className="fab-stack">
        <button
          type="button"
          className="fab"
          onClick={() => window.dispatchEvent(new CustomEvent('open-command-palette'))}
          aria-label="Open command palette"
          title="Command palette (Ctrl + K)"
        >
          <Command size={18} />
        </button>
        <button
          type="button"
          className="fab fab-terminal"
          onClick={() => setOpen(true)}
          aria-label="Open developer terminal"
          title="Developer terminal (Ctrl + `)"
        >
          <SquareTerminal size={18} />
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className="terminal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) close();
            }}
          >
            <motion.div
              className="terminal"
              role="dialog"
              aria-modal="true"
              aria-label="Developer terminal"
              initial={{ opacity: 0, y: 40, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.98 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              onClick={() => inputRef.current?.focus()}
            >
              <div className="terminal-bar">
                <span className="terminal-dots">
                  <i onClick={close} />
                  <i />
                  <i />
                </span>
                <span className="terminal-title">vedant@portfolio — zsh</span>
                <button type="button" className="terminal-close" onClick={close} aria-label="Close terminal">
                  <X size={16} />
                </button>
              </div>

              <div className="terminal-body" ref={bodyRef} data-lenis-prevent>
                {lines.map((line, index) => (
                  <div key={index} className={`terminal-line ${line.type}`}>
                    {line.type === 'cmd' && <span className="terminal-prompt">{PROMPT}</span>}
                    {line.text}
                  </div>
                ))}

                <form className="terminal-input-row" onSubmit={handleSubmit}>
                  <span className="terminal-prompt">{PROMPT}</span>
                  <input
                    ref={inputRef}
                    value={input}
                    onChange={(event) => setInput(event.target.value)}
                    onKeyDown={handleKeyDown}
                    spellCheck={false}
                    autoComplete="off"
                    autoCapitalize="off"
                    aria-label="Terminal input"
                  />
                </form>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Terminal;
