"use client";

import { useState, useEffect } from "react";
import { ArrowUp, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function ZaloIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg viewBox="0 0 24 24" {...props}>
            <path fill="currentColor" d="M16.5 4.8c-2.7 0-5 1.5-5.3 3.4h-3v3.3h3v9.3h3.8V11.5h2.5L18 8.1h-2.5c.2-1 1-1.8 2.2-1.8 0.1 0 0.3 0 0.4 0V2.9c-0.2 0-0.5-0.1-0.8-0.1-1.8 0-3.2 0.8-3.9 2.1V4.8zM8.3 6.3H4.7v5.2h3.5v-5.2z M6.5 2.5C2.9 2.5 0 5.4 0 9v6c0 3.6 2.9 6.5 6.5 6.5h11c3.6 0 6.5-2.9 6.5-6.5V9c0-3.6-2.9-6.5-6.5-6.5h-11zM8.3 15.3H4.7V10h3.5v5.3z m7.8-1.5c-0.6 0-1.1-0.5-1.1-1.1 0-0.6 0.5-1.1 1.1-1.1 0.6 0 1.1 0.5 1.1 1.1 0 0.6-0.5 1.1-1.1 1.1z"/>
        </svg>
    )
}

export function FloatingButtons() {
  const [isVisible, setIsVisible] = useState(false);

  const toggleVisibility = () => {
    if (window.pageYOffset > 300) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    window.addEventListener("scroll", toggleVisibility);
    return () => {
      window.removeEventListener("scroll", toggleVisibility);
    };
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-center gap-3">
        <Button
            asChild
            size="icon"
            className="rounded-full w-12 h-12 bg-[#0068ff] hover:bg-[#005ae0] shadow-lg transition-transform hover:scale-110"
            aria-label="Chat on Zalo"
        >
            <a href="https://zalo.me/0934038567" target="_blank" rel="noopener noreferrer">
                <ZaloIcon className="w-6 h-6 text-white"/>
            </a>
        </Button>

         <Button
            asChild
            size="icon"
            className="rounded-full w-12 h-12 bg-primary hover:bg-primary/90 shadow-lg transition-transform hover:scale-110"
            aria-label="Call Now"
        >
            <a href="tel:0934038567">
                <Phone className="w-6 h-6 text-primary-foreground"/>
            </a>
        </Button>
      
      {isVisible && (
        <Button
          onClick={scrollToTop}
          size="icon"
          className={cn(
            "rounded-full w-12 h-12 bg-accent text-accent-foreground hover:bg-accent/90 shadow-lg transition-opacity duration-300"
          )}
          aria-label="Scroll to top"
        >
          <ArrowUp className="h-6 w-6" />
        </Button>
      )}
    </div>
  );
}
