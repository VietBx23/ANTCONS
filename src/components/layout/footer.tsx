import Link from "next/link";
import Image from "next/image";
import { navLinks } from "@/lib/data";
import { Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Footer() {
  const logoUrl = "https://static.wixstatic.com/media/9671d8_32bf14cba5e846c587e51a4df4e9e0c6~mv2.png";
  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="bg-background border-t">
         <div className="container px-4 md:px-6 py-8">
            <div className="grid md:grid-cols-2 gap-8 items-center">
                <h3 className="text-2xl font-bold text-center md:text-left">Đăng ký nhận bản tin để không bỏ lỡ thông tin mới nhất!</h3>
                <form className="flex w-full max-w-md mx-auto md:mx-0">
                    <Input type="email" placeholder="Nhập email của bạn" className="bg-background border-muted-foreground/40 text-foreground placeholder:text-muted-foreground rounded-r-none focus:bg-secondary" />
                    <Button type="submit" className="bg-accent text-accent-foreground rounded-l-none hover:bg-accent/90">Đăng ký</Button>
                </form>
            </div>
         </div>
      </div>
      <div className="container px-4 md:px-6 pt-16 pb-8">
        <div className="grid gap-12 lg:grid-cols-4">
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
                <Button asChild variant="outline" size="icon" className="bg-transparent text-muted-foreground hover:bg-accent hover:text-accent-foreground hover:border-accent">
                    <Link href="#">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M9.19795 21.5H13.198V13.4901H16.8021L17.198 9.50977H13.198V7.5C13.198 6.94772 13.6457 6.5 14.198 6.5H17.198V2.5H14.198C11.4365 2.5 9.19795 4.73858 9.19795 7.5V9.50977H7.19795L6.80206 13.4901H9.19795V21.5Z" /></svg>
                        <span className="sr-only">Facebook</span>
                    </Link>
                </Button>
                 <Button asChild variant="outline" size="icon" className="bg-transparent text-muted-foreground hover:bg-accent hover:text-accent-foreground hover:border-accent">
                    <Link href="#">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" /></svg>
                        <span className="sr-only">Twitter</span>
                    </Link>
                </Button>
                 <Button asChild variant="outline" size="icon" className="bg-transparent text-muted-foreground hover:bg-accent hover:text-accent-foreground hover:border-accent">
                    <Link href="#">
                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
                        <span className="sr-only">LinkedIn</span>
                    </Link>
                </Button>
             </div>
          </div>
        </div>
        <div className="mt-12 border-t border-border pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Antcons. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
