import Link from "next/link";
import Image from "next/image";
import type { ComponentProps, ReactNode } from "react";

type ButtonStyle = "primary" | "outline" | "onDark";

const buttonStyles: Record<ButtonStyle, string> = {
  primary: "bg-amber text-ink hover:bg-amber-dark hover:text-white",
  outline:
    "border-2 border-forest-700 bg-white text-forest-700 hover:bg-green-100",
  onDark: "border-2 border-white text-white hover:bg-white/10",
};

export function buttonClass(style: ButtonStyle = "primary") {
  return `inline-flex min-h-11 items-center justify-center rounded-lg px-6 py-3 text-base font-bold transition-colors duration-200 ${buttonStyles[style]}`;
}

export function ButtonLink({
  variant = "primary",
  className = "",
  ...props
}: ComponentProps<typeof Link> & { variant?: ButtonStyle }) {
  return <Link {...props} className={`${buttonClass(variant)} ${className}`} />;
}

export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-[1200px] px-5 sm:px-8 ${className}`}>
      {children}
    </div>
  );
}

export function Eyebrow({
  children,
  className = "text-amber-text",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <p className={`text-sm font-bold uppercase tracking-[0.08em] ${className}`}>
      {children}
    </p>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  as: Tag = "h2",
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  as?: "h1" | "h2";
}) {
  return (
    <div className="flex max-w-3xl flex-col gap-3">
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <Tag className="font-serif text-4xl font-medium leading-tight text-forest-700 sm:text-[44px]">
        {title}
      </Tag>
      {intro && <p className="text-lg leading-relaxed text-muted">{intro}</p>}
    </div>
  );
}

/**
 * Shows a real photo when `src` is set, otherwise a labelled placeholder
 * so it's obvious which photos still need to be supplied.
 */
export function Photo({
  src,
  alt,
  tone = "green",
  className = "",
  priority = false,
}: {
  src?: string;
  alt: string;
  tone?: "green" | "savanna" | "rainforest" | "dark";
  className?: string;
  priority?: boolean;
}) {
  const tones = {
    green: "bg-green-100 text-muted",
    savanna: "bg-savanna text-muted",
    rainforest: "bg-rainforest text-muted",
    dark: "bg-forest-600 text-on-dark border-2 border-dashed border-border-strong",
  };
  if (src) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <Image
          src={src}
          alt={alt}
          fill
          priority={priority}
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
    );
  }
  return (
    <div
      role="img"
      aria-label={`Photo placeholder: ${alt}`}
      className={`flex items-end p-4 text-sm ${tones[tone]} ${className}`}
    >
      [Photo: {alt}]
    </div>
  );
}
