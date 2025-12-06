import { AlertTriangle, Globe, Clock, DollarSign, HelpCircle, Layers } from "lucide-react";
import ExpandableCard from "../ExpandableCard";

const problems = [
  { 
    icon: Globe, 
    title: "پیچیدگی خرید", 
    subtitle: "محدودیت ریجن و پرداخت",
    expandedContent: (
      <div className="space-y-4">
        <p>خرید مستقیم بازی‌ها به دلیل تفاوت ریجن‌ها و محدودیت‌های پرداخت بین‌المللی بسیار دشوار است.</p>
        <h4 className="font-bold text-lg mt-4">مشکلات اصلی:</h4>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>عدم پشتیبانی از کارت‌های بانکی ایرانی</li>
          <li>نیاز به VPN و تغییر IP</li>
          <li>ریسک بلاک شدن اکانت</li>
          <li>قیمت‌گذاری متفاوت در ریجن‌های مختلف</li>
          <li>محدودیت در دسترسی به برخی بازی‌ها</li>
        </ul>
        <div className="p-4 rounded-xl bg-destructive/10 border border-destructive/20 mt-4">
          <p className="text-sm text-destructive">⚠️ بیش از ۷۰٪ کاربران به دلیل این پیچیدگی‌ها از خرید منصرف می‌شوند.</p>
        </div>
      </div>
    )
  },
  { 
    icon: HelpCircle, 
    title: "عدم آشنایی", 
    subtitle: "ساخت حساب بین‌المللی",
    expandedContent: (
      <div className="space-y-4">
        <p>بسیاری از کاربران با فرآیند ساخت حساب‌های بین‌المللی و نحوه استفاده از گیفت کارت‌ها آشنا نیستند.</p>
        <h4 className="font-bold text-lg mt-4">چالش‌های کاربران:</h4>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>نحوه تغییر ریجن اکانت PSN/Xbox</li>
          <li>ساخت حساب Steam با ریجن مناسب</li>
          <li>ریدیم کردن گیفت کارت‌ها</li>
          <li>تنظیمات پرداخت و والت</li>
          <li>مدیریت چند اکانت همزمان</li>
        </ul>
        <div className="p-4 rounded-xl bg-primary/10 border border-primary/20 mt-4">
          <p className="text-sm text-primary">💡 راه‌حل: ارائه آموزش‌های تصویری و پشتیبانی مستقیم</p>
        </div>
      </div>
    )
  },
  { 
    icon: Clock, 
    title: "تأخیر تأمین", 
    subtitle: "کندی در تحویل آیتم‌ها",
    expandedContent: (
      <div className="space-y-4">
        <p>نیاز فوری به آیتم‌ها و ارزهای درون‌برنامه‌ای همراه با تأخیر یا نبود مرجع معتبر.</p>
        <h4 className="font-bold text-lg mt-4">تاثیرات منفی:</h4>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>از دست رفتن ایونت‌های محدود زمانی</li>
          <li>عدم امکان خرید Battle Pass در زمان مناسب</li>
          <li>تأخیر در دریافت آیتم‌های سیزنال</li>
          <li>نارضایتی از تجربه بازی</li>
        </ul>
        <div className="grid grid-cols-2 gap-4 mt-4">
          <div className="p-3 rounded-lg bg-muted text-center">
            <div className="text-2xl font-bold text-destructive">۴۸ ساعت</div>
            <div className="text-xs text-muted-foreground">میانگین زمان تحویل فعلی</div>
          </div>
          <div className="p-3 rounded-lg bg-primary/10 text-center">
            <div className="text-2xl font-bold text-primary">۱ ساعت</div>
            <div className="text-xs text-muted-foreground">هدف زمان تحویل</div>
          </div>
        </div>
      </div>
    )
  },
  { 
    icon: Layers, 
    title: "پراکندگی", 
    subtitle: "درخواست‌ها در چند بخش",
    expandedContent: (
      <div className="space-y-4">
        <p>کندی فرآیند پاسخ‌گویی و تأمین به دلیل پراکندگی درخواست‌ها در چند بخش مختلف.</p>
        <h4 className="font-bold text-lg mt-4">وضعیت فعلی:</h4>
        <div className="space-y-3">
          <div className="flex items-center gap-3 p-3 rounded-lg bg-muted">
            <span className="w-8 h-8 rounded bg-destructive/20 flex items-center justify-center text-destructive">۱</span>
            <span>درخواست از طریق تلگرام</span>
          </div>
          <div className="flex items-center gap-3 p-3 rounded-lg bg-muted">
            <span className="w-8 h-8 rounded bg-destructive/20 flex items-center justify-center text-destructive">۲</span>
            <span>پیگیری در واتساپ</span>
          </div>
          <div className="flex items-center gap-3 p-3 rounded-lg bg-muted">
            <span className="w-8 h-8 rounded bg-destructive/20 flex items-center justify-center text-destructive">۳</span>
            <span>پرداخت جداگانه</span>
          </div>
        </div>
        <p className="text-sm text-muted-foreground mt-4">این پراکندگی باعث اتلاف وقت و افزایش خطا می‌شود.</p>
      </div>
    )
  },
  { 
    icon: DollarSign, 
    title: "نوسان قیمت", 
    subtitle: "عدم به‌روزرسانی",
    expandedContent: (
      <div className="space-y-4">
        <p>به‌روز نبودن قیمت‌ها به علت نوسانات ارزی باعث مشکلات متعددی می‌شود.</p>
        <h4 className="font-bold text-lg mt-4">پیامدها:</h4>
        <ul className="list-disc list-inside space-y-2 text-muted-foreground">
          <li>ضرر مالی برای فروشنده یا خریدار</li>
          <li>نارضایتی مشتریان از تغییر قیمت</li>
          <li>عدم اعتماد به قیمت‌های اعلامی</li>
          <li>نیاز به تماس تلفنی برای استعلام قیمت</li>
        </ul>
        <div className="p-4 rounded-xl bg-muted mt-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm">نوسان هفتگی دلار:</span>
            <span className="font-bold text-destructive">±۱۵٪</span>
          </div>
          <div className="h-2 bg-background rounded-full overflow-hidden">
            <div className="h-full w-3/4 bg-gradient-to-r from-neon-cyan to-destructive rounded-full" />
          </div>
        </div>
      </div>
    )
  },
  { 
    icon: AlertTriangle, 
    title: "نبود یکپارچگی", 
    subtitle: "عدم پوشش کامل",
    expandedContent: (
      <div className="space-y-4">
        <p>نبود سرویس یکپارچه که همه نیازهای کاربر را در یک نقطه پوشش دهد.</p>
        <h4 className="font-bold text-lg mt-4">نیازهای پراکنده:</h4>
        <div className="grid grid-cols-2 gap-3">
          {["خرید بازی", "گیفت کارت", "ارز درون‌بازی", "آیتم‌ها", "VPN/Ping", "پشتیبانی"].map((item, idx) => (
            <div key={idx} className="p-3 rounded-lg bg-muted text-center text-sm">
              {item}
            </div>
          ))}
        </div>
        <div className="p-4 rounded-xl bg-primary/10 border border-primary/20 mt-4">
          <p className="text-sm text-primary">🎯 هدف: یک پلتفرم برای تمام این نیازها</p>
        </div>
      </div>
    )
  },
];

const ProblemsSlide = () => {
  return (
    <div>
      {/* Section Number */}
      <div className="flex items-center gap-4 mb-8">
        <span className="text-7xl font-black text-destructive/50">۰۲</span>
        <div className="h-px flex-1 bg-gradient-to-l from-transparent via-destructive/50 to-transparent" />
      </div>

      {/* Title */}
      <h2 className="text-4xl md:text-6xl font-bold mb-4">
        شرح <span className="text-destructive">مشکلات</span>
      </h2>
      <p className="text-xl text-muted-foreground mb-8">
        روی هر کارت کلیک کنید تا جزئیات بیشتر ببینید
      </p>

      {/* Problems Grid */}
      <div className="grid md:grid-cols-3 gap-6">
        {problems.map((problem, index) => (
          <ExpandableCard
            key={index}
            icon={problem.icon}
            title={problem.title}
            subtitle={problem.subtitle}
            expandedContent={problem.expandedContent}
            variant="destructive"
          />
        ))}
      </div>
    </div>
  );
};

export default ProblemsSlide;
