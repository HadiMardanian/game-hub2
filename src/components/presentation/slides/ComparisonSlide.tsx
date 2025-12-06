import { Check, X, TrendingUp, ChevronDown } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const comparisons = [
  { 
    factor: "سرعت تحویل", 
    current: "متوسط", 
    proposed: "سریع", 
    result: "بهبود قابل توجه",
    details: "تحویل از ۴۸ ساعت به کمتر از ۱ ساعت کاهش می‌یابد. سیستم نیمه‌خودکار امکان پردازش سریع سفارشات را فراهم می‌کند."
  },
  { 
    factor: "به‌روزرسانی قیمت", 
    current: "دستی", 
    proposed: "مستمر", 
    result: "کاهش خطا",
    details: "سیستم به‌روزرسانی خودکار قیمت‌ها بر اساس نرخ ارز لحظه‌ای. کاهش ۹۵٪ خطاهای قیمت‌گذاری."
  },
  { 
    factor: "بار عملیاتی", 
    current: "بالا", 
    proposed: "بهینه", 
    result: "کاهش فشار",
    details: "کاهش ۶۰٪ بار کاری تیم پشتیبانی با سیستم یکپارچه. امکان پاسخ‌گویی به تعداد بیشتری از مشتریان."
  },
  { 
    factor: "تنوع خدمات", 
    current: "محدود", 
    proposed: "جامع", 
    result: "جذب بیشتر",
    details: "ارائه +۵۰ سرویس مختلف در یک پلتفرم واحد. پوشش کامل نیازهای گیمرها از خرید بازی تا سرویس‌های فنی."
  },
  { 
    factor: "رضایت کاربر", 
    current: "متوسط", 
    proposed: "بالا", 
    result: "وفاداری",
    details: "افزایش NPS از ۴۵ به ۸۵. کاهش شکایات ۷۰٪ و افزایش خرید مجدد ۳ برابر."
  },
];

const ComparisonSlide = () => {
  const [expandedRow, setExpandedRow] = useState<number | null>(null);

  return (
    <div>
      {/* Section Number */}
      <div className="flex items-center gap-4 mb-8">
        <span className="text-7xl font-black text-gradient opacity-50">۰۴</span>
        <div className="h-px flex-1 bg-gradient-to-l from-transparent via-primary/50 to-transparent" />
      </div>

      {/* Title */}
      <div className="flex items-center gap-3 mb-4">
        <TrendingUp className="w-8 h-8 text-primary" />
        <h2 className="text-4xl md:text-6xl font-bold">
          جدول <span className="text-gradient">مقایسه</span>
        </h2>
      </div>
      <p className="text-xl text-muted-foreground mb-8">
        روی هر ردیف کلیک کنید تا توضیحات بیشتر ببینید
      </p>

      {/* Interactive Table */}
      <div className="space-y-3">
        {/* Header */}
        <div className="grid grid-cols-4 gap-4 px-6 py-3 text-sm font-semibold text-muted-foreground">
          <div>شاخص</div>
          <div className="flex items-center gap-2 text-destructive">
            <X className="w-4 h-4" /> فعلی
          </div>
          <div className="flex items-center gap-2 text-primary">
            <Check className="w-4 h-4" /> پیشنهادی
          </div>
          <div className="text-neon-cyan">نتیجه</div>
        </div>

        {/* Rows */}
        {comparisons.map((row, index) => (
          <motion.div
            key={index}
            className="rounded-2xl glass overflow-hidden cursor-pointer"
            onClick={() => setExpandedRow(expandedRow === index ? null : index)}
            whileHover={{ scale: 1.01 }}
          >
            <div className="grid grid-cols-4 gap-4 px-6 py-4 items-center">
              <div className="font-medium flex items-center gap-2">
                {row.factor}
                <motion.div
                  animate={{ rotate: expandedRow === index ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ChevronDown className="w-4 h-4 text-muted-foreground" />
                </motion.div>
              </div>
              <div className="text-muted-foreground">{row.current}</div>
              <div className="text-foreground">{row.proposed}</div>
              <div>
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm">
                  <Check className="w-3 h-3" />
                  {row.result}
                </span>
              </div>
            </div>

            <AnimatePresence>
              {expandedRow === index && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-4 pt-0">
                    <div className="p-4 rounded-xl bg-primary/5 border border-primary/10">
                      <p className="text-foreground/80 leading-relaxed">{row.details}</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ComparisonSlide;
