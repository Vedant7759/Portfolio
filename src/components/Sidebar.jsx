import React, { useEffect, useState } from 'react';
import {
  Home,
  User,
  Code2,
  BriefcaseBusiness,
  Folder,
  Award,
  Mail,
} from 'lucide-react';

const navItems = [
  { href: '#home', icon: Home, label: 'Home', sectionId: 'home' },
  { href: '#about', icon: User, label: 'About', sectionId: 'about' },
  { href: '#skills', icon: Code2, label: 'Skills', sectionId: 'skills' },
  {
    href: '#experience',
    icon: BriefcaseBusiness,
    label: 'Experience',
    sectionId: 'experience',
  },
  { href: '#projects', icon: Folder, label: 'Projects', sectionId: 'projects' },
  {
    href: '#certificates',
    icon: Award,
    label: 'Certificates',
    sectionId: 'certificates',
  },
  { href: '#contact', icon: Mail, label: 'Contact', sectionId: 'contact' },
];

const Sidebar = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const sections = [
      'home',
      'about',
      'skills',
      'experience',
      'projects',
      'certificates',
      'contact',
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.35 }
    );

    sections.forEach((id) => {
      const element = document.getElementById(id);

      if (element) {
        observer.observe(element);
      }
    });

    const handleScroll = () => {
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;

      const progress =
        maxScroll > 0 ? window.scrollY / maxScroll : 0;

      setScrollProgress(progress);
    };

    handleScroll();

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleNavClick = (event, sectionId) => {
    event.preventDefault();

    if (sectionId === 'home') {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });

      return;
    }

    const target = document.getElementById(sectionId);

    if (!target) return;

    if (
      window.lenis &&
      typeof window.lenis.scrollTo === 'function'
    ) {
      window.lenis.scrollTo(target, {
        offset: -80,
      });
    } else {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <aside className="sidebar fixed left-0 top-0 h-screen w-20 border-r border-zinc-800">
      <div className="brand-mark">VV</div>

      <div className="sidebar-progress" aria-hidden="true">
        <div className="sidebar-progress-track">
          <div
            className="sidebar-progress-thumb"
            style={{
              height: `${scrollProgress * 100}%`,
            }}
          />
        </div>
      </div>

      <nav className="nav-links">
        {navItems.map(({ href, icon: Icon, label, sectionId }) => {
          const isActive = activeSection === sectionId;

          return (
            <a
              key={label}
              href={href}
              aria-label={label}
              title={label}
              className={isActive ? 'active-nav' : ''}
              onClick={(event) =>
                handleNavClick(event, sectionId)
              }
            >
              <span className="nav-icon">
                <Icon size={18} />
              </span>

              <span className="nav-tooltip">{label}</span>
            </a>
          );
        })}
      </nav>
    </aside>
  );
};

export default Sidebar;