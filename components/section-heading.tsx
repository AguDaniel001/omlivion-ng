import type { ReactNode } from "react";

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  light = false,
  className = "",
}: SectionHeadingProps) {
  const classes = [
    "section-head",
    align === "center" ? "section-head--center" : "",
    light ? "section-head--light" : "",
    className,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes}>
      <p className="section-head__eyebrow">{eyebrow}</p>
      <h2 className="section-head__title">{title}</h2>
      {description ? <p className="section-head__desc">{description}</p> : null}
    </div>
  );
}
