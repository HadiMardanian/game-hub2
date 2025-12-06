import { Gamepad2, CreditCard, Coins, Package, Wifi, Headphones, CheckCircle2 } from "lucide-react";
import ExpandableCard from "../ExpandableCard";

const solutions = [
  { 
    icon: Gamepad2, 
    title: "فروش بازی", 
    subtitle: "بازی‌های جدید و پرطرفدار",
    tags: ["PC", "PlayStation", "Xbox", "Nintendo"],
    expandedContent: (
      <div className="space-y-4">
        <p>فروش بازی‌های جدید و پرطرفدار روی تمامی پلتفرم‌ها با قیمت رقابتی.</p>
        
        <h4 className="font-bold text-lg mt-4">پلتفرم‌های پشتیبانی:</h4>
        <div className="grid grid-cols-2 gap-3">
          <div className="p-4 rounded-xl bg-muted">
            <div className="font-bold mb-1">🖥️ PC</div>
            <p className="text-sm text-muted-foreground">Steam, Epic, GOG, Origin, Uplay</p>
          </div>
          <div className="p-4 rounded-xl bg-muted">
            <div className="font-bold mb-1">🎮 PlayStation</div>
            <p className="text-sm text-muted-foreground">PS4, PS5, PS VR</p>
          </div>
          <div className="p-4 rounded-xl bg-muted">
            <div className="font-bold mb-1">🟢 Xbox</div>
            <p className="text-sm text-muted-foreground">Xbox One, Series X/S</p>
          </div>
          <div className="p-4 rounded-xl bg-muted">
            <div className="font-bold mb-1">🔴 Nintendo</div>
            <p className="text-sm text-muted-foreground">Switch, Switch OLED</p>
          </div>
        </div>

        <h4 className="font-bold text-lg mt-4">مزایا:</h4>
        <ul className="space-y-2">
          {["تحویل فوری کد بازی", "گارانتی اصالت", "پشتیبانی نصب", "قیمت رقابتی"].map((item, idx) => (
            <li key={idx} className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-primary" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    )
  },
  { 
    icon: CreditCard, 
    title: "گیفت کارت", 
    subtitle: "مجموعه کامل گیفت کارت‌ها",
    tags: ["Steam", "PSN", "Xbox", "Apple", "Google Play"],
    expandedContent: (
      <div className="space-y-4">
        <p>ارائه مجموعه کامل گیفت کارت‌های معتبر با تحویل آنی.</p>
        
        <h4 className="font-bold text-lg mt-4">انواع گیفت کارت:</h4>
        <div className="space-y-3">
          {[
            { name: "Steam Wallet", desc: "$5 تا $100", color: "from-blue-500/20" },
            { name: "PlayStation Store", desc: "US, UK, TR", color: "from-blue-600/20" },
            { name: "Xbox Live", desc: "Game Pass, Gold", color: "from-green-500/20" },
            { name: "Apple iTunes", desc: "US, AE, TR", color: "from-gray-400/20" },
            { name: "Google Play", desc: "US, DE, TR", color: "from-green-400/20" },
          ].map((card, idx) => (
            <div key={idx} className={`p-3 rounded-lg bg-gradient-to-r ${card.color} to-transparent flex justify-between items-center`}>
              <span className="font-medium">{card.name}</span>
              <span className="text-sm text-muted-foreground">{card.desc}</span>
            </div>
          ))}
        </div>

        <div className="p-4 rounded-xl bg-primary/10 border border-primary/20 mt-4">
          <p className="text-sm text-primary">⚡ تحویل کد در کمتر از ۵ دقیقه</p>
        </div>
      </div>
    )
  },
  { 
    icon: Coins, 
    title: "ارز درون‌بازی", 
    subtitle: "UC, CP, VP و موارد مشابه",
    tags: ["UC", "CP", "VP", "V-Bucks", "Robux"],
    expandedContent: (
      <div className="space-y-4">
        <p>فروش ارزهای درون‌برنامه‌ای برای محبوب‌ترین بازی‌ها.</p>
        
        <h4 className="font-bold text-lg mt-4">بازی‌های پشتیبانی شده:</h4>
        <div className="grid grid-cols-2 gap-3">
          {[
            { game: "PUBG Mobile", currency: "UC" },
            { game: "Call of Duty", currency: "CP" },
            { game: "Valorant", currency: "VP" },
            { game: "Fortnite", currency: "V-Bucks" },
            { game: "Roblox", currency: "Robux" },
            { game: "Free Fire", currency: "Diamond" },
          ].map((item, idx) => (
            <div key={idx} className="p-3 rounded-lg bg-muted flex justify-between">
              <span>{item.game}</span>
              <span className="text-primary font-bold">{item.currency}</span>
            </div>
          ))}
        </div>

        <h4 className="font-bold text-lg mt-4">روش‌های شارژ:</h4>
        <ul className="space-y-2 text-muted-foreground">
          <li>• شارژ مستقیم با ID بازی</li>
          <li>• ارسال کد ریدیم</li>
          <li>• لاگین به اکانت (در صورت نیاز)</li>
        </ul>
      </div>
    )
  },
  { 
    icon: Package, 
    title: "آیتم‌ها و بسته‌ها", 
    subtitle: "اسکین، باکس و Premium Pass",
    tags: ["اسکین", "باکس", "Battle Pass", "Bundle"],
    expandedContent: (
      <div className="space-y-4">
        <p>تهیه آیتم‌ها و بسته‌های درون بازی مثل اسکین‌ها، باکس‌ها و Premium Passها.</p>
        
        <h4 className="font-bold text-lg mt-4">انواع آیتم‌ها:</h4>
        <div className="space-y-3">
          <div className="p-4 rounded-xl bg-gradient-to-r from-purple-500/10 to-transparent">
            <div className="font-bold mb-1">🎨 اسکین‌ها</div>
            <p className="text-sm text-muted-foreground">اسکین کاراکتر، اسلحه، وسیله نقلیه</p>
          </div>
          <div className="p-4 rounded-xl bg-gradient-to-r from-yellow-500/10 to-transparent">
            <div className="font-bold mb-1">📦 باکس و کریت</div>
            <p className="text-sm text-muted-foreground">Classic Crate, Premium Crate, Lucky Draw</p>
          </div>
          <div className="p-4 rounded-xl bg-gradient-to-r from-orange-500/10 to-transparent">
            <div className="font-bold mb-1">⭐ پس‌های ویژه</div>
            <p className="text-sm text-muted-foreground">Royale Pass, Battle Pass, Elite Pass</p>
          </div>
        </div>
      </div>
    )
  },
  { 
    icon: Wifi, 
    title: "سرویس فنی", 
    subtitle: "کاهش پینگ و ابزارهای تکمیلی",
    tags: ["ExitLag", "VPN Gaming", "Ping Booster"],
    expandedContent: (
      <div className="space-y-4">
        <p>سرویس‌های کاهش پینگ و ابزارهای فنی تکمیلی برای بهترین تجربه بازی.</p>
        
        <h4 className="font-bold text-lg mt-4">سرویس‌های موجود:</h4>
        <div className="space-y-3">
          <div className="p-4 rounded-xl glass border border-primary/20">
            <div className="flex justify-between items-center mb-2">
              <span className="font-bold">ExitLag</span>
              <span className="text-sm text-primary">پرطرفدارترین</span>
            </div>
            <p className="text-sm text-muted-foreground">کاهش پینگ تا ۵۰٪ با مسیریابی هوشمند</p>
          </div>
          <div className="p-4 rounded-xl bg-muted">
            <div className="font-bold mb-1">NoPing</div>
            <p className="text-sm text-muted-foreground">بهینه‌سازی اتصال برای بازی‌های آنلاین</p>
          </div>
          <div className="p-4 rounded-xl bg-muted">
            <div className="font-bold mb-1">Gaming VPN</div>
            <p className="text-sm text-muted-foreground">دسترسی به سرورهای با پینگ پایین</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mt-4">
          <div className="p-3 rounded-lg bg-destructive/10 text-center">
            <div className="text-xl font-bold text-destructive">۱۵۰ms</div>
            <div className="text-xs text-muted-foreground">پینگ قبل</div>
          </div>
          <div className="p-3 rounded-lg bg-primary/10 text-center">
            <div className="text-xl font-bold text-primary">۶۰ms</div>
            <div className="text-xs text-muted-foreground">پینگ بعد</div>
          </div>
        </div>
      </div>
    )
  },
  { 
    icon: Headphones, 
    title: "پشتیبانی", 
    subtitle: "۲۴/۷ آنلاین و چت زنده",
    tags: ["۲۴/۷", "چت زنده", "تیکت", "تماس"],
    expandedContent: (
      <div className="space-y-4">
        <p>پشتیبانی سریع در ساخت حساب، تنظیم ریجن و حل مشکلات پرداختی.</p>
        
        <h4 className="font-bold text-lg mt-4">کانال‌های پشتیبانی:</h4>
        <div className="space-y-3">
          {[
            { icon: "💬", name: "چت آنلاین", time: "پاسخ فوری" },
            { icon: "📱", name: "تلگرام", time: "پاسخ در ۵ دقیقه" },
            { icon: "📞", name: "تماس تلفنی", time: "ساعات کاری" },
            { icon: "🎫", name: "سیستم تیکت", time: "پاسخ در ۲ ساعت" },
          ].map((channel, idx) => (
            <div key={idx} className="p-3 rounded-lg bg-muted flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="text-xl">{channel.icon}</span>
                <span className="font-medium">{channel.name}</span>
              </div>
              <span className="text-sm text-primary">{channel.time}</span>
            </div>
          ))}
        </div>

        <h4 className="font-bold text-lg mt-4">خدمات پشتیبانی:</h4>
        <ul className="space-y-2">
          {["راهنمای ساخت اکانت", "تنظیم ریجن", "حل مشکل پرداخت", "آموزش استفاده از گیفت کارت"].map((item, idx) => (
            <li key={idx} className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-primary" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    )
  },
];

const SolutionsSlide = () => {
  return (
    <div>
      {/* Section Number */}
      <div className="flex items-center gap-4 mb-8">
        <span className="text-7xl font-black text-gradient opacity-50">۰۳</span>
        <div className="h-px flex-1 bg-gradient-to-l from-transparent via-primary/50 to-transparent" />
      </div>

      {/* Title */}
      <div className="flex items-center gap-3 mb-4">
        <CheckCircle2 className="w-8 h-8 text-primary" />
        <h2 className="text-4xl md:text-6xl font-bold">
          راه‌حل <span className="text-gradient">پیشنهادی</span>
        </h2>
      </div>
      <p className="text-xl text-muted-foreground mb-8">
        روی هر کارت کلیک کنید تا جزئیات کامل را ببینید
      </p>

      {/* Solutions Grid */}
      <div className="grid md:grid-cols-3 gap-6">
        {solutions.map((solution, index) => (
          <ExpandableCard
            key={index}
            icon={solution.icon}
            title={solution.title}
            subtitle={solution.subtitle}
            tags={solution.tags}
            expandedContent={solution.expandedContent}
          />
        ))}
      </div>
    </div>
  );
};

export default SolutionsSlide;
