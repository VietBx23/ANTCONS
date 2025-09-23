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
  const logoUrl = "https://static.wixstatic.com/media/9671d8_32bf14cba5e846c587e51a4df4e9e0c6~mv2.png";

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background shadow-sm">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2" onClick={() => setIsOpen(false)}>
          <Image src={logoUrl} alt="Antcons Logo" width={40} height={40} className="h-10 w-10" />
          <span className="font-bold text-2xl font-headline transition-colors text-foreground">
            ANT<span className="text-primary">CONS</span>
          </span>
        </Link>
        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 hover:text-primary",
                pathname === link.href
                  ? "text-primary"
                  : "text-foreground"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
           <div className="hidden sm:flex items-center gap-2">
               <Button asChild variant="ghost" size="icon" className="group">
                    <a href="#">
                        <FacebookIcon className="w-5 h-5 text-foreground transition-colors group-hover:text-primary" />
                        <span className="sr-only">Facebook</span>
                    </a>
                </Button>
                 <Button asChild variant="ghost" size="icon" className="group">
                    <a href="https://zalo.me/0934038567" target="_blank" rel="noopener noreferrer">
                        <ZaloIcon className="w-5 h-5 text-foreground transition-colors group-hover:text-primary" />
                        <span className="sr-only">Zalo</span>
                    </a>
                </Button>
                <Button asChild variant="ghost" size="icon" className="text-foreground group">
                  <a href="tel:0934038567" aria-label="Call Antcons">
                    <Phone className="h-5 w-5 transition-colors group-hover:text-primary"/>
                  </a>
              </Button>
           </div>
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="md:hidden">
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
                      ANT<span className="text-primary">CONS</span>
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
                          ? "text-primary"
                          : "text-muted-foreground hover:text-primary"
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
