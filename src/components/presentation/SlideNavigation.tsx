import { ChevronUp, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface SlideNavigationProps {
  currentSlide: number;
  totalSlides: number;
  onNavigate: (index: number) => void;
}

const slideLabels = [
  "عنوان",
  "مقدمه", 
  "مشکلات",
  "راه‌حل",
  "مقایسه",
  "نتیجه‌گیری"
];

const SlideNavigation = ({ currentSlide, totalSlides, onNavigate }: SlideNavigationProps) => {
  return (
    <div className="fixed left-6 top-1/2 -translate-y-1/2 z-50 flex flex-col items-center gap-4">
      {/* Up Arrow */}
      <button
        onClick={() => onNavigate(Math.max(0, currentSlide - 1))}
        disabled={currentSlide === 0}
        className={cn(
          "w-10 h-10 rounded-full glass flex items-center justify-center transition-all",
          currentSlide === 0 ? "opacity-30 cursor-not-allowed" : "hover:bg-primary/20 hover:scale-110"
        )}
      >
        <ChevronUp className="w-5 h-5 text-foreground" />
      </button>

      {/* Slide Indicators */}
      <div className="flex flex-col gap-3 py-4">
        {Array.from({ length: totalSlides }).map((_, index) => (
          <button
            key={index}
            onClick={() => onNavigate(index)}
            className="group relative flex items-center"
          >
            <div
              className={cn(
                "w-3 h-3 rounded-full transition-all duration-300",
                currentSlide === index
                  ? "bg-primary scale-125 shadow-[0_0_10px_hsl(var(--primary))]"
                  : "bg-muted hover:bg-primary/50"
              )}
            />
            {/* Tooltip */}
            <span className="absolute right-6 px-3 py-1 rounded bg-card text-xs text-foreground opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-border">
              {slideLabels[index]}
            </span>
          </button>
        ))}
      </div>

      {/* Down Arrow */}
      <button
        onClick={() => onNavigate(Math.min(totalSlides - 1, currentSlide + 1))}
        disabled={currentSlide === totalSlides - 1}
        className={cn(
          "w-10 h-10 rounded-full glass flex items-center justify-center transition-all",
          currentSlide === totalSlides - 1 ? "opacity-30 cursor-not-allowed" : "hover:bg-primary/20 hover:scale-110"
        )}
      >
        <ChevronDown className="w-5 h-5 text-foreground" />
      </button>

      {/* Slide Counter */}
      <div className="text-xs text-muted-foreground font-mono mt-2">
        {currentSlide + 1}/{totalSlides}
      </div>
    </div>
  );
};

export default SlideNavigation;
