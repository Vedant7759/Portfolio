import React, { useCallback, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowUpRight,
  Award,
  Download,
  ExternalLink,
  Eye,
  FileText,
  X,
} from 'lucide-react';
import MagneticButton from './MagneticButton';
import useModalLock from '../hooks/useModalLock';

// PDF files should be placed in public/certificates/ using these exact names.
// Keep credentialUrl for official online verification and viewUrl for the local PDF.
const certificates = [
  {
    title: 'Data Analytics Job Simulation',
    issuer: 'Deloitte Australia',
    kind: 'Job Simulation',
    logoSlug: 'deloitte',
    logoText: 'Deloitte',
    logoColor: '#86bc25',
    description:
      'Practical exposure to data analytics tasks in a job-simulation format.',
    credentialUrl: '',
    viewUrl: '',
    credentialId: '',
  },
  {
    title: 'Technology Job Simulation',
    issuer: 'Deloitte',
    kind: 'Job Simulation',
    logoSlug: 'deloitte',
    logoText: 'Deloitte',
    logoColor: '#86bc25',
    description:
      'Technology-focused job simulation covering practical tasks and structured problem-solving.',
    credentialUrl: '',
    viewUrl: '/certificates/Technology-Job-Simulation.pdf',
    credentialId: '68cd4e259df0075610195d7b',
  },
  {
    title: 'Quantitative Research Job Simulation',
    issuer: 'J.P. Morgan',
    kind: 'Job Simulation',
    logoSlug: 'jpmorganchase',
    logoText: 'J.P. MORGAN',
    logoColor: '#ffffff',
    description:
      'A quantitative-research job simulation from J.P. Morgan.',
    credentialUrl: '',
    viewUrl: '/certificates/JPMorgan-Quantitative-Research.pdf',
    credentialId: '8AQ5iFQuwA42KCJa5',
  },
  {
    title: 'Agile with Atlassian Jira',
    issuer: 'Atlassian',
    kind: 'Agile & Project Management',
    logoSlug: 'atlassian',
    logoText: 'ATLASSIAN',
    logoColor: '#2684ff',
    description:
      'Agile concepts and Jira workflows for organizing work and managing projects.',
    credentialUrl:
      'https://coursera.org/share/7893f0b4401bedae42a36a7fd0b46fd4',
    viewUrl: '/certificates/Agile-with-Atlassian-Jira.pdf',
    credentialId: 'DNSNTGR8B1Y4',
  },
  {
    title: 'ROCm Associate',
    issuer: 'AMD',
    kind: 'AI & GPU Computing',
    logoSlug: 'amd',
    logoText: 'AMD',
    logoColor: '#ed1c24',
    description:
      'AMD ROCm ecosystem and GPU-computing learning credential.',
    credentialUrl:
      'https://www.credly.com/badges/5604183d-8d8d-4789-ad8b-387ba219139a/public_url',
    viewUrl: '/certificates/AMD-ROCm-Associate.pdf',
    credentialId: '5604183d-8d8d-4789-ad8b-387ba219139a',
  },
  {
    title: 'Podman',
    issuer: 'Red Hat',
    kind: 'Containers & Developer Tools',
    logoSlug: 'redhat',
    logoText: 'RED HAT',
    logoColor: '#ee0000',
    description:
      'Podman and container-related learning credential.',
    credentialUrl: '',
    viewUrl: '',
    credentialId: '',
  },
  {
    title: 'Claude Code 101',
    issuer: 'Anthropic · Claude Academy',
    kind: 'AI & Agentic Tooling',
    logoSlug: 'claude',
    logoText: 'CLAUDE',
    logoColor: '#d97757',
    description:
      'Agentic coding workflows, codebase navigation, and AI-assisted software engineering with Claude Code.',
    credentialUrl:
      'https://academy.claude.com/verify/9920caa1d0b1d1f9d9b1aedbd3edbe29',
    viewUrl: '/certificates/Claude-Code-101.pdf',
    credentialId: '9920caa1d0b1d1f9d9b1aedbd3edbe29',
  },
  {
    title: 'Introduction to Model Context Protocol',
    issuer: 'Anthropic · Claude Academy',
    kind: 'AI & Agentic Tooling',
    logoSlug: 'claude',
    logoText: 'CLAUDE',
    logoColor: '#d97757',
    description:
      'Foundations of Model Context Protocol (MCP) for connecting AI applications to external tools, data sources, and prompts.',
    credentialUrl:
      'https://academy.claude.com/verify/b4e86c1df5a200d3f52c899dfcc798f0',
    viewUrl: '/certificates/Introduction-to-Model-Context-Protocol.pdf',
    credentialId: 'b4e86c1df5a200d3f52c899dfcc798f0',
  },
];

const isValidWebUrl = (url) => /^https?:\/\/\S+$/i.test(url || '');

