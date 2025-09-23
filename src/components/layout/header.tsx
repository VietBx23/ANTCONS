
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, Phone, Home, Info, Briefcase, Newspaper, Users, Mail, PhoneCall, HelpCircle } from "lucide-react";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { navLinks } from "@/lib/data";
import { cn } from "@/lib/utils";
import { FacebookIcon } from "@/components/icons";

export function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const logoUrl = "https://static.wixstatic.com/media/9671d8_32bf14cba5e846c587e51a4df4e9e0c6~mv2.png";
  
  const mobileNavLinks = [
    { href: "/", label: "Trang chủ", icon: Home },
    { href: "/about", label: "Giới thiệu", icon: Info },
    { href: "/services", label: "Dịch vụ", icon: Briefcase },
    { href: "/projects", label: "Dự án", icon: Newspaper },
    { href: "/news", label: "Tin tức", icon: Newspaper },
    { href: "/clients", label: "Khách hàng", icon: Users },
    { href: "/faq", label: "Hỏi & Đáp", icon: HelpCircle },
    { href: "/contact", label: "Liên hệ", icon: Mail },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 shadow-sm backdrop-blur-sm">
      <div className="container mx-auto flex h-20 items-center justify-between px-4 md:px-6">
        <Link href="/" className="flex items-center gap-2" onClick={() => setIsOpen(false)}>
          <Image src={logoUrl} alt="Antcons Logo" width={40} height={40} className="h-10 w-10" />
          <span className="font-bold text-2xl font-headline transition-colors text-foreground">
            ANT<span className="text-primary">CONS</span>
          </span>
        </Link>
        
        <nav className="hidden items-center gap-1 lg:gap-2 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-md px-3 py-2 text-sm font-medium transition-colors duration-200",
                pathname === link.href
                  ? "bg-secondary text-primary"
                  : "text-foreground/70 hover:text-foreground"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
           <div className="hidden md:flex items-center gap-2">
                <Button asChild>
                  <Link href="/contact">Liên hệ ngay</Link>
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
                <div className="flex items-center justify-between border-b p-4 h-20">
                   <Link href="/" className="flex items-center gap-2" onClick={() => setIsOpen(false)}>
                    <Image src={logoUrl} alt="Antcons Logo" width={32} height={32} className="h-8 w-8" />
                    <span className="font-bold text-xl text-foreground font-headline">
                      ANT<span className="text-primary">CONS</span>
                    </span>
                  </Link>
                </div>
                <nav className="flex-1 space-y-2 p-4">
                  {mobileNavLinks.map((link) => {
                    const Icon = link.icon;
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setIsOpen(false)}
                        className={cn(
                          "flex items-center gap-3 rounded-lg px-3 py-2.5 text-base font-medium transition-colors",
                          pathname === link.href
                            ? "text-primary bg-secondary"
                            : "text-muted-foreground hover:bg-secondary/50 hover:text-foreground"
                        )}
                      >
                        <Icon className="h-5 w-5" />
                        <span>{link.label}</span>
                      </Link>
                    );
                  })}
                </nav>
                 <div className="border-t p-4 space-y-3">
                    <p className="text-sm text-center text-muted-foreground">Kết nối với chúng tôi</p>
                    <div className="flex items-center justify-center gap-3">
                       <Button asChild variant="outline" size="icon" className="rounded-full h-12 w-12">
                          <a href="tel:0934038567" aria-label="Call Antcons">
                            <PhoneCall className="h-6 w-6 text-primary"/>
                          </a>
                      </Button>
                       <Button asChild variant="outline" size="icon" className="rounded-full h-12 w-12">
                          <a href="https://www.facebook.com/antcons" target="_blank" rel="noopener noreferrer">
                              <FacebookIcon className="h-6 w-6" />
                              <span className="sr-only">Facebook</span>
                          </a>
                      </Button>
                    </div>
                 </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
