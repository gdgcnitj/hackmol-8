"use client";

import React from "react";

interface ClashButtonProps {
  children: React.ReactNode;
  variant?: "gold" | "dark" | "light";
  size?: "sm" | "md" | "lg";
  href?: string;
  external?: boolean;
  onClick?: () => void;
  className?: string;
  ariaLabel?: string;
  type?: "button" | "submit";
}

export default function ClashButton({
  children,
  variant = "gold",
  size = "md",
  href,
  external = false,
  onClick,
  className = "",
  ariaLabel,
  type = "button",
}: ClashButtonProps) {
  const sizeClass = {
    sm: "px-4 py-2 text-xs tracking-wide",
    md: "px-6 py-3 text-sm tracking-wide",
    lg: "px-8 py-3.5 text-base tracking-wide",
  }[size];

  const variantClass = {
    gold: "coc-btn-gold",
    dark: "coc-btn-dark",
    light: "coc-btn-light",
  }[variant];

  const combined = `coc-btn ${variantClass} ${sizeClass} ${className}`;

  if (href) {
    return (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className={combined}
        aria-label={ariaLabel}
        onClick={onClick}
      >
        <span className="coc-btn-sheen" aria-hidden="true" />
        <span className="relative z-10 inline-flex items-center justify-center gap-2">
          {children}
        </span>
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={combined}
      aria-label={ariaLabel}
    >
      <span className="coc-btn-sheen" aria-hidden="true" />
      <span className="relative z-10 inline-flex items-center justify-center gap-2">
        {children}
      </span>
    </button>
  );
}
