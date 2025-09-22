
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { navLinks } from "@/lib/data";
import { cn } from "@/lib/utils";
import { ZaloIcon, FacebookIcon } from "@/components/icons";

export function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const logoUrl = "https://static.wixstatic.com/media/9671d8_32bf14cba5e846c587e51a4df4e9e0c6~mv2.png";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);


  return (
    <header className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled ? "bg-background/80 backdrop-blur-lg border-b shadow-sm" : "bg-transparent border-b-transparent"
    )}>
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2" onClick={() => setIsOpen(false)}>
          <Image src={logoUrl} alt="Antcons Logo" width={40} height={40} className="h-10 w-10" />
          <span className={cn(
              "font-bold text-2xl font-headline transition-colors",
              isScrolled ? "text-foreground" : "text-white"
          )}>
            ANTCONS
          </span>
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-primary relative after:absolute after:bottom-[-4px] after:left-0 after:h-0.5 after:w-full after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 after:ease-in-out hover:after:scale-x-100",
                pathname === link.href
                  ? "text-primary after:scale-x-100"
                  : isScrolled ? "text-muted-foreground" : "text-gray-200 hover:text-white"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
           <div className="hidden sm:flex items-center gap-2">
              <Button asChild variant="ghost" size="icon" className={cn("text-foreground", !isScrolled && "text-white hover:bg-white/20 hover:text-white")}>
                <a href="tel:0934038567" aria-label="Call Antcons">
                  <Phone className="h-5 w-5"/>
                </a>
              </Button>
               <Button asChild variant="ghost" size="icon" className={cn("text-foreground", !isScrolled && "text-white hover:bg-white/20 hover:text-white")}>
                <a href="https://zalo.me/0934038567" target="_blank" rel="noopener noreferrer" aria-label="Chat on Zalo">
                  <ZaloIcon className="h-5 w-5"/>
                </a>
              </Button>
               <Button asChild variant="ghost" size="icon" className={cn("text-foreground", !isScrolled && "text-white hover:bg-white/20 hover:text-white")}>
                <a href="#" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                  <FacebookIcon className="h-5 w-5"/>
                </a>
              </Button>
           </div>
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className={cn("md:hidden", !isScrolled && "text-white bg-white/10 border-white/50 hover:bg-white/20")}>
                <Menu className="h-6 w-6" />
                <span className="sr-only">Mở menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px] bg-background p-0">
              <div className="flex h-full flex-col">
                <div className="flex items-center justify-between border-b p-4">
                   <Link href="/" className="flex items-center gap-2" onClick={() => setIsOpen(false)}>
                    <Image src={logoUrl} alt="Antcons Logo" width={32} height={32} className="h-8 w-8" />
                    <span className="font-bold text-xl text-foreground font-headline">
                      ANTCONS
                    </span>
                  </Link>
                   <Button variant="ghost" size="icon" onClick={() => setIsOpen(false)}>
                    <X className="h-6 w-6" />
                    <span className="sr-only">Đóng menu</span>
                   </Button>
                </div>
                <nav className="flex-1 space-y-2 p-4">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className={cn(
                        "block rounded-md px-3 py-2 text-base font-medium transition-colors hover:bg-secondary",
                        pathname === link.href
                          ? "bg-secondary text-primary"
                          : "text-muted-foreground"
                      )}
                    >
                      {link.label}
                    </Link>
                  ))}
                </nav>
                 <div className="border-t p-4">
                    <Button asChild className="w-full gap-2 mt-4">
                        <Link href="/contact"><Phone className="h-4 w-4" /> Liên hệ ngay</Link>
                    </Button>
                 </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

    