const Certificates = () => {
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const [activeKind, setActiveKind] = useState('All');
  const [pdfLoaded, setPdfLoaded] = useState(false);

  const kinds = useMemo(
    () => ['All', ...new Set(certificates.map((item) => item.kind))],
    []
  );

  const visibleCertificates = certificates.filter(
    (item) => activeKind === 'All' || item.kind === activeKind
  );

  const closeModal = useCallback(() => setSelectedCertificate(null), []);
  useModalLock(Boolean(selectedCertificate), closeModal);

  const openCertificate = (item) => {
    setPdfLoaded(false);
    setSelectedCertificate(item);
  };

  return (
    <section id="certificates" className="section-shell">
      <div className="section-heading">
        <div className="section-title-backdrop">CERTIFICATIONS</div>
        <p className="eyebrow">05 / CERTIFICATIONS</p>
        <h2>
          Credentials that support my growth across analytics, engineering,
          AI, and developer tools.
        </h2>
        <p className="section-description">
          Explore my featured credentials and open official verification links
          wherever an individual credential URL is available.
        </p>
      </div>

      <div className="filter-row" aria-label="Filter certificates by type">
        {kinds.map((kind) => (
          <button
            type="button"
            key={kind}
            className={`filter-pill ${activeKind === kind ? 'active' : ''}`}
            onClick={() => setActiveKind(kind)}
            aria-pressed={activeKind === kind}
          >
            {kind}
          </button>
        ))}
      </div>

      <div className="certificates-grid featured-certificates-grid">
        {visibleCertificates.map((item) => {
          const hasVerification = isValidWebUrl(item.credentialUrl);
          const index = certificates.indexOf(item);

          return (
            <article
              key={`${item.issuer}-${item.title}`}
              className="certificate-card featured-certificate-card"
            >
              <div className="certificate-card-topline">
                <span className="certificate-number">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="certificate-kind">
                  <Award size={14} /> {item.kind}
                </span>
              </div>

              <div className="certificate-brand-row">
                <div
                  className="certificate-logo-box"
                  style={{ '--certificate-brand-color': item.logoColor }}
                >
                  <img
                    className="certificate-logo-img"
                    src={`https://cdn.simpleicons.org/${item.logoSlug}/${item.logoColor.replace('#', '')}`}
                    alt={`${item.issuer} logo`}
                    loading="lazy"
                    onError={(event) => {
                      event.currentTarget.style.display = 'none';
                      const fallback = event.currentTarget.nextElementSibling;
                      if (fallback) fallback.style.display = 'block';
                    }}
                  />
                  <span
                    className="certificate-logo-fallback"
                    style={{ display: 'none' }}
                  >
                    {item.logoText}
                  </span>
                </div>

                <div className="certificate-brand-copy">
                  <span className="meta-label">Issued by</span>
                  <p>{item.issuer}</p>
                </div>
              </div>

              <div className="certificate-content">
                <h3>{item.title}</h3>
                <p className="certificate-description">{item.description}</p>
              </div>

              <div className="certificate-card-footer">
                <div className="certificate-card-actions">
                  <button
                    type="button"
                    className="project-link certificate-view-button"
                    onClick={() => openCertificate(item)}
                    aria-label={`Show details for ${item.title}`}
                  >
                    {item.viewUrl ? 'Preview' : 'Show Details'} <Eye size={15} />
                  </button>

                  {hasVerification && (
                    <MagneticButton
                      href={item.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link certificate-verify-button"
                    >
                      Verify Credential <ExternalLink size={15} />
                    </MagneticButton>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </div>

      <div className="certificate-directory-cta">
        <div>
          <p className="eyebrow">FULL CREDENTIAL LIST</p>
          <p>See my certificate collection on LinkedIn.</p>
        </div>
        <MagneticButton
          href="https://www.linkedin.com/in/vedant3139/details/certifications/"
          target="_blank"
          rel="noopener noreferrer"
          className="project-link certificate-directory-button"
        >
          View All Certificates <ArrowUpRight size={16} />
        </MagneticButton>
      </div>

      {selectedCertificate && createPortal(
        <div
          className="certificate-modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedCertificate(null);
            }
          }}
        >
          <section
            className={`certificate-modal ${selectedCertificate.viewUrl ? 'has-preview' : ''}`}
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-modal-title"
            data-lenis-prevent
          >
            <button
              type="button"
              className="certificate-modal-close"
              onClick={() => setSelectedCertificate(null)}
              aria-label="Close certificate details"
            >
              <X size={20} />
            </button>

            <div className="certificate-modal-icon">
              <Award size={25} />
            </div>
            <p className="eyebrow">CERTIFICATE DETAILS</p>
            <h3 id="certificate-modal-title">{selectedCertificate.title}</h3>
            <p className="certificate-modal-issuer">
              Issued by {selectedCertificate.issuer}
            </p>
            <span className="certificate-modal-kind">
              {selectedCertificate.kind}
            </span>
            <p className="certificate-modal-description">
              {selectedCertificate.description}
            </p>

            {selectedCertificate.credentialId && (
              <div className="certificate-modal-id">
                <span>Credential ID</span>
                <code>{selectedCertificate.credentialId}</code>
              </div>
            )}

            {selectedCertificate.viewUrl && (
              <div className="certificate-pdf-frame">
                {!pdfLoaded && (
                  <div className="certificate-pdf-loading">
                    <FileText size={26} />
                    Loading certificate preview…
                  </div>
                )}
                <iframe
                  src={`${selectedCertificate.viewUrl}#toolbar=0&navpanes=0&view=FitH`}
                  title={`${selectedCertificate.title} certificate`}
                  onLoad={() => setPdfLoaded(true)}
                />
              </div>
            )}

            {selectedCertificate.viewUrl && (
              <div className="certificate-modal-actions">
                <a
                  href={selectedCertificate.viewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-link certificate-verify-button"
                >
                  Open Full PDF <ExternalLink size={15} />
                </a>
                <a
                  href={selectedCertificate.viewUrl}
                  download
                  className="project-link secondary"
                >
                  Download <Download size={15} />
                </a>
              </div>
            )}

            {isValidWebUrl(selectedCertificate.credentialUrl) ? (
              <a
                href={selectedCertificate.credentialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link certificate-verify-button"
              >
                Verify Official Credential <ExternalLink size={15} />
              </a>
            ) : (
              <p className="certificate-modal-note">
                An official online verification link has not been added for
                this credential yet.
              </p>
            )}
          </section>
        </div>,
        document.body
      )}
    </section>
  );
};

export default Certificates;
