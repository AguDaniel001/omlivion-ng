"use client";

import { useLayoutEffect, useMemo, useRef, useState } from "react";
import { gsap } from "@/lib/gsap";
import NavLogo from "./nav-logo";
import NavLink from "./nav-link";
import UnderlineButton from "./underline-button";
import { useNavOverlayAnimation } from "@/hooks/use-nav-overlay-animation";
import { useAnimationSettings } from "@/hooks/use-animation-settings";

const navItems = [
  { name: "Work", href: "/#work" },
  { name: "Services", href: "/#services" },
  { name: "About", href: "/#about" },
  { name: "Process", href: "/#process" },
  { name: "Testimonials", href: "/#testimonials" },
  { name: "Contact", href: "/#contact" },
];

const socials = [
  {
    name: "X",
    href: "https://x.com/omlivion",
    path: "M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z",
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/omlivionofficial/",
    path: "M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.332 3.608 1.282.975.95 1.246 2.217 1.308 3.584.058 1.266.069 1.646.069 4.849 0 3.205-.012 3.584-.069 4.849-.062 1.366-.333 2.633-1.283 3.608-.95.975-2.217 1.246-3.584 1.308-1.267.058-1.646.07-4.849.07-3.204 0-3.584-.012-4.849-.07-1.367-.062-2.633-.333-3.608-1.283-.95-.975-1.246-2.217-1.308-3.584-.059-1.267-.07-1.647-.07-4.849 0-3.204.011-3.584.07-4.849.062-1.367.333-2.633 1.283-3.608.95-.975 2.217-1.247 3.584-1.308 1.266-.059 1.645-.07 4.849-.07zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.668-.072-4.948-.197-4.363-2.615-6.784-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z",
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com/company/omlivion",
    path: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z",
  },
  {
    name: "Facebook",
    href: "https://web.facebook.com/profile.php?id=61592261738525",
    path: "M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z",
  },
];

function ContactLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  const underlineRef = useRef<HTMLSpanElement>(null);

  const handleMouseEnter = () => {
    const underline = underlineRef.current;
    if (!underline) return;

    gsap.killTweensOf(underline);
    gsap
      .timeline({ overwrite: true })
      .set(underline, { transformOrigin: "right center" })
      .to(underline, {
        scaleX: 0,
        duration: 0.3,
        ease: "power2.in",
      })
      .set(underline, { transformOrigin: "left center" })
      .to(underline, {
        scaleX: 1,
        duration: 0.5,
        ease: "power2.out",
      });
  };

  return (
    <a
      href={href}
      className="lx-contact-link"
      onMouseEnter={handleMouseEnter}
    >
      <span className="lx-contact-link__text">{children}</span>
      <span
        ref={underlineRef}
        className="lx-contact-link__line"
        aria-hidden="true"
      />
    </a>
  );
}

interface NavOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  isLightSection?: boolean;
}

/**
 * Port of Legacy NavOverlay. A huge circle scales out from the top-right to
 * fill the viewport, revealing the big menu links and contact column.
 */
