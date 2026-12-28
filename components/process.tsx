import { processPromises, processSteps, whatsappUrl } from "@/lib/content";
import Reveal from "./reveal";
import SectionHeading from "./section-heading";
import { ArrowUpRight, Check } from "./icons";

export default function Process() {
  return (
    <section
      id="process"
      className="section process"
      data-theme="light"
      aria-labelledby="process-title"
    >
      <div className="container">
        <div className="process__head">
          <SectionHeading
            eyebrow="How we work"
            title={
              <span id="process-title">
                A simple, transparent process — from{" "}
                <em className="serif-accent serif-accent--purple">first chat</em>{" "}
                to launch.
              </span>
            }
            description="No jargon, no disappearing acts and no surprise invoices. You always know what stage your project is at, what happens next and what it costs."
          />
        </div>

        <div className="process__grid">
          {processSteps.map((step, index) => (
            <Reveal
              key={step.number}
              delay={index * 90}
              className="process__step-reveal"
            >
              <article className="step">
                <span className="step__marker" aria-hidden="true">
                  {step.number}
                </span>
                <div className="step__body">
                  <h3 className="step__title">{step.title}</h3>
                  <p className="step__desc">{step.description}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="process__foot">
            <ul className="process__promises" aria-label="Our promises">
              {processPromises.map((promise) => (
                <li key={promise} className="promise">
                  <Check aria-hidden="true" />
                  {promise}
                </li>
              ))}
            </ul>
            <a
              href={whatsappUrl(
                "Hello Omlivion! I'd like to start with a quick chat about my business."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              Start step one
              <ArrowUpRight aria-hidden="true" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
