"use client";

import { useState, useEffect } from "react";
import { ArrowUp, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

function ZaloIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg viewBox="0 0 24 24" {...props}>
            <path fill="currentColor" d="M22.5 12.06c0-5.8-4.7-10.5-10.5-10.5S1.5 6.26 1.5 12.06c0 5.15 3.69 9.41 8.5 10.32v-7.14h-2.5v-3.18h2.5V9.6c0-2.48 1.51-3.83 3.73-3.83 1.06 0 1.97.08 2.23.11v2.84h-1.68c-1.2 0-1.44.57-1.44 1.41v1.85h3.16l-.41 3.18h-2.75v7.14c4.81-.91 8.5-5.17 8.5-10.32Z"/>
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
