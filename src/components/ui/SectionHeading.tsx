import React from "react";

interface SectionHeadingProps {
  kicker?: string;
  title: string;
  highlight?: string;
  description?: string;
  align?: "center" | "left";
  theme?: "light" | "dark";
}

export default function SectionHeading({
  kicker,
  title,
  highlight,
  description,
  align = "center",
  theme = "light",
}: SectionHeadingProps) {
  const isLight = theme === "light";
  const alignClasses =
    align === "left" ? "items-start text-left" : "items-center text-center";

  return (
    <div className={`flex flex-col ${alignClasses} mb-12 md:mb-14`}>
      {kicker && (
        <p
          className={`font-heading text-xs sm:text-sm font-bold uppercase tracking-[0.18em] mb-2.5 ${
            isLight ? "text-[#1D63D8]" : "text-[#FFD43B]"
          }`}
        >
          {kicker}
        </p>
      )}

      <h2
        className={`font-display tracking-wide text-3xl sm:text-4xl md:text-5xl leading-[1.12] ${
          isLight ? "text-[#111C33]" : "text-white coc-stroke-dark"
        }`}
      >
        {title}{" "}
        {highlight && (
          <span className={isLight ? "text-[#D97706]" : "text-[#FFE047]"}>
            {highlight}
          </span>
        )}
      </h2>

      {description && (
        <p
          className={`mt-4 max-w-2xl text-base sm:text-[17px] leading-relaxed ${
            isLight ? "text-slate-600" : "text-slate-300"
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
