
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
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
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2" onClick={() => setIsOpen(false)}>
          <Image src={logoUrl} alt="Antcons Logo" width={40} height={40} className="h-10 w-10" />
          <span className="font-bold text-2xl text-foreground font-headline">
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
                  : "text-muted-foreground"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
           <div className="hidden sm:flex items-center gap-2">
              <Button asChild variant="outline" size="icon">
                <a href="tel:0934038567" aria-label="Call Antcons">
                  <Phone className="h-4 w-4"/>
                </a>
              </Button>
               <Button asChild variant="outline" size="icon">
                <a href="https://zalo.me/0934038567" target="_blank" rel="noopener noreferrer" aria-label="Chat on Zalo">
                  <ZaloIcon className="h-5 w-5"/>
                </a>
              </Button>
               <Button asChild variant="outline" size="icon">
                <a href="#" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                  <FacebookIcon className="h-5 w-5"/>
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
            <SheetContent side="left" className="w-[300px] bg-background">
              <div className="flex h-full flex-col p-4">
                <div className="flex items-center justify-between border-b pb-4">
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
                <nav className="flex-1 space-y-4 pt-6">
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
                   <Button asChild className="w-full gap-2 mt-4">
                     <Link href="/contact"><Phone className="h-4 w-4" /> Liên hệ ngay</Link>
                  </Button>
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}

    