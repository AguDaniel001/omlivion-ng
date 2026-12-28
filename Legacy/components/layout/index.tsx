import React, { ElementType, ComponentPropsWithoutRef } from "react";
import clsx from "clsx";

export type SpacingSize = "xs" | "sm" | "md" | "lg" | "xl" | "2xl" | "none";
export type SectionPadding = "sm" | "md" | "lg" | "xl" | "none";
export type ContainerSize = "content" | "narrow" | "default" | "wide" | "full" | "none";

const gapMap: Record<SpacingSize, string> = {
  xs: "gap-space-1",
  sm: "gap-space-2",
  md: "gap-space-3",
  lg: "gap-space-4",
  xl: "gap-space-5",
  "2xl": "gap-space-6",
  none: "gap-0",
};

const sectionPaddingMap: Record<SectionPadding, string> = {
  sm: "py-section-sm",
  md: "py-section-md",
  lg: "py-section-lg",
  xl: "py-section-xl",
  none: "py-0",
};

const containerWidthMap: Record<Exclude<ContainerSize, "none">, string> = {
  content: "max-w-[720px]",
  narrow: "max-w-[960px]",
  default: "max-w-[1280px] md:max-w-[1150px] 2xl:max-w-[1280px]",
  wide: "max-w-[1440px]",
  full: "max-w-full",
};

// ─── STACK ───────────────────────────────────────────────────────────────────
interface StackProps<T extends ElementType = "div"> {
  as?: T;
  gap?: SpacingSize;
  align?: "start" | "end" | "center" | "baseline" | "stretch";
  justify?: "start" | "end" | "center" | "between" | "around" | "evenly";
  className?: string;
  children?: React.ReactNode;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  ref?: React.Ref<any>;
}

export function Stack<T extends ElementType = "div">({
  as,
  gap = "md",
  align,
  justify,
  className,
  ref,
  ...props
}: StackProps<T> & Omit<ComponentPropsWithoutRef<T>, keyof StackProps<T>>) {
  const Component = as || "div";
  return (
    <Component
      ref={ref}
      className={clsx(
        "flex flex-col",
        gapMap[gap],
        align && {
          start: "items-start",
          end: "items-end",
          center: "items-center",
          baseline: "items-baseline",
          stretch: "items-stretch",
        }[align],
        justify && {
          start: "justify-start",
          end: "justify-end",
          center: "justify-center",
          between: "justify-between",
          around: "justify-around",
          evenly: "justify-evenly",
        }[justify],
        className
      )}
      {...props}
    />
  );
}

// ─── INLINE ──────────────────────────────────────────────────────────────────
interface InlineProps<T extends ElementType = "div"> {
  as?: T;
  gap?: SpacingSize;
  align?: "start" | "end" | "center" | "baseline" | "stretch";
  justify?: "start" | "end" | "center" | "between" | "around" | "evenly";
  className?: string;
  children?: React.ReactNode;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  ref?: React.Ref<any>;
}

export function Inline<T extends ElementType = "div">({
  as,
  gap = "md",
  align = "center",
  justify,
  className,
  ref,
  ...props
}: InlineProps<T> & Omit<ComponentPropsWithoutRef<T>, keyof InlineProps<T>>) {
  const Component = as || "div";
  return (
    <Component
      ref={ref}
      className={clsx(
        "flex flex-row",
        gapMap[gap],
        align && {
          start: "items-start",
          end: "items-end",
          center: "items-center",
          baseline: "items-baseline",
          stretch: "items-stretch",
        }[align],
        justify && {
          start: "justify-start",
          end: "justify-end",
          center: "justify-center",
          between: "justify-between",
          around: "justify-around",
          evenly: "justify-evenly",
        }[justify],
        className
      )}
      {...props}
    />
  );
}

// ─── CLUSTER ─────────────────────────────────────────────────────────────────
interface ClusterProps<T extends ElementType = "div"> {
  as?: T;
  gap?: SpacingSize;
  align?: "start" | "end" | "center" | "baseline" | "stretch";
  justify?: "start" | "end" | "center" | "between" | "around" | "evenly";
  className?: string;
  children?: React.ReactNode;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  ref?: React.Ref<any>;
}

