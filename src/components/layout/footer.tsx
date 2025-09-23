import Link from "next/link";
import Image from "next/image";
import { navLinks } from "@/lib/data";
import { Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ZaloIcon, FacebookIcon } from "@/components/icons";

export function Footer() {
  const logoUrl = "https://static.wixstatic.com/media/9671d8_32bf14cba5e846c587e51a4df4e9e0c6~mv2.png";
  return (
    <footer className="bg-secondary text-secondary-foreground border-t">
      <div className="bg-background border-y">
         <div className="container px-4 md:px-6 py-8">
            <div className="grid md:grid-cols-2 gap-8 items-center">
                <h3 className="text-2xl font-bold text-center md:text-left">Đăng ký nhận bản tin để không bỏ lỡ thông tin mới nhất!</h3>
                <form className="flex w-full max-w-md mx-auto md:mx-0">
                    <Input type="email" placeholder="Nhập email của bạn" className="bg-secondary border-muted-foreground/40 text-foreground placeholder:text-muted-foreground rounded-r-none focus:bg-background" />
                    <Button type="submit" className="rounded-l-none">Đăng ký</Button>
                </form>
            </div>
         </div>
      </div>
      <div className="container px-4 md:px-6 pt-16 pb-8">
        <div className="grid gap-12 lg:grid-cols-4 md:grid-cols-2">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <Image src={logoUrl} alt="Antcons Logo" width={40} height={40} className="h-10 w-10" />
              <span className="font-bold text-2xl text-foreground">
                ANTCONS
              </span>
            </Link>
            <p className="text-muted-foreground">
              Kiến tạo công trình – Xây dựng tương lai.
            </p>
            <p className="text-sm text-muted-foreground">
                MST: 0318678245
            </p>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold text-lg text-foreground">Liên kết nhanh</h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground transition-colors hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold text-lg text-foreground">Thông tin liên hệ</h4>
            <ul className="space-y-3 text-muted-foreground">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 mt-1 flex-shrink-0 text-accent" />
                <span>49 Đường số 8, Bình Hưng Hòa, Quận Bình Tân, HCM</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 flex-shrink-0 text-accent" />
                <a href="tel:0934038567" className="hover:text-accent">0934-038-567</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 flex-shrink-0 text-accent" />
                <a href="mailto:antcons68@gmail.com" className="hover:text-accent">antcons68@gmail.com</a>
              </li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="font-semibold text-lg text-foreground">Kết nối với chúng tôi</h4>
             <div className="flex gap-4">
                <Button asChild variant="outline" size="icon" className="group">
                    <a href="#">
                        <FacebookIcon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                        <span className="sr-only">Facebook</span>
                    </a>
                </Button>
                 <Button asChild variant="outline" size="icon" className="group">
                    <a href="https://zalo.me/0934038567" target="_blank" rel="noopener noreferrer">
                        <ZaloIcon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                        <span className="sr-only">Zalo</span>
                    </a>
                </Button>
             </div>
          </div>
        </div>
        <div className="mt-12 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Antcons. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
