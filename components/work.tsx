import type { CSSProperties } from "react";
import Image from "next/image";
import { projects, whatsappUrl } from "@/lib/content";
import Reveal from "./reveal";
import SectionHeading from "./section-heading";
import { ArrowUpRight, WhatsApp } from "./icons";

function projectMessage(name: string) {
  return `Hello Omlivion! I saw the ${name} project on your website and I'd love to discuss something similar for my business.`;
}

export default function Work() {
  return (
    <section
      id="work"
      className="section work"
      data-theme="light"
      aria-labelledby="work-title"
    >
      <div className="container">
        <div className="work__head">
          <SectionHeading
            eyebrow="Selected work"
            title={
              <span id="work-title">
                Work that earns attention — and{" "}
                <em className="serif-accent serif-accent--purple">action.</em>
              </span>
            }
            description="Real websites and brands built for ambitious businesses. Every project starts with one goal: make the business easier to trust, easier to choose and impossible to ignore."
          />
          <a
            href={whatsappUrl(
              "Hello Omlivion! I'd like to talk about a website or brand project for my business."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--primary work__head-link"
          >
            Start a project
            <ArrowUpRight />
          </a>
        </div>

        <div className="work__grid">
          {projects.map((project, index) => (
            <Reveal key={project.id} delay={index * 90}>
              <article
                className="project"
                style={{ "--tint": project.tint } as CSSProperties}
                aria-labelledby={`project-${project.id}`}
              >
                <div className="project__preview">
                  <div className="project__chrome" aria-hidden="true">
                    <span className="project__dots">
                      <i />
                      <i />
                      <i />
                    </span>
                    <span className="project__url">{project.name}</span>
                  </div>
                  <div className="project__shot">
                    <Image
                      src={project.image}
                      alt={project.imageAlt}
                      fill
                      sizes="(min-width: 1000px) 560px, (min-width: 700px) 46vw, 92vw"
                      style={{ objectFit: "cover", objectPosition: "top center" }}
                    />
                  </div>
                </div>

                <div className="project__body">
                  <div className="project__meta">
                    <p className="project__category">{project.category}</p>
                    <span className="project__index" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")} / 04
                    </span>
                  </div>

                  <h3 id={`project-${project.id}`} className="project__name">
                    {project.name}
                  </h3>
                  <p className="project__summary">{project.summary}</p>

                  <ul
                    className="project__services"
                    aria-label={`Services for ${project.name}`}
                  >
                    {project.services.map((service) => (
                      <li key={service} className="project__tag">
                        {service}
                      </li>
                    ))}
                  </ul>

                  <div className="project__foot">
                    <a
                      href={whatsappUrl(projectMessage(project.name))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project__cta"
                      aria-label={`Discuss a project like ${project.name} on WhatsApp`}
                    >
                      <WhatsApp aria-hidden="true" />
                      Discuss a project like this
                      <ArrowUpRight aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
