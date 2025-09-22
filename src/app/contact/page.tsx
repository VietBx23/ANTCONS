import { Mail, Phone, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ContactForm } from "./contact-form";

export default function ContactPage() {
  return (
    <div className="bg-background pt-16">
      <section className="bg-secondary">
        <div className="container px-4 md:px-6 py-16 text-center">
          <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
            Liên Hệ Với Chúng Tôi
          </h1>
          <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl mt-4">
            Sẵn sàng lắng nghe và tư vấn giải pháp tối ưu nhất cho dự án của bạn.
          </p>
        </div>
      </section>

      <section>
        <div className="container px-4 md:px-6">
          <div className="grid lg:grid-cols-5 gap-12">
            <div className="lg:col-span-3">
                <Badge variant="outline">Yêu cầu báo giá</Badge>
                <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl mt-2 mb-6">
                    Gửi Yêu Cầu Của Bạn
                </h2>
                <Card>
                    <CardContent className="p-6">
                        <ContactForm />
                    </CardContent>
                </Card>
            </div>
            <div className="lg:col-span-2 space-y-8">
                 <div>
                    <Badge variant="outline">Thông tin công ty</Badge>
                    <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl mt-2 mb-6">
                        Antcons
                    </h2>
                    <div className="space-y-4">
                       <div className="flex items-start gap-4">
                            <MapPin className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                            <div>
                                <h3 className="font-semibold">Địa chỉ văn phòng</h3>
                                <p className="text-muted-foreground">123 Đường ABC, Phường XYZ, Quận 1, Thành phố Hồ Chí Minh</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <Phone className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                            <div>
                                <h3 className="font-semibold">Hotline</h3>
                                <a href="tel:0987654321" className="text-muted-foreground hover:text-primary">0987 654 321</a>
                            </div>
                        </div>
                         <div className="flex items-start gap-4">
                            <Mail className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                            <div>
                                <h3 className="font-semibold">Email hỗ trợ</h3>
                                <a href="mailto:info@antcons.vn" className="text-muted-foreground hover:text-primary">info@antcons.vn</a>
                            </div>
                        </div>
                    </div>
                </div>
                <div>
                     <h3 className="font-headline text-2xl font-bold tracking-tighter mb-4">
                        Tìm chúng tôi trên bản đồ
                    </h3>
                    <div className="overflow-hidden rounded-lg border">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.447176473017!2d106.70014891533413!3d10.77701399232077!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752f4977465067%3A0x6d82e185e78696d0!2zQml0ZXhjbyBGaW5hbmNpYWwgVG93ZXIg!5e0!3m2!1sen!2s!4v1678886568864!5m2!1sen!2s"
                        width="100%"
                        height="300"
                        style={{ border: 0 }}
                        allowFullScreen={false}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Google Maps"
                    ></iframe>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