export default function NavOverlay({
  isOpen,
  onClose,
  isLightSection = false,
}: NavOverlayProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const circleRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const contactRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [isMenuHovered, setIsMenuHovered] = useState(false);
  const { isEnabled } = useAnimationSettings();

  // The overlay is white over dark sections and dark over light sections.
  const isWhiteOverlay = !isLightSection;

  const animationRefs = useMemo(
    () => ({
      overlay: overlayRef,
      circle: circleRef,
      links: linksRef,
      contact: contactRef,
      menu: menuRef,
    }),
    [],
  );

  useNavOverlayAnimation(animationRefs, isOpen);

  // Animate theme changes with GSAP.
  useLayoutEffect(() => {
    if (!isOpen) return;

    const isNavEnabled = isEnabled("navOverlay");
    const duration = isNavEnabled ? 0.5 : 0;

    const ctx = gsap.context(() => {
      gsap.to(overlayRef.current, {
        color: isWhiteOverlay ? "var(--color-dark)" : "var(--color-white)",
        duration,
        ease: "power2.inOut",
      });
      gsap.to(circleRef.current, {
        backgroundColor: isWhiteOverlay ? "#ffffff" : "#1f1e1d",
        duration,
        ease: "power2.inOut",
      });
    }, overlayRef);

    return () => ctx.revert();
  }, [isWhiteOverlay, isOpen, isEnabled]);

  const handleBackdropClick = (event: React.MouseEvent<HTMLDivElement>) => {
    const target = event.target as HTMLElement;
    if (
      target === event.currentTarget ||
      target.classList.contains("lx-overlay__content")
    ) {
      onClose();
    }
  };

  return (
    <div
      ref={overlayRef}
      id="site-nav-overlay"
      className={`lx-overlay ${isWhiteOverlay ? "lx-overlay--white" : "lx-overlay--dark"}${isOpen ? " is-open" : ""}`}
      aria-hidden={!isOpen}
      inert={!isOpen}
      onClick={handleBackdropClick}
    >
      {/* Standalone NavLogo inside overlay */}
      <div className="lx-overlay__logo">
        <div className="lx-overlay__logo-inner">
          <NavLogo
            onClick={onClose}
            isDarkElements={isWhiteOverlay}
            forceIcon
          />
        </div>
      </div>

      {/* Expanding background circle */}
      <div ref={circleRef} className="lx-overlay__circle" aria-hidden="true" />

      <div className="lx-overlay__content">
        <div className="lx-overlay__left">
          <div ref={menuRef} className="lx-overlay__menu">
            <div className="lx-overlay__menu-rot">
              <p className="lx-overlay__menu-text">Menu</p>
            </div>
          </div>

          {/* Nav links container */}
          <div
            ref={linksRef}
            className="lx-overlay__links"
            onMouseEnter={() => setIsMenuHovered(true)}
            onMouseLeave={() => {
              setIsMenuHovered(false);
              setHoveredIndex(null);
            }}
          >
            {navItems.map((item, index) => {
              const isContact = item.name === "Contact";

              if (isContact) {
                return (
                  <div key={item.name} className="lx-overlay__contact-item">
                    <div className="lx-overlay-link-desktop">
                      <NavLink
                        name={item.name}
                        href={item.href}
                        onClick={onClose}
                        isHovered={hoveredIndex === index}
                        isDimmed={isMenuHovered && hoveredIndex !== index}
                        onMouseEnter={() => setHoveredIndex(index)}
                        isDark={isWhiteOverlay}
                      />
                    </div>
                    <div className="lx-overlay-mobile-talk">
                      <UnderlineButton href={item.href} onClick={onClose}>
                        let&apos;s talk
                      </UnderlineButton>
                    </div>
                  </div>
                );
              }

              return (
                <NavLink
                  key={item.name}
                  name={item.name}
                  href={item.href}
                  onClick={onClose}
                  isHovered={hoveredIndex === index}
                  isDimmed={isMenuHovered && hoveredIndex !== index}
                  onMouseEnter={() => setHoveredIndex(index)}
                  isDark={isWhiteOverlay}
                />
              );
            })}
          </div>
        </div>

        {/* Contact details */}
        <div ref={contactRef} className="lx-overlay__contact">
          <div className="lx-overlay__contact-inner">
            <ContactLink href="mailto:hello@omlivion.com">
              hello@omlivion.com
            </ContactLink>
            <ContactLink href="tel:+2349133871179">
              +234 913 387 1179
            </ContactLink>
            <p className="lx-contact-address">
              77 Chime Avenue, Mr Biggs Busstop, New Haven, Enugu
            </p>
            <div className="lx-contact-socials">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lx-social"
                  aria-label={social.name}
                  onClick={(event) => event.stopPropagation()}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d={social.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
