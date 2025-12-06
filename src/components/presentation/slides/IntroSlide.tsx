import { Sparkles, TrendingUp, Users, Target } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

const stats = [
  { 
    icon: Users, 
    title: "جامعه گیمرها", 
    value: "+۱۰M",
    detail: {
      title: "رشد جامعه گیمرها در ایران",
      content: (
        <div className="space-y-4">
          <p>جامعه گیمرهای ایرانی در سال‌های اخیر رشد چشمگیری داشته است.</p>
          <div className="space-y-3">
            <div className="p-4 rounded-xl bg-muted">
              <div className="flex justify-between mb-2">
                <span>۱۴۰۰</span>
                <span className="text-muted-foreground">۵ میلیون</span>
              </div>
              <div className="h-2 bg-background rounded-full"><div className="h-full w-1/2 bg-primary rounded-full" /></div>
            </div>
            <div className="p-4 rounded-xl bg-muted">
              <div className="flex justify-between mb-2">
                <span>۱۴۰۲</span>
                <span className="text-muted-foreground">۸ میلیون</span>
              </div>
              <div className="h-2 bg-background rounded-full"><div className="h-full w-3/4 bg-primary rounded-full" /></div>
            </div>
            <div className="p-4 rounded-xl bg-primary/10 border border-primary/20">
              <div className="flex justify-between mb-2">
                <span>۱۴۰۳</span>
                <span className="text-primary font-bold">+۱۰ میلیون</span>
              </div>
              <div className="h-2 bg-background rounded-full"><div className="h-full w-full bg-gradient-to-r from-neon-cyan to-neon-purple rounded-full" /></div>
            </div>
          </div>
        </div>
      )
    }
  },
  { 
    icon: TrendingUp, 
    title: "رشد سالانه", 
    value: "۴۵%",
    detail: {
      title: "نرخ رشد صنعت گیمینگ",
      content: (
        <div className="space-y-4">
          <p>صنعت گیمینگ ایران یکی از سریع‌ترین رشدها را در منطقه دارد.</p>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-muted text-center">
              <div className="text-3xl font-bold text-gradient">۴۵٪</div>
              <div className="text-sm text-muted-foreground">رشد سالانه</div>
            </div>
            <div className="p-4 rounded-xl bg-muted text-center">
              <div className="text-3xl font-bold text-gradient">۲.۵x</div>
              <div className="text-sm text-muted-foreground">رشد ۳ ساله</div>
            </div>
          </div>
          <ul className="space-y-2 text-muted-foreground">
            <li>• افزایش دسترسی به اینترنت پرسرعت</li>
            <li>• گسترش موبایل گیمینگ</li>
            <li>• رشد e-Sports</li>
          </ul>
        </div>
      )
    }
  },
  { 
    icon: Target, 
    title: "بازار هدف", 
    value: "جهانی",
    detail: {
      title: "دسترسی به بازار جهانی",
      content: (
        <div className="space-y-4">
          <p>گیمرهای ایرانی به دنبال دسترسی به بازار جهانی بازی‌ها هستند.</p>
          <div className="space-y-3">
            {[
              { region: "آمریکای شمالی", percent: 35 },
              { region: "اروپا", percent: 30 },
              { region: "ترکیه", percent: 20 },
              { region: "سایر", percent: 15 },
            ].map((item, idx) => (
              <div key={idx} className="p-3 rounded-lg bg-muted">
                <div className="flex justify-between mb-2">
                  <span>{item.region}</span>
                  <span className="text-primary">{item.percent}٪</span>
                </div>
                <div className="h-2 bg-background rounded-full">
                  <div 
                    className="h-full bg-gradient-to-r from-neon-cyan to-neon-purple rounded-full" 
                    style={{ width: `${item.percent}%` }} 
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )
    }
  },
  { 
    icon: Sparkles, 
    title: "فرصت رشد", 
    value: "بالا",
    detail: {
      title: "فرصت‌های رشد در بازار",
      content: (
        <div className="space-y-4">
          <p>بازار خدمات گیمینگ ایران پتانسیل بالایی برای رشد دارد.</p>
          <div className="space-y-3">
            <div className="p-4 rounded-xl bg-primary/10 border border-primary/20">
              <div className="font-bold mb-2">🎯 فرصت‌های کلیدی:</div>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• نبود رقیب قدرتمند داخلی</li>
                <li>• تقاضای بالای کاربران</li>
                <li>• امکان گسترش سریع</li>
              </ul>
            </div>
            <div className="p-4 rounded-xl bg-muted">
              <div className="font-bold mb-2">📈 پیش‌بینی ۳ ساله:</div>
              <div className="text-2xl font-bold text-gradient">۳x رشد درآمد</div>
            </div>
          </div>
        </div>
      )
    }
  },
];

const IntroSlide = () => {
  const [expandedStat, setExpandedStat] = useState<number | null>(null);

  return (
    <div>
      {/* Section Number */}
      <div className="flex items-center gap-4 mb-8">
        <span className="text-7xl font-black text-gradient opacity-50">۰۱</span>
        <div className="h-px flex-1 bg-gradient-to-l from-transparent via-primary/50 to-transparent" />
      </div>

      {/* Title */}
      <h2 className="text-4xl md:text-6xl font-bold mb-8">
        <span className="text-gradient">مقدمه</span>
      </h2>

      {/* Content */}
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="text-xl text-foreground/90 leading-relaxed mb-8">
            رشد سریع جامعه گیمرها و افزایش نیاز به خدمات پرداخت و خریدهای درون‌برنامه‌ای، 
            ضرورت ایجاد یک ساختار <span className="text-primary font-semibold">منسجم، سریع و قابل اعتماد</span> را آشکار کرده است.
          </p>
          
          <blockquote className="border-r-4 border-primary pr-6 text-lg text-muted-foreground italic">
            «کاربران امروز به خدماتی نیاز دارند که بدون پیچیدگی فنی، امکان خرید امن و فوری را فراهم کند.»
          </blockquote>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {stats.map((item, index) => (
            <motion.div 
              key={index} 
              className="p-6 rounded-2xl glass text-center cursor-pointer hover:bg-card/80 transition-colors group"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setExpandedStat(index)}
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-3 group-hover:animate-pulse-glow">
                <item.icon className="w-6 h-6 text-primary" />
              </div>
              <div className="text-2xl font-bold text-gradient mb-1">{item.value}</div>
              <div className="text-sm text-muted-foreground">{item.title}</div>
              <div className="text-xs text-primary/50 mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
                کلیک برای جزئیات
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Expanded Modal */}
      <AnimatePresence>
        {expandedStat !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={() => setExpandedStat(null)}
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
              className="relative w-full max-w-lg rounded-3xl glass border border-primary/20 p-8"
            >
              <button
                onClick={() => setExpandedStat(null)}
                className="absolute top-4 left-4 w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-muted transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center">
                  {(() => {
                    const Icon = stats[expandedStat].icon;
                    return <Icon className="w-7 h-7 text-primary" />;
                  })()}
                </div>
                <div>
                  <div className="text-3xl font-bold text-gradient">{stats[expandedStat].value}</div>
                  <div className="text-muted-foreground">{stats[expandedStat].title}</div>
                </div>
              </div>

              <h3 className="text-xl font-bold mb-4">{stats[expandedStat].detail.title}</h3>
              {stats[expandedStat].detail.content}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default IntroSlide;
