import { ReactNode } from "react";

interface TestProps {
  children: ReactNode;
  className?: string;
}

export default function Test({ children, className = "" }: TestProps) {
  return (
    <div
      className={`bg-card rounded-3xl p-6 shadow-[0px_8px_24px_rgba(0,0,0,0.08)] ${className}`}
    >
      {children}
    </div>
  );
}
