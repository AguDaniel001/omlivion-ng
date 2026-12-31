"use client";

import { useState, type ChangeEvent, type FormEvent } from "react";
import {
  mailtoUrl,
  serviceOptions,
  site,
  timelineOptions,
  whatsappUrl,
} from "@/lib/content";
import SocialLinks from "./social-links";
import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
  WhatsApp,
} from "./icons";

interface FormState {
  name: string;
  business: string;
  service: string;
  timeline: string;
  phone: string;
  message: string;
}

const initialForm: FormState = {
  name: "",
  business: "",
  service: "",
  timeline: "",
  phone: "",
  message: "",
};

function buildMessage(form: FormState) {
  const lines = [
    "Hello Omlivion! I'd like to discuss a project.",
    "",
    `Name: ${form.name.trim()}`,
    `Business: ${form.business.trim()}`,
    `Service needed: ${form.service}`,
  ];

  if (form.timeline) lines.push(`Timeline: ${form.timeline}`);
  if (form.phone.trim()) lines.push(`Phone / WhatsApp: ${form.phone.trim()}`);

  lines.push("", "About the project:", form.message.trim());
  return lines.join("\n");
}

export default function Contact() {
  const [form, setForm] = useState<FormState>(initialForm);
  const [sentUrl, setSentUrl] = useState<string | null>(null);

  const mailtoHref = mailtoUrl(
    `Project enquiry from ${form.name.trim() || "a business"}`,
    buildMessage(form)
  );

  function handleChange(
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    const { name, value } = event.target;
    setForm((previous) => ({ ...previous, [name]: value }));
    if (sentUrl) setSentUrl(null);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const url = whatsappUrl(buildMessage(form));
    setSentUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <section
      id="contact"
      className="section contact"
      data-theme="light"
      aria-labelledby="contact-title"
    >
      <div className="container">
        <div className="contact__panel">
          <div className="contact__info">
            <p className="contact__eyebrow">Start a project</p>
            <h2 id="contact-title" className="contact__title">
              Tell us what you’re building. We’ll make it{" "}
              <em className="serif-accent serif-accent--lime">
                impossible to ignore.
              </em>
            </h2>
            <p className="contact__lead">
              Whether you need a brand-new website, a brand that finally feels
              like you or a campaign that brings in real enquiries, start here.
              Tell us where you are and where you want to be - we’ll show you
              the next step.
            </p>

            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--lime contact__wa"
            >
              <WhatsApp aria-hidden="true" />
              Chat on WhatsApp
              <ArrowUpRight aria-hidden="true" />
            </a>

            <div className="contact__channels">
              <a href={site.phone.href} className="contact__channel">
                <span className="contact__channel-icon" aria-hidden="true">
                  <Phone />
                </span>
                <span>
                  <span className="contact__channel-label">Call or WhatsApp</span>
                  <span className="contact__channel-value">
                    {site.phone.display}
                  </span>
                </span>
              </a>

              <a href={`mailto:${site.email}`} className="contact__channel">
                <span className="contact__channel-icon" aria-hidden="true">
                  <Mail />
                </span>
                <span>
                  <span className="contact__channel-label">Email us</span>
                  <span className="contact__channel-value">{site.email}</span>
                </span>
              </a>

              <a
                href={site.address.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="contact__channel"
              >
                <span className="contact__channel-icon" aria-hidden="true">
                  <MapPin />
                </span>
                <span>
                  <span className="contact__channel-label">Visit the studio</span>
                  <span className="contact__channel-value">
                    {site.address.line1}, {site.address.line2}
                  </span>
                </span>
              </a>
            </div>

            <SocialLinks className="contact__socials" />
          </div>

          <div className="contact__form-wrap">
            <h3 className="contact-form__title">
              Tell us a little about your project
            </h3>
            <p className="contact-form__subtitle">
              Fill this in and we’ll open WhatsApp with your message ready to
              send. Prefer email? You can send it that way instead.
            </p>

            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="form-grid">
                <div className="form-field">
                  <label htmlFor="contact-name">Your name</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="e.g. Chinedu Okafor"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="contact-business">Business name</label>
                  <input
                    id="contact-business"
                    name="business"
                    type="text"
                    autoComplete="organization"
                    placeholder="e.g. Okafor & Sons Ltd"
                    value={form.business}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-field">
                  <label htmlFor="contact-service">What do you need?</label>
                  <select
                    id="contact-service"
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    required
                  >
                    <option value="" disabled>
                      Select a service
                    </option>
                    {serviceOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-field">
                  <label htmlFor="contact-timeline">When do you want to start?</label>
                  <select
                    id="contact-timeline"
                    name="timeline"
                    value={form.timeline}
                    onChange={handleChange}
                  >
                    <option value="">Not sure yet</option>
                    {timelineOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-field form-field--full">
                  <label htmlFor="contact-phone">
                    Phone or WhatsApp <span>Optional</span>
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="e.g. 0803 123 4567"
                    value={form.phone}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-field form-field--full">
                  <label htmlFor="contact-message">Tell us about your project</label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    placeholder="What are you trying to achieve? Share any links, deadlines or examples you like."
                    value={form.message}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="contact-form__actions">
                <button type="submit" className="btn btn--primary btn--full">
                  <WhatsApp aria-hidden="true" />
                  Send on WhatsApp
                  <ArrowUpRight aria-hidden="true" />
                </button>

                <p className="contact-form__alt">
                  Prefer email?{" "}
                  <a href={mailtoHref}>Open this as an email instead</a>
                </p>

                <p className="contact-form__note">
                  No spam and no pressure. We only use your details to reply to
                  this enquiry.
                </p>
              </div>

              {sentUrl ? (
                <div className="contact-form__status" role="status" aria-live="polite">
                  <strong>WhatsApp is ready.</strong>
                  We’ve opened a new tab with your message filled in - just press
                  send. If it didn’t open,{" "}
                  <a href={sentUrl} target="_blank" rel="noopener noreferrer">
                    open WhatsApp here
                    <ArrowUpRight aria-hidden="true" />
                  </a>
                  .
                </div>
              ) : null}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
