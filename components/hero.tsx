"use client";

import Image from "next/image";
import { useRef } from "react";
import { useHeroAnimation } from "@/hooks/use-hero-animation";
import { CirclePlusButton } from "@/components/legacy-buttons";

const HEADLINE = "A digital agency built for the web.";
const HEADLINE_WORDS = HEADLINE.split(" ");

const SPARK1_POINTS = [
  { x: 40, y: 20 },
  { x: 50, y: 20 },
  { x: 40, y: 30 },
  { x: 50, y: 30 },
  { x: 60, y: 30 },
  { x: 50, y: 40 },
  { x: 60, y: 40 },
  { x: 70, y: 40 },
  { x: 40, y: 50 },
  { x: 60, y: 50 },
  { x: 30, y: 60 },
  { x: 30, y: 70 },
];

const SPARK2_POINTS = [
  { x: 50, y: 20 },
  { x: 50, y: 30 },
  { x: 60, y: 30 },
  { x: 50, y: 40 },
  { x: 70, y: 40 },
  { x: 40, y: 50 },
  { x: 60, y: 50 },
  { x: 70, y: 50 },
  { x: 70, y: 60 },
];

function Spark({
  points,
  accentIndex,
}: {
  points: Array<{ x: number; y: number }>;
  accentIndex: number;
}) {
  return (
    <svg
      viewBox="0 0 100 100"
      className="lx-spark-svg"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {points.map((point, index) => (
        <g
          key={index}
          className="spark-point"
          transform={`translate(${point.x - 2}, ${point.y - 2})`}
        >
          <path
            d="M2 0V4M0 2H4"
            stroke={index === accentIndex ? "#7C6EF6" : "currentColor"}
            strokeWidth="1"
            strokeLinecap="round"
          />
        </g>
      ))}
    </svg>
  );
}

interface HeroBackgroundSVGProps {
  vGradientRef: React.RefObject<SVGLinearGradientElement | null>;
  othersGradientRef: React.RefObject<SVGLinearGradientElement | null>;
  otherPathsRef: React.RefObject<SVGGElement | null>;
  vPathRef: React.RefObject<SVGPathElement | null>;
}

