import React, { useState } from "react";
import { Mail, Send, Download, Globe, ExternalLink, Copy, Check } from "lucide-react";
import { useForm, ValidationError } from "@formspree/react";
import MagneticButton from "./MagneticButton";
import { showToast } from "./Toast";
import { copyText } from "../utils/site";

const CONTACT_EMAIL = "vedantvasundekar68@gmail.com";
const FORMSPREE_FORM_ID = "xwlvnrav";

const Contact = () => {
  const [state, handleSubmit] = useForm(FORMSPREE_FORM_ID);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    const ok = await copyText(CONTACT_EMAIL);
    if (ok) {
      setCopied(true);
      showToast("Email copied to clipboard");
      window.setTimeout(() => setCopied(false), 2000);
    } else {
      showToast("Could not copy email");
    }
  };

  return (
    <section id="contact" className="section-shell contact-card">
      <div className="section-heading">
        <div className="section-title-backdrop">CONTACT</div>
        <p className="eyebrow">06 / CONTACT</p>
        <h2>Let’s build something meaningful together.</h2>
      </div>

      <div className="contact-layout">
        <div className="contact-copy">
          <div className="contact-hero">
            <h3>Ready to turn an idea into a polished product?</h3>
            <p>
              I’m available for product-minded work, thoughtful frontend
              engineering, and ambitious side projects. Tell me a little about
              what you’re building.
            </p>
          </div>

          <div className="contact-links">
            <MagneticButton
              href={`mailto:${CONTACT_EMAIL}`}
              className="contact-link"
            >
              <Mail size={16} />
              Email
            </MagneticButton>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="contact-link contact-copy-btn"
              aria-label="Copy email address"
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
              {copied ? "Copied!" : "Copy Email"}
            </button>
            <MagneticButton
              href="https://github.com/Vedant7759"
              target="_blank"
              rel="noreferrer"
              className="contact-link"
            >
              <Globe size={16} />
              GitHub
            </MagneticButton>
            <MagneticButton
              href="https://linkedin.com/in/vedant3139"
              target="_blank"
              rel="noreferrer"
              className="contact-link"
            >
              <ExternalLink size={16} />
              LinkedIn
            </MagneticButton>

            <MagneticButton
              href="/Resume_VasundekarVedant.pdf"
              download
              className="btn secondary"
            >
              <Download size={16} /> Download Resume
            </MagneticButton>
          </div>
        </div>

        <div className="contact-form-panel">
          <div className="contact-form-heading">
            <p className="eyebrow">HAVE A PROJECT IN MIND?</p>
            <h3>Send me a message</h3>
            <p>Share a few details and I’ll get back to you.</p>
          </div>

          {state.succeeded ? (
            <div
              className="contact-form-result"
              role="status"
              aria-live="polite"
            >
              <h4>Message sent successfully!</h4>
              <p>
                Thanks for reaching out. I’ll get back to you as soon as
                possible.
              </p>
              <button
                type="button"
                className="contact-submit"
                onClick={() => window.location.reload()}
              >
                <span>Send another message</span>
                <Send size={17} />
              </button>
            </div>
          ) : (
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="contact-form-grid">
                <div className="contact-field">
                  <label htmlFor="contact-name">Full name</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder="Your name"
                    autoComplete="name"
                    required
                  />
                  <ValidationError
                    prefix="Name"
                    field="name"
                    errors={state.errors}
                  />
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-email">Email address</label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                  />
                  <ValidationError
                    prefix="Email"
                    field="email"
                    errors={state.errors}
                  />
                </div>

                <div className="contact-field contact-field--full">
                  <label htmlFor="contact-subject">Subject</label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    placeholder="Project, internship, collaboration…"
                    required
                  />
                  <ValidationError
                    prefix="Subject"
                    field="subject"
                    errors={state.errors}
                  />
                </div>

                <div className="contact-field contact-field--full">
                  <label htmlFor="contact-message">Message</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    placeholder="Tell me a little about your idea…"
                    rows={4}
                    required
                  />
                  <ValidationError
                    prefix="Message"
                    field="message"
                    errors={state.errors}
                  />
                </div>
              </div>

              <button
                className="contact-submit"
                type="submit"
                disabled={state.submitting}
              >
                <span>{state.submitting ? "Sending..." : "Send Message"}</span>
                <Send size={17} />
              </button>

              <p className="contact-form-note" role="status" aria-live="polite">
                {state.submitting
                  ? "Sending your message securely…"
                  : "Your message will be submitted securely through Formspree."}
              </p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default Contact;
