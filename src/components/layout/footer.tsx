import Link from "next/link";
import { AntconsLogo } from "@/components/icons";
import { navLinks } from "@/lib/data";
import { Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground pt-16 pb-8">
      <div className="container px-4 md:px-6">
        <div className="grid gap-12 lg:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2">
              <AntconsLogo className="h-10 w-10 text-accent" />
              <span className="font-headline text-2xl font-bold">
                ANTCONS
              </span>
            </Link>
            <p className="text-primary-foreground/80">
              Kiến tạo công trình – Xây dựng tương lai.
            </p>
          </div>
          <div className="space-y-4">
            <h4 className="font-headline text-lg font-semibold">Liên kết nhanh</h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-primary-foreground/80 transition-colors hover:text-accent"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="font-headline text-lg font-semibold">Thông tin liên hệ</h4>
            <ul className="space-y-3 text-primary-foreground/80">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 mt-1 flex-shrink-0 text-accent" />
                <span>123 Đường ABC, Phường XYZ, Quận 1, Thành phố Hồ Chí Minh</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 flex-shrink-0 text-accent" />
                <a href="tel:0987654321" className="hover:text-accent">0987 654 321</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 flex-shrink-0 text-accent" />
                <a href="mailto:info@antcons.vn" className="hover:text-accent">info@antcons.vn</a>
              </li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="font-headline text-lg font-semibold">Bản đồ</h4>
             <div className="overflow-hidden rounded-lg border border-accent/20">
              <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.447176473017!2d106.70014891533413!3d10.77701399232077!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752f4977465067%3A0x6d82e185e78696d0!2zQml0ZXhjbyBGaW5hbmNpYWwgVG93ZXIg!5e0!3m2!1sen!2s!4v1678886568864!5m2!1sen!2s"
                  width="100%"
                  height="150"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Google Maps"
              ></iframe>
            </div>
          </div>
        </div>
        <div className="mt-12 border-t border-primary-foreground/20 pt-8 text-center text-sm text-primary-foreground/60">
          <p>&copy; {new Date().getFullYear()} Antcons. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