function HeroBackgroundSVG({
  vGradientRef,
  othersGradientRef,
  otherPathsRef,
  vPathRef,
}: HeroBackgroundSVGProps) {
  return (
    <svg
      viewBox="0 0 29 103"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="lx-hero__bg-svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="lx-v-wipe-gradient"
          x1="-100%"
          y1="0%"
          x2="0%"
          y2="0%"
          gradientUnits="userSpaceOnUse"
          ref={vGradientRef}
        >
          <stop offset="0%" stopColor="black" />
          <stop offset="50%" stopColor="black" />
          <stop offset="50%" stopColor="transparent" />
          <stop offset="100%" stopColor="transparent" />
        </linearGradient>

        <linearGradient
          id="lx-others-wipe-gradient"
          x1="100%"
          y1="0%"
          x2="200%"
          y2="0%"
          gradientUnits="userSpaceOnUse"
          ref={othersGradientRef}
        >
          <stop offset="0%" stopColor="white" />
          <stop offset="50%" stopColor="white" />
          <stop offset="50%" stopColor="#272628" />
          <stop offset="100%" stopColor="#272628" />
        </linearGradient>
      </defs>

      <g ref={otherPathsRef} fill="url(#lx-others-wipe-gradient)">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M20.8428 0C22.3382 5.09967e-05 23.7043 0.385319 24.9414 1.1543C26.1785 1.92329 27.1643 2.96191 27.8984 4.27051C28.6326 5.56565 28.9999 7.00263 29 8.58105V15.3203C29 16.8989 28.6326 18.3366 27.8984 19.6318C27.1643 20.9269 26.1785 21.9656 24.9414 22.748C23.7043 23.517 22.3381 23.9013 20.8428 23.9014H8.15723C6.64826 23.9013 5.2821 23.517 4.05859 22.748C2.82151 21.9656 1.83571 20.9269 1.10156 19.6318C0.367385 18.3366 0 16.8989 0 15.3203V8.58105C5.67696e-05 7.00263 0.367442 5.56565 1.10156 4.27051C1.83572 2.96191 2.82146 1.92329 4.05859 1.1543C5.28213 0.385319 6.64822 5.06994e-05 8.15723 0H20.8428ZM8.13672 4.27051C7.07645 4.27062 6.17247 4.68904 5.4248 5.52539C4.66351 6.36181 4.2823 7.38042 4.28223 8.58105V15.3203C4.28223 16.5076 4.66344 17.527 5.4248 18.377C6.17245 19.2132 7.0765 19.6317 8.13672 19.6318H20.8633C21.9235 19.6317 22.8345 19.2133 23.5957 18.377C24.3435 17.527 24.7178 16.5076 24.7178 15.3203V8.58105C24.7177 7.38042 24.3434 6.36181 23.5957 5.52539C22.8344 4.689 21.9236 4.27062 20.8633 4.27051H8.13672Z"
        />
        <path d="M29 33.8584H0V29.5889H29V33.8584Z" />
        <path d="M29 76.3799H0V72.1104H29V76.3799Z" />
        <path d="M29 94.291C29 95.7616 28.6325 97.1111 27.9189 98.3389C27.1848 99.553 26.2059 100.524 24.9824 101.253C23.7452 101.968 22.3783 102.325 20.8828 102.325H0V98.0752H20.8828C21.9433 98.0752 22.8479 97.704 23.5957 96.9619C24.3433 96.2199 24.7178 95.3298 24.7178 94.291V80.0234H29V94.291Z" />
      </g>

      <path
        ref={vPathRef}
        d="M14.0312 59.0215L22.6211 39.9707H28L15.6621 66.9707H12.3066L0 39.9707H5.37891L14.0312 59.0215Z"
        fill="url(#lx-v-wipe-gradient)"
      />
    </svg>
  );
}

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgFillRef = useRef<HTMLDivElement>(null);
  const overlineRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const spark1Ref = useRef<HTMLDivElement>(null);
  const spark2Ref = useRef<HTMLDivElement>(null);
  const circleRef = useRef<SVGCircleElement>(null);

  const vGradientRef = useRef<SVGLinearGradientElement>(null);
  const othersGradientRef = useRef<SVGLinearGradientElement>(null);
  const otherPathsRef = useRef<SVGGElement>(null);
  const vPathRef = useRef<SVGPathElement>(null);
  const svgWrapperRef = useRef<HTMLDivElement>(null);

  useHeroAnimation({
    section: sectionRef,
    bgFill: bgFillRef,
    overline: overlineRef,
    headline: headlineRef,
    body: bodyRef,
    cta: ctaRef,
    spark1: spark1Ref,
    spark2: spark2Ref,
    vGradient: vGradientRef,
    othersGradient: othersGradientRef,
    otherPaths: otherPathsRef,
    vPath: vPathRef,
    svgWrapper: svgWrapperRef,
    circle: circleRef,
  });

  return (
    <section
      id="hero"
      data-theme="dark"
      ref={sectionRef}
      className="lx-hero"
      aria-labelledby="hero-title"
    >
      <div ref={bgFillRef} className="lx-hero__fill" aria-hidden="true" />

      {/* Outlined background circle */}
      <div className="lx-hero__circle-wrap" aria-hidden="true">
        <svg
          viewBox="0 0 100 100"
          className="lx-hero__circle-svg"
          preserveAspectRatio="xMidYMid meet"
          focusable="false"
        >
          <circle
            ref={circleRef}
            cx="50"
            cy="50"
            r="45"
            stroke="#808080"
            strokeWidth="0.1"
            fill="transparent"
            strokeOpacity="0.1"
          />
        </svg>
      </div>

      {/* Vertical logo strip on mobile */}
      <div className="lx-hero__strip" aria-hidden="true">
        <Image
          src="/assets/extra/logoText.svg"
          alt=""
          width={187}
          height={29}
          priority
          className="lx-hero__strip-img"
        />
      </div>

      {/* Spark clusters */}
      <div
        ref={spark1Ref}
        className="lx-hero__spark lx-hero__spark--1"
        aria-hidden="true"
      >
        <Spark points={SPARK1_POINTS} accentIndex={2} />
      </div>
      <div
        ref={spark2Ref}
        className="lx-hero__spark lx-hero__spark--2"
        aria-hidden="true"
      >
        <Spark points={SPARK2_POINTS} accentIndex={6} />
      </div>

      {/* Giant background wordmark */}
      <div ref={svgWrapperRef} className="lx-hero__svg-wrap" aria-hidden="true">
        <HeroBackgroundSVG
          vGradientRef={vGradientRef}
          othersGradientRef={othersGradientRef}
          otherPathsRef={otherPathsRef}
          vPathRef={vPathRef}
        />
      </div>

      <div className="lx-hero__content">
        <div className="lx-hero__row">
          <div className="lx-hero__lead">
            <div ref={overlineRef}>
              <p className="lx-hero__overline">We are omlivion</p>
            </div>

            <div ref={headlineRef}>
              <h1 id="hero-title" className="lx-hero__headline">
                {HEADLINE_WORDS.map((word, index) => (
                  <span key={index} className="lx-hero__word">
                    <span className="word-inner lx-hero__word-inner">
                      {word}
                    </span>
                  </span>
                ))}
              </h1>
            </div>

            <div ref={bodyRef}>
              <p className="lx-hero__body">
                We are a creative team of designers, developers, and
                strategists creating refined digital experiences for brands
                that value quality and expect meaningful results.
              </p>
            </div>

            <div ref={ctaRef} className="lx-hero__cta">
              <CirclePlusButton href="/#why-us">
                Get to know us
              </CirclePlusButton>
            </div>
          </div>
          <div className="lx-hero__spacer" aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