export function Cluster<T extends ElementType = "div">({
  as,
  gap = "md",
  align = "center",
  justify,
  className,
  ref,
  ...props
}: ClusterProps<T> & Omit<ComponentPropsWithoutRef<T>, keyof ClusterProps<T>>) {
  const Component = as || "div";
  return (
    <Component
      ref={ref}
      className={clsx(
        "flex flex-row flex-wrap",
        gapMap[gap],
        align && {
          start: "items-start",
          end: "items-end",
          center: "items-center",
          baseline: "items-baseline",
          stretch: "items-stretch",
        }[align],
        justify && {
          start: "justify-start",
          end: "justify-end",
          center: "justify-center",
          between: "justify-between",
          around: "justify-around",
          evenly: "justify-evenly",
        }[justify],
        className
      )}
      {...props}
    />
  );
}

// ─── FLOW ────────────────────────────────────────────────────────────────────
const flowSpaceMap: Record<SpacingSize, string> = {
  xs: "var(--spacing-space-1)",
  sm: "var(--spacing-space-2)",
  md: "var(--spacing-space-3)",
  lg: "var(--spacing-space-4)",
  xl: "var(--spacing-space-5)",
  "2xl": "var(--spacing-space-6)",
  none: "0px",
};

interface FlowProps<T extends ElementType = "div"> {
  as?: T;
  size?: SpacingSize;
  className?: string;
  children?: React.ReactNode;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  ref?: React.Ref<any>;
}

export function Flow<T extends ElementType = "div">({
  as,
  size = "md",
  className,
  style,
  ref,
  ...props
}: FlowProps<T> & Omit<ComponentPropsWithoutRef<T>, keyof FlowProps<T>>) {
  const Component = as || "div";
  return (
    <Component
      ref={ref}
      className={clsx("flow", className)}
      style={{
        ...style,
        "--flow-space": flowSpaceMap[size],
      } as React.CSSProperties}
      {...props}
    />
  );
}

// ─── GRID ────────────────────────────────────────────────────────────────────
interface GridProps<T extends ElementType = "div"> {
  as?: T;
  columns?: number | "auto-fit" | "auto-fill";
  minChildWidth?: string;
  gap?: SpacingSize;
  className?: string;
  children?: React.ReactNode;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  ref?: React.Ref<any>;
}

export function Grid<T extends ElementType = "div">({
  as,
  columns,
  minChildWidth,
  gap = "md",
  className,
  style,
  ref,
  ...props
}: GridProps<T> & Omit<ComponentPropsWithoutRef<T>, keyof GridProps<T>>) {
  const Component = as || "div";

  let gridTemplateColumns = undefined;
  if (columns === "auto-fit" && minChildWidth) {
    gridTemplateColumns = `repeat(auto-fit, minmax(${minChildWidth}, 1fr))`;
  } else if (columns === "auto-fill" && minChildWidth) {
    gridTemplateColumns = `repeat(auto-fill, minmax(${minChildWidth}, 1fr))`;
  } else if (typeof columns === "number") {
    gridTemplateColumns = `repeat(${columns}, minmax(0, 1fr))`;
  }

  return (
    <Component
      ref={ref}
      className={clsx("grid", gapMap[gap], className)}
      style={{
        ...style,
        gridTemplateColumns,
      }}
      {...props}
    />
  );
}

// ─── CONTAINER ───────────────────────────────────────────────────────────────
interface ContainerProps<T extends ElementType = "div"> {
  as?: T;
  size?: Exclude<ContainerSize, "none">;
  className?: string;
  children?: React.ReactNode;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  ref?: React.Ref<any>;
}

export function Container<T extends ElementType = "div">({
  as,
  size = "default",
  className,
  ref,
  ...props
}: ContainerProps<T> & Omit<ComponentPropsWithoutRef<T>, keyof ContainerProps<T>>) {
  const Component = as || "div";
  return (
    <Component
      ref={ref}
      className={clsx(
        "w-full mx-auto px-container-padding",
        containerWidthMap[size],
        className
      )}
      {...props}
    />
  );
}

// ─── SECTION ─────────────────────────────────────────────────────────────────
interface SectionProps<T extends ElementType = "section"> {
  as?: T;
  padding?: SectionPadding;
  container?: ContainerSize;
  className?: string;
  children?: React.ReactNode;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  ref?: React.Ref<any>;
}

export function Section<T extends ElementType = "section">({
  as,
  padding = "md",
  container = "default",
  className,
  children,
  ref,
  ...props
}: SectionProps<T> & Omit<ComponentPropsWithoutRef<T>, keyof SectionProps<T>>) {
  const Component = as || "section";

  if (container === "none") {
    return (
      <Component ref={ref} className={clsx(sectionPaddingMap[padding], className)} {...props}>
        {children}
      </Component>
    );
  }

  return (
    <Component ref={ref} className={clsx(sectionPaddingMap[padding], className)} {...props}>
      <Container size={container}>
        {children}
      </Container>
    </Component>
  );
}
