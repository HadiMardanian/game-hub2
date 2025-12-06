import { useEffect, useState, useRef, useCallback } from "react";
import { Helmet } from "react-helmet-async";
import Slide from "@/components/presentation/Slide";
import SlideNavigation from "@/components/presentation/SlideNavigation";
import TitleSlide from "@/components/presentation/slides/TitleSlide";
import IntroSlide from "@/components/presentation/slides/IntroSlide";
import ProblemsSlide from "@/components/presentation/slides/ProblemsSlide";
import SolutionsSlide from "@/components/presentation/slides/SolutionsSlide";
import ComparisonSlide from "@/components/presentation/slides/ComparisonSlide";
import ConclusionSlide from "@/components/presentation/slides/ConclusionSlide";

const slides = [
  { component: TitleSlide, bg: "bg-background" },
  { component: IntroSlide, bg: "bg-background" },
  { component: ProblemsSlide, bg: "bg-gradient-to-br from-background via-destructive/5 to-background" },
  { component: SolutionsSlide, bg: "bg-background" },
  { component: ComparisonSlide, bg: "bg-background" },
  { component: ConclusionSlide, bg: "bg-gradient-to-br from-background via-primary/5 to-background" },
];

const Index = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const isScrolling = useRef(false);

  const navigateToSlide = useCallback((index: number) => {
    if (index < 0 || index >= slides.length) return;
    
    const container = containerRef.current;
    if (!container) return;

    const slideHeight = window.innerHeight;
    container.scrollTo({
      top: index * slideHeight,
      behavior: "smooth"
    });
    setCurrentSlide(index);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown" || e.key === " " || e.key === "PageDown") {
        e.preventDefault();
        navigateToSlide(Math.min(slides.length - 1, currentSlide + 1));
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        navigateToSlide(Math.max(0, currentSlide - 1));
      } else if (e.key === "Home") {
        e.preventDefault();
        navigateToSlide(0);
      } else if (e.key === "End") {
        e.preventDefault();
        navigateToSlide(slides.length - 1);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [currentSlide, navigateToSlide]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleScroll = () => {
      if (isScrolling.current) return;
      
      const slideHeight = window.innerHeight;
      const scrollTop = container.scrollTop;
      const newSlide = Math.round(scrollTop / slideHeight);
      
      if (newSlide !== currentSlide && newSlide >= 0 && newSlide < slides.length) {
        setCurrentSlide(newSlide);
      }
    };

    container.addEventListener("scroll", handleScroll);
    return () => container.removeEventListener("scroll", handleScroll);
  }, [currentSlide]);

  return (
    <>
      <Helmet>
        <title>پروپوزال خدمات بازی | GameHub</title>
        <meta name="description" content="گسترش خدمات بازی‌های رایانه‌ای و تسهیل پرداخت‌های درون‌برنامه‌ای" />
      </Helmet>

      <div 
        ref={containerRef}
        className="h-screen overflow-y-auto snap-y snap-mandatory scroll-smooth"
      >
        {slides.map((slide, index) => {
          const SlideContent = slide.component;
          return (
            <Slide key={index} backgroundGradient={slide.bg}>
              <SlideContent />
            </Slide>
          );
        })}
      </div>

      <SlideNavigation
        currentSlide={currentSlide}
        totalSlides={slides.length}
        onNavigate={navigateToSlide}
      />

      {/* Keyboard Hint */}
      <div className="fixed bottom-6 right-6 z-50 hidden md:flex items-center gap-2 text-xs text-muted-foreground">
        <kbd className="px-2 py-1 rounded bg-muted text-muted-foreground">↑</kbd>
        <kbd className="px-2 py-1 rounded bg-muted text-muted-foreground">↓</kbd>
        <span>برای جابجایی</span>
      </div>
    </>
  );
};

export default Index;
