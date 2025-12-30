import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface DeepDiveProps {
  title?: string;
  description?: string;
  children?: ReactNode;
  className?: string;
  variant?: "default" | "editorial" | "minimal";
}

export function DeepDive({
  title,
  description,
  children,
  className,
  variant = "default",
}: DeepDiveProps) {
  const variants = {
    default: "bg-[#FAF8F5] rounded-2xl shadow-[0_8px_24px_rgba(0,0,0,0.08)] p-8",
    editorial: "bg-[#F7F4F0] rounded-3xl shadow-[0_12px_32px_rgba(0,0,0,0.06)] p-12",
    minimal: "bg-white rounded-xl shadow-[0_4px_16px_rgba(0,0,0,0.04)] p-6",
  };

  return (
    <div className={cn(variants[variant], className)}>
      {title && (
        <h2 className="font-[Fraunces] text-2xl md:text-3xl font-bold text-[#2B2B2B] mb-3">
          {title}
        </h2>
      )}
      {description && (
        <p className="font-[Manrope] text-base text-[#2B2B2B]/70 mb-6 leading-relaxed">
          {description}
        </p>
      )}
      {children && (
        <div className="font-[Manrope] text-[15px] text-[#2B2B2B] leading-[1.6]">
          {children}
        </div>
      )}
    </div>
  );
}
