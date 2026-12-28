import { testimonials } from "@/lib/content";
import Reveal from "./reveal";
import SectionHeading from "./section-heading";
import { QuoteMark, Star } from "./icons";

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="section testimonials"
      data-theme="light"
      aria-labelledby="testimonials-title"
    >
      <div className="container">
        <SectionHeading
          align="center"
          eyebrow="Client love"
          title={
            <span id="testimonials-title">
              Don’t take <em className="serif-accent serif-accent--purple">our word</em>{" "}
              for it.
            </span>
          }
          description="Here is what founders and business owners say after launching their new websites and brands with us."
        />

        <div className="testimonials__grid">
          {testimonials.map((testimonial, index) => (
            <Reveal key={testimonial.name} delay={index * 100}>
              <figure className="testimonial" data-accent={testimonial.accent}>
                <div className="testimonial__top">
                  <QuoteMark
                    className="testimonial__quote-mark"
                    aria-hidden="true"
                  />
                  <span
                    className="testimonial__stars"
                    role="img"
                    aria-label="Rated 5 out of 5"
                  >
                    {Array.from({ length: 5 }).map((_, starIndex) => (
                      <Star key={starIndex} aria-hidden="true" />
                    ))}
                  </span>
                </div>

                <blockquote className="testimonial__quote">
                  {testimonial.quote}
                </blockquote>

                <figcaption className="testimonial__person">
                  <span className="testimonial__avatar" aria-hidden="true">
                    {testimonial.initials}
                  </span>
                  <span>
                    <span className="testimonial__name">{testimonial.name}</span>
                    <span className="testimonial__role">{testimonial.role}</span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
