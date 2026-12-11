export const SECTIONS = [
  'home',
  'about',
  'skills',
  'experience',
  'projects',
  'github',
  'certificates',
  'contact',
];

export const CONTACT_EMAIL = 'vedantvasundekar68@gmail.com';
export const GITHUB_USER = 'Vedant7759';
export const GITHUB_URL = `https://github.com/${GITHUB_USER}`;
export const LINKEDIN_URL = 'https://linkedin.com/in/vedant3139';
export const RESUME_URL = '/Resume_VasundekarVedant.pdf';

/** Smoothly scrolls to a section, using Lenis when it is available. */
export const scrollToSection = (sectionId) => {
  if (sectionId === 'home') {
    if (window.lenis?.scrollTo) window.lenis.scrollTo(0);
    else window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }

  const target = document.getElementById(sectionId);
  if (!target) return;

  if (window.lenis?.scrollTo) {
    window.lenis.scrollTo(target, { offset: -80 });
  } else {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
};

/** Triggers a download of the resume PDF. */
export const downloadResume = () => {
  const link = document.createElement('a');
  link.href = RESUME_URL;
  link.download = 'Resume_VasundekarVedant.pdf';
  document.body.appendChild(link);
  link.click();
  link.remove();
};

/** Copies text to the clipboard with a fallback for older browsers. */
export const copyText = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const area = document.createElement('textarea');
    area.value = text;
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    return ok;
  }
};

export const ACCENTS = [
  { id: 'violet', label: 'Violet', swatch: '#8b5cf6' },
  { id: 'cyan', label: 'Cyan', swatch: '#06b6d4' },
  { id: 'emerald', label: 'Emerald', swatch: '#10b981' },
  { id: 'rose', label: 'Rose', swatch: '#f43f5e' },
  { id: 'amber', label: 'Amber', swatch: '#f59e0b' },
];

export const applyAccent = (id) => {
  const valid = ACCENTS.some((accent) => accent.id === id) ? id : 'violet';
  document.documentElement.dataset.accent = valid;
  try {
    localStorage.setItem('vv-accent', valid);
  } catch {
    /* storage unavailable */
  }
  return valid;
};

export const getSavedAccent = () => {
  try {
    return localStorage.getItem('vv-accent') || 'violet';
  } catch {
    return 'violet';
  }
};
