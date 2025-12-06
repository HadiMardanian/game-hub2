import { Rocket, TrendingUp, Users, Target, Gamepad2 } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle2 } from "lucide-react";

const benefits = [
  { 
    icon: TrendingUp, 
    title: "افزایش فروش", 
    desc: "رشد درآمد با خدمات جامع",
    detail: {
      title: "پیش‌بینی رشد درآمد",
      content: (
        <div className="space-y-4">
          <p>با اجرای این طرح، انتظار می‌رود درآمد مجموعه رشد چشمگیری داشته باشد.</p>
          <div className="space-y-3">
            <div className="p-4 rounded-xl bg-muted">
              <div className="flex justify-between mb-2">
                <span>ماه اول</span>
                <span className="text-primary font-bold">+۲۰٪</span>
              </div>
              <div className="h-2 bg-background rounded-full">
                <div className="h-full w-1/5 bg-primary rounded-full" />
              </div>
            </div>
            <div className="p-4 rounded-xl bg-muted">
              <div className="flex justify-between mb-2">
                <span>سه ماه</span>
                <span className="text-primary font-bold">+۵۰٪</span>
              </div>
              <div className="h-2 bg-background rounded-full">
                <div className="h-full w-1/2 bg-primary rounded-full" />
              </div>
            </div>
            <div className="p-4 rounded-xl bg-primary/10 border border-primary/20">
              <div className="flex justify-between mb-2">
                <span>یک سال</span>
                <span className="text-primary font-bold">+۱۵۰٪</span>
              </div>
              <div className="h-2 bg-background rounded-full">
                <div className="h-full w-full bg-gradient-to-r from-neon-cyan to-neon-purple rounded-full" />
              </div>
            </div>
          </div>
        </div>
      )
    }
  },
  { 
    icon: Users, 
    title: "جذب کاربران", 
    desc: "بهبود تجربه و وفاداری",
    detail: {
      title: "استراتژی جذب و حفظ مشتری",
      content: (
        <div className="space-y-4">
          <p>بهبود تجربه کاربری منجر به افزایش وفاداری مشتریان می‌شود.</p>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-muted text-center">
              <div className="text-3xl font-bold text-gradient">۳x</div>
              <div className="text-sm text-muted-foreground">خرید مجدد</div>
            </div>
            <div className="p-4 rounded-xl bg-muted text-center">
              <div className="text-3xl font-bold text-gradient">۸۵٪</div>
              <div className="text-sm text-muted-foreground">رضایت</div>
            </div>
          </div>
          <ul className="space-y-2">
            {["سیستم امتیازدهی و پاداش", "تخفیف‌های ویژه مشتریان وفادار", "خدمات VIP", "اعلان‌رسانی هوشمند"].map((item, idx) => (
              <li key={idx} className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-primary" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )
    }
  },
  { 
    icon: Target, 
    title: "کاهش بار", 
    desc: "بهینه‌سازی فرآیندها",
    detail: {
      title: "بهینه‌سازی عملیات",
      content: (
        <div className="space-y-4">
          <p>سیستم یکپارچه بار کاری تیم را به شکل چشمگیری کاهش می‌دهد.</p>
          <div className="space-y-3">
            <div className="p-4 rounded-xl bg-destructive/10 border border-destructive/20">
              <div className="flex justify-between items-center">
                <span>زمان پردازش هر سفارش (قبل)</span>
                <span className="font-bold text-destructive">۴۵ دقیقه</span>
              </div>
            </div>
            <div className="p-4 rounded-xl bg-primary/10 border border-primary/20">
              <div className="flex justify-between items-center">
                <span>زمان پردازش هر سفارش (بعد)</span>
                <span className="font-bold text-primary">۵ دقیقه</span>
              </div>
            </div>
          </div>
          <div className="p-4 rounded-xl bg-muted">
            <div className="font-bold mb-2">نتیجه:</div>
            <ul className="text-sm space-y-1 text-muted-foreground">
              <li>• کاهش ۶۰٪ بار کاری</li>
              <li>• امکان پاسخ‌گویی به ۳ برابر سفارش</li>
              <li>• کاهش خطای انسانی</li>
            </ul>
          </div>
        </div>
      )
    }
  },
];

const ConclusionSlide = () => {
  const [expandedBenefit, setExpandedBenefit] = useState<number | null>(null);

  return (
    <div className="text-center">
      {/* Section Number */}
      <div className="flex items-center justify-center gap-4 mb-8">
        <div className="h-px w-24 bg-gradient-to-r from-transparent to-primary/50" />
        <span className="text-7xl font-black text-gradient opacity-50">۰۵</span>
        <div className="h-px w-24 bg-gradient-to-l from-transparent to-primary/50" />
      </div>

      {/* Title */}
      <div className="flex items-center justify-center gap-3 mb-6">
        <Rocket className="w-8 h-8 text-primary" />
        <h2 className="text-4xl md:text-6xl font-bold">
          <span className="text-gradient">نتیجه‌گیری</span>
        </h2>
      </div>

      <p className="text-xl text-foreground/90 max-w-3xl mx-auto mb-12 leading-relaxed">
        اجرای این طرح، مجموعه را به یک <span className="text-primary font-semibold">مرکز کامل خدمات بازی</span> تبدیل می‌کند
        و مسیر رشد پایدار را هموار می‌سازد.
      </p>

      {/* Benefits */}
      <div className="grid md:grid-cols-3 gap-6 mb-12">
        {benefits.map((benefit, index) => (
          <motion.div
            key={index}
            className="p-8 rounded-2xl glass cursor-pointer group"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setExpandedBenefit(index)}
          >
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-neon-cyan/20 to-neon-purple/20 flex items-center justify-center mx-auto mb-4 group-hover:animate-pulse-glow">
              <benefit.icon className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-bold text-foreground mb-2">{benefit.title}</h3>
            <p className="text-muted-foreground">{benefit.desc}</p>
            <div className="text-xs text-primary/50 mt-3 opacity-0 group-hover:opacity-100 transition-opacity">
              کلیک برای جزئیات
            </div>
          </motion.div>
        ))}
      </div>

      {/* CTA */}
      <div className="p-8 rounded-3xl bg-gradient-to-r from-neon-cyan/10 via-neon-purple/10 to-neon-cyan/10 border border-primary/20">
        <div className="flex items-center justify-center gap-4 mb-4">
          <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-neon-cyan to-neon-purple flex items-center justify-center">
            <Gamepad2 className="w-7 h-7 text-primary-foreground" />
          </div>
          <span className="text-3xl font-bold text-foreground">GameHub</span>
        </div>
        <p className="text-lg text-muted-foreground">
          آماده تحول در خدمات گیمینگ هستید؟
        </p>
      </div>

      {/* Expanded Modal */}
      <AnimatePresence>
        {expandedBenefit !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={() => setExpandedBenefit(null)}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-background/80 backdrop-blur-md"
            />

            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-3xl glass border border-primary/20 p-8 text-right"
            >
              <button
                onClick={() => setExpandedBenefit(null)}
                className="absolute top-4 left-4 w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-muted transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-neon-cyan/20 to-neon-purple/20 flex items-center justify-center">
                  {(() => {
                    const Icon = benefits[expandedBenefit].icon;
                    return <Icon className="w-7 h-7 text-primary" />;
                  })()}
                </div>
                <div>
                  <div className="text-xl font-bold">{benefits[expandedBenefit].title}</div>
                  <div className="text-muted-foreground">{benefits[expandedBenefit].desc}</div>
                </div>
              </div>

              <h3 className="text-xl font-bold mb-4">{benefits[expandedBenefit].detail.title}</h3>
              {benefits[expandedBenefit].detail.content}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ConclusionSlide;
