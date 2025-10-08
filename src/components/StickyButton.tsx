import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ArrowUp } from "lucide-react";

const StickyButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      // Show button when page is scrolled down 300px
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToPricing = () => {
    document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 animate-fade-in">
      {/* Scroll to Top Button */}
      <Button
        size="icon"
        variant="outline"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="rounded-full w-12 h-12 bg-card border-primary/30 hover:bg-primary hover:text-primary-foreground shadow-lg"
      >
        <ArrowUp className="w-5 h-5" />
      </Button>

      {/* Sticky CTA Button */}
      <Button
        size="lg"
        onClick={scrollToPricing}
        className="gradient-primary shadow-lg glow-green hover:scale-105 transition-all duration-300 whitespace-nowrap"
      >
        Garantir Ebook - R$29
      </Button>
    </div>
  );
};

export default StickyButton;
