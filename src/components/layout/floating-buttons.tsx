
"use client";

import { useState, useEffect } from "react";
import { ArrowUp, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { FacebookIcon, ZaloIcon } from "../icons";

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
            className="rounded-full w-12 h-12 bg-[#1877F2] hover:bg-[#166eeb] shadow-lg transition-transform hover:scale-110"
            aria-label="Facebook"
        >
            <a href="https://www.facebook.com/antcons" target="_blank" rel="noopener noreferrer">
                <FacebookIcon className="w-6 h-6 text-white"/>
            </a>
        </Button>
        <Button
            asChild
            size="icon"
            className="rounded-full w-12 h-12 bg-[#0068FF] hover:bg-[#005ae0] shadow-lg transition-transform hover:scale-110"
            aria-label="Zalo"
        >
            <a href="https://zalo.me/0934038567" target="_blank" rel="noopener noreferrer">
                <ZaloIcon className="w-7 h-7 text-white p-0.5"/>
            </a>
        </Button>
         <Button
            asChild
            size="icon"
            className="rounded-full w-14 h-14 bg-primary hover:bg-primary/90 shadow-lg transition-transform hover:scale-110"
            aria-label="Call Now"
        >
            <a href="tel:0934038567">
                <Phone className="w-7 h-7 text-primary-foreground"/>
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
