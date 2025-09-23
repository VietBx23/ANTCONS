
import Link from "next/link";
import Image from "next/image";
import { navLinks } from "@/lib/data";
import { Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { FacebookIcon } from "@/components/icons";

export function Footer() {
  const logoUrl = "https://static.wixstatic.com/media/9671d8_32bf14cba5e846c587e51a4df4e9e0c6~mv2.png";
  return (
    <footer className="bg-secondary text-secondary-foreground border-t">
      <div className="container px-4 md:px-6">
        <div className="py-16 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-6">
            <Link href="/" className="inline-flex items-center gap-3 mb-2">
              <Image src={logoUrl} alt="Antcons Logo" width={40} height={40} className="h-10 w-10" />
              <span className="font-bold text-2xl text-foreground">
                ANTCONS
              </span>
            </Link>
            <p className="text-muted-foreground max-w-sm">
              Kiến tạo công trình – Xây dựng tương lai. Cam kết mang đến những giải pháp xây dựng chất lượng, uy tín và bền vững.
            </p>
            <p className="text-sm text-muted-foreground">
                <strong>MST:</strong> 0318678245
            </p>
          </div>
          
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-semibold text-lg text-foreground">Về công ty</h4>
            <ul className="space-y-3">
              {navLinks.filter(l => ['/', '/about', '/services', '/projects'].includes(l.href)).map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-semibold text-lg text-foreground">Thông tin liên hệ</h4>
            <ul className="space-y-4 text-muted-foreground">
              <li className="flex items-start gap-4">
                <MapPin className="h-5 w-5 mt-1 flex-shrink-0 text-primary" />
                <span>49 Đường số 8, Bình Hưng Hòa, Quận Bình Tân, HCM</span>
              </li>
              <li className="flex items-center gap-4">
                <Phone className="h-5 w-5 flex-shrink-0 text-primary" />
                <a href="tel:0934038567" className="hover:text-primary">0934-038-567</a>
              </li>
              <li className="flex items-center gap-4">
                <Mail className="h-5 w-5 flex-shrink-0 text-primary" />
                <a href="mailto:antcons68@gmail.com" className="hover:text-primary break-all">antcons68@gmail.com</a>
              </li>
            </ul>
          </div>

           <div className="lg:col-span-3 space-y-4">
             <h4 className="font-semibold text-lg text-foreground">Đăng ký nhận tin</h4>
             <p className="text-muted-foreground">Nhận những tin tức, bài viết và ưu đãi mới nhất từ chúng tôi.</p>
                <form className="flex w-full max-w-sm">
                    <Input type="email" placeholder="Email của bạn" className="bg-background rounded-r-none focus:bg-white" />
                    <Button type="submit" className="rounded-l-none" aria-label="Gửi">
                        <ArrowRight />
                    </Button>
                </form>
             <div className="flex gap-3 pt-2">
                <Button asChild variant="outline" size="icon" className="rounded-full h-10 w-10">
                    <a href="https://www.facebook.com/antcons" target="_blank" rel="noopener noreferrer">
                        <FacebookIcon className="h-5 w-5" />
                        <span className="sr-only">Facebook</span>
                    </a>
                </Button>
             </div>
          </div>
        </div>
        <div className="border-t py-6 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Antcons. All rights reserved. Designed with passion.</p>
        </div>
      </div>
    </footer>
  );
}
