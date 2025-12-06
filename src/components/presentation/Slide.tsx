import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface SlideProps {
  children: ReactNode;
  className?: string;
  backgroundGradient?: string;
}

const Slide = ({ children, className, backgroundGradient }: SlideProps) => {
  return (
    <div
      className={cn(
        "min-h-screen w-full flex items-center justify-center relative overflow-hidden snap-start snap-always",
        className
      )}
    >
      {/* Background */}
      <div className={cn(
        "absolute inset-0",
        backgroundGradient || "bg-background"
      )} />
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 grid-pattern opacity-10" />
      
      {/* Content */}
      <div className="relative z-10 w-full max-w-6xl mx-auto px-8 md:px-16 py-16">
        {children}
      </div>
    </div>
  );
};

export default Slide;
