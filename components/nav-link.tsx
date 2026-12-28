"use client";

import Link from "next/link";
import { useRef } from "react";
import { useNavLinkAnimation } from "@/hooks/use-nav-link-animation";

interface NavLinkProps {
  name: string;
  href: string;
  onClick: () => void;
  isHovered: boolean;
  isDimmed: boolean;
  onMouseEnter: () => void;
  isDark?: boolean;
  fillDuration?: number;
}

/**
 * Port of Legacy NavLink. Large Montserrat link whose gradient text fill wipes
 * to a muted tone while another link is hovered.
 */
export default function NavLink({
  name,
  href,
  onClick,
  isHovered,
  isDimmed,
  onMouseEnter,
  isDark = true,
  fillDuration,
}: NavLinkProps) {
  const linkRef = useRef<HTMLAnchorElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useNavLinkAnimation(
    { link: linkRef, text: textRef },
    isHovered,
    isDimmed,
    { fillDuration },
  );

  return (
    <Link
      ref={linkRef}
      href={href}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      className={`lx-overlay-link${isDark ? " lx-overlay-link--on-light" : " lx-overlay-link--on-dark"}`}
    >
      <div
        ref={textRef}
        className="lx-overlay-link__inner"
        style={{ "--wipe-pos": "0%" } as React.CSSProperties}
      >
        <span className="lx-overlay-link__text">{name}</span>
      </div>
    </Link>
  );
}
