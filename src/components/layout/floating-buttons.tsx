"use client";

import { useState, useEffect } from "react";
import { ArrowUp, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ZaloIcon } from "@/components/icons";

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
                <ZaloIcon className="w-8 h-8 text-white"/>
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
