import * as React from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  badge?: string;
  align?: "left" | "center";
  className?: string;
  tone?: "light" | "dark";
  as?: "h1" | "h2";
}

export function SectionHeading({
  title,
  subtitle,
  badge,
  align = "center",
  className,
  tone = "light",
  as = "h2",
}: SectionHeadingProps) {
  const isDark = tone === "dark";
  const HeadingTag = as;

  return (
    <div
      className={cn(
        "mb-10 md:mb-14",
        align === "center" && "text-center",
        className
      )}
    >
      {badge && (
        <span
          className={cn(
            "inline-flex items-center gap-2 mb-3.5 px-4 py-1.5 rounded-full text-xs sm:text-[13px] font-bold tracking-wide uppercase border shadow-2xs",
            isDark
              ? "bg-white/10 border-white/20 text-diya-200"
              : "bg-sage-100/90 border-forest-300/60 text-forest-800"
          )}
        >
          <span
            className={cn(
              "w-1.5 h-1.5 rounded-full",
              isDark ? "bg-diya-300" : "bg-forest-600"
            )}
            aria-hidden="true"
          />
          {badge}
        </span>
      )}
      <HeadingTag
        className={cn(
          as === "h1"
            ? "text-4xl sm:text-5xl lg:text-[3.15rem] font-bold font-heading leading-[1.12] tracking-tight"
            : "text-3xl sm:text-4xl lg:text-[2.75rem] font-bold font-heading leading-[1.16] tracking-tight",
          isDark ? "text-white" : "text-forest-950",
          align === "center" && "max-w-3xl mx-auto"
        )}
      >
        {title}
      </HeadingTag>
      {subtitle && (
        <p
          className={cn(
            "mt-3.5 text-base sm:text-[1.0625rem] font-medium leading-relaxed",
            isDark ? "text-forest-100/90" : "text-warm-600",
            align === "center" && "max-w-2xl mx-auto"
          )}
        >
          {subtitle}
        </p>
      )}
      <div
        className={cn(
          "mt-5 flex items-center gap-2",
          align === "center" ? "justify-center" : "justify-start"
        )}
      >
        <span
          className={cn(
            "h-[3px] w-11 rounded-full",
            isDark ? "bg-diya-400" : "bg-forest-700"
          )}
        />
        <span
          className={cn(
            "h-[3px] w-4 rounded-full",
            isDark ? "bg-forest-300" : "bg-diya-500"
          )}
        />
        <span
          className={cn(
            "h-[3px] w-2 rounded-full",
            isDark ? "bg-white/40" : "bg-forest-300"
          )}
        />
      </div>
    </div>
  );
}
