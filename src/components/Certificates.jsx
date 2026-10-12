import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  ExternalLink,
  Eye,
  X,
} from 'lucide-react';
import MagneticButton from './MagneticButton';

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
];

const isValidWebUrl = (url) => /^https?:\/\/\S+$/i.test(url || '');

const Certificates = () => {
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  useEffect(() => {
    if (!selectedCertificate) return undefined;

    const previousOverflow = document.body.style.overflow;

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedCertificate(null);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedCertificate]);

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

      <div className="certificates-grid featured-certificates-grid">
        {certificates.map((item, index) => {
          const hasVerification = isValidWebUrl(item.credentialUrl);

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
                  {item.viewUrl ? (
                    <a
                      href={item.viewUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-link certificate-view-button"
                      aria-label={`Open original certificate PDF for ${item.title}`}
                    >
                      Show Details <Eye size={15} />
                    </a>
                  ) : (
                    <button
                      type="button"
                      className="project-link certificate-view-button"
                      onClick={() => setSelectedCertificate(item)}
                      aria-label={`Show details for ${item.title}`}
                    >
                      Show Details <Eye size={15} />
                    </button>
                  )}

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

      {selectedCertificate && (
        <div
          className="certificate-modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedCertificate(null);
            }
          }}
        >
          <section
            className="certificate-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="certificate-modal-title"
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
              <a
                href={selectedCertificate.viewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link certificate-verify-button"
              >
                View Original Certificate <ExternalLink size={15} />
              </a>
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
        </div>
      )}
    </section>
  );
};

export default Certificates;
