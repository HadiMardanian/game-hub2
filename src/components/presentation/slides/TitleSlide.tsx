import { Gamepad2, Zap } from "lucide-react";
import heroImage from "@/assets/hero-gaming.jpg";

const TitleSlide = () => {
  return (
    <div className="text-center relative">
      {/* Background Image */}
      <div className="absolute inset-0 -z-10">
        <img
          src={heroImage}
          alt="Gaming"
          className="w-full h-full object-cover opacity-20 blur-sm"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/60" />
      </div>

      {/* Badge */}
      <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-primary/10 border border-primary/30 text-sm text-primary mb-12 animate-fade-in">
        <Zap className="w-4 h-4" />
        پروپوزال رسمی
      </div>

      {/* Main Title */}
      <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-8 animate-fade-in [animation-delay:0.2s] [animation-fill-mode:both]">
        <span className="block text-foreground mb-4">گسترش خدمات</span>
        <span className="text-gradient glow-text">بازی‌های رایانه‌ای</span>
      </h1>

      {/* Subtitle */}
      <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-16 animate-fade-in [animation-delay:0.4s] [animation-fill-mode:both]">
        تسهیل پرداخت‌های درون‌برنامه‌ای
      </p>

      {/* Logo */}
      <div className="flex items-center justify-center gap-4 animate-fade-in [animation-delay:0.6s] [animation-fill-mode:both]">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-neon-cyan to-neon-purple flex items-center justify-center">
          <Gamepad2 className="w-8 h-8 text-primary-foreground" />
        </div>
        <span className="text-2xl font-bold text-foreground">GameHub</span>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-neon-cyan/10 rounded-full blur-[100px] animate-float -z-10" />
      <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-neon-purple/10 rounded-full blur-[120px] animate-float [animation-delay:2s] -z-10" />
    </div>
  );
};

export default TitleSlide;
