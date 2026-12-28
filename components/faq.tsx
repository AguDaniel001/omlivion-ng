import { faqs, whatsappUrl } from "@/lib/content";
import Reveal from "./reveal";
import SectionHeading from "./section-heading";
import { ArrowUpRight, ChevronDown, WhatsApp } from "./icons";

export default function Faq() {
  return (
    <section
      id="faq"
      className="section faq"
      data-theme="light"
      aria-labelledby="faq-title"
    >
      <div className="container faq__grid">
        <div className="faq__intro">
          <SectionHeading
            eyebrow="Good questions"
            title={
              <span id="faq-title">
                Everything you might be{" "}
                <em className="serif-accent serif-accent--purple">wondering.</em>
              </span>
            }
            description="Straight answers about cost, timelines, support and working with a Nigerian agency."
          />

          <Reveal>
            <div className="faq__aside">
              <h3 className="faq__aside-title">
                <WhatsApp aria-hidden="true" />
                Still have a question?
              </h3>
              <p className="faq__aside-text">
                Skip the back-and-forth. Send us a quick message on WhatsApp and
                get a straight answer from the team that will actually do the
                work.
              </p>
              <a
                href={whatsappUrl(
                  "Hello Omlivion! I have a question I'd like to ask before we get started."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--primary"
              >
                Ask on WhatsApp
                <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={80}>
          <div className="faq__list">
            {faqs.map((faq, index) => (
              <details
                key={faq.question}
                className="faq__item"
                name="omlivion-faq"
                open={index === 0}
              >
                <summary className="faq__question">
                  <h3>{faq.question}</h3>
                  <span className="faq__icon" aria-hidden="true">
                    <ChevronDown />
                  </span>
                </summary>
                <p className="faq__answer">{faq.answer}</p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
