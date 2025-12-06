import { ReactNode, useState } from "react";
import { cn } from "@/lib/utils";
import { ChevronDown, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ExpandableCardProps {
  icon: React.ElementType;
  title: string;
  subtitle: string;
  expandedContent: ReactNode;
  variant?: "default" | "destructive";
  tags?: string[];
}

const ExpandableCard = ({
  icon: Icon,
  title,
  subtitle,
  expandedContent,
  variant = "default",
  tags,
}: ExpandableCardProps) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const colors = {
    default: {
      iconBg: "bg-gradient-to-br from-neon-cyan/20 to-neon-purple/20",
      iconColor: "text-primary",
      border: "border-primary/20 hover:border-primary/50",
      expandedBg: "from-primary/5",
    },
    destructive: {
      iconBg: "bg-destructive/10",
      iconColor: "text-destructive",
      border: "border-destructive/20 hover:border-destructive/50",
      expandedBg: "from-destructive/5",
    },
  };

  const colorSet = colors[variant];

  return (
    <>
      {/* Card */}
      <motion.div
        layout
        onClick={() => setIsExpanded(true)}
        className={cn(
          "group p-6 rounded-2xl glass border cursor-pointer transition-all relative overflow-hidden",
          colorSet.border
        )}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        <div className={cn("w-14 h-14 rounded-xl flex items-center justify-center mb-4", colorSet.iconBg)}>
          <Icon className={cn("w-7 h-7", colorSet.iconColor)} />
        </div>
        <h3 className="text-lg font-bold text-foreground mb-2">{title}</h3>
        <p className="text-sm text-muted-foreground mb-3">{subtitle}</p>
        
        {tags && (
          <div className="flex flex-wrap gap-2 mb-3">
            {tags.slice(0, 3).map((tag, idx) => (
              <span key={idx} className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs">
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Click hint */}
        <div className="flex items-center gap-1 text-xs text-muted-foreground mt-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <ChevronDown className="w-3 h-3" />
          برای جزئیات کلیک کنید
        </div>
      </motion.div>

      {/* Expanded Modal */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={() => setIsExpanded(false)}
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-background/80 backdrop-blur-md"
            />

            {/* Modal Content */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className={cn(
                "relative w-full max-w-2xl max-h-[80vh] overflow-y-auto rounded-3xl glass border p-8",
                colorSet.border
              )}
            >
              {/* Close Button */}
              <button
                onClick={() => setIsExpanded(false)}
                className="absolute top-4 left-4 w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-muted transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Header */}
              <div className="flex items-start gap-4 mb-6">
                <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center shrink-0", colorSet.iconBg)}>
                  <Icon className={cn("w-8 h-8", colorSet.iconColor)} />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-foreground mb-1">{title}</h2>
                  <p className="text-muted-foreground">{subtitle}</p>
                </div>
              </div>

              {/* Tags */}
              {tags && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {tags.map((tag, idx) => (
                    <span key={idx} className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm">
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Expanded Content */}
              <div className="text-foreground/90 leading-relaxed">
                {expandedContent}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ExpandableCard;
