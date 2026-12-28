"use client";

import { UnderlineButton } from "./variants/UnderlineButton";
import { CirclePlusButton } from "./variants/CirclePlusButton";
import { SolidBlackButton } from "./variants/SolidBlackButton";

interface DaButtonProps extends React.HTMLAttributes<HTMLElement> {
  /** Button variant */
  variant?: "underline" | "circle-plus" | "solid-black";
  href?: string;
  target?: string;
  rel?: string;
  children: string;
  circleClassName?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
}

export default function DaButton({
  variant = "underline",
  children = "Button",
  href,
  circleClassName,
  type,
  disabled,
  ...props
}: DaButtonProps) {
  if (variant === "circle-plus") {
    return <CirclePlusButton href={href} circleClassName={circleClassName} type={type} disabled={disabled} {...props}>{children}</CirclePlusButton>;
  }
  
  if (variant === "solid-black") {
    return <SolidBlackButton href={href} type={type} disabled={disabled} {...props}>{children}</SolidBlackButton>;
  }

  return <UnderlineButton href={href} type={type} disabled={disabled} {...props}>{children}</UnderlineButton>;
}

