"use client";

import { useRef, useMemo } from "react";
import Link from "next/link";
import DaText from "@/components/ui/typography/DaText";
import { useNavLinkAnimation } from "@/hooks/useNavLinkAnimation";
import { cn } from "@/lib/utils/utils";

export default function NavLink({
  name,
  href,
  onClick,
  isHovered,
  isDimmed,
  onMouseEnter,
  isDark,
  fillDuration,
}: {
  name: string;
  href: string;
  onClick: () => void;
  isHovered: boolean;
  isDimmed: boolean;
  onMouseEnter: () => void;
  isDark?: boolean;
  fillDuration?: number;
}) {
  const linkRef = useRef<HTMLAnchorElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  const animationRefs = useMemo(() => ({ link: linkRef, text: textRef }), []);
  useNavLinkAnimation(animationRefs, isHovered, isDimmed, { fillDuration });

  const fromColorClass = isDark ? "from-dark" : "from-white";
  const toColorClass = isDark ? "to-zinc-500/15" : "to-zinc-700/50";

  return (
    <Link
      ref={linkRef}
      href={href}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      className="relative block py-1"
    >
      <div ref={textRef} style={{ "--wipe-pos": "0%" } as React.CSSProperties}>
        <DaText
          variant="headlineMd"
          tag="span"
          color="inherit"
          className={cn(
            "whitespace-nowrap !text-transparent bg-clip-text bg-gradient-to-r from-50% to-50% bg-[length:200%_100%] [background-position:var(--wipe-pos)_0%] max-md:text-[40px]",
            fromColorClass,
            toColorClass
          )}
        >
          {name}
        </DaText>
      </div>
    </Link>
  );
}
