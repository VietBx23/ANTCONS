
import { Mail, Phone, MapPin } from "lucide-react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ContactForm } from "./contact-form";
import { MotionDiv } from "@/components/motion-div";
import { variants } from "@/lib/animations";
import placeholderImagesData from "@/lib/placeholder-images.json";

const placeholderImages = placeholderImagesData.placeholderImages;

export default function ContactPage() {
  const heroImage = placeholderImages.find(img => img.id === 'wood-bg');

  return (
    <div className="bg-background">
      <section className="relative h-[50vh] flex items-center justify-center text-center text-white">
        <div className="absolute inset-0 bg-black/50 z-10" />
        <Image
          src={heroImage?.imageUrl || "https://picsum.photos/seed/contact-hero/1920/1080"}
          alt={heroImage?.alt || "Construction worker"}
          data-ai-hint={heroImage?.imageHint || "construction worker"}
          fill
          className="object-cover"
          priority
        />
        <div className="container relative z-20 px-4 md:px-6">
           <MotionDiv 
            initial="hidden"
            animate="visible"
            transition={{ staggerChildren: 0.2 }}
            className="max-w-4xl mx-auto space-y-4"
          >
            <MotionDiv variants={variants}>
              <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
                Liên Hệ Với Chúng Tôi
              </h1>
            </MotionDiv>
            <MotionDiv variants={variants}>
              <p className="mx-auto max-w-[700px] text-white/90 md:text-xl mt-4">
                Sẵn sàng lắng nghe và tư vấn giải pháp tối ưu nhất cho dự án của bạn.
              </p>
            </MotionDiv>
          </MotionDiv>
        </div>
      </section>

      <section>
        <div className="container px-4 md:px-6">
          <div className="grid lg:grid-cols-5 gap-12">
            <MotionDiv
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }} 
              variants={variants}
              className="lg:col-span-3">
                <Badge variant="outline">Gửi yêu cầu</Badge>
                <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl mt-2 mb-6">
                    Form liên hệ
                </h2>
                <Card className="bg-card border shadow-sm">
                    <CardContent className="p-6">
                        <ContactForm />
                    </CardContent>
                </Card>
            </MotionDiv>
            <MotionDiv 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              transition={{ staggerChildren: 0.1, delay: 0.1 }}
              className="lg:col-span-2 space-y-8">
                 <MotionDiv variants={variants}>
                    <Badge variant="outline">Thông tin công ty</Badge>
                    <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl mt-2 mb-6">
                        Antcons
                    </h2>
                    <div className="space-y-4">
                       <div className="flex items-start gap-4">
                            <MapPin className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                            <div>
                                <h3 className="font-semibold">Địa chỉ văn phòng</h3>
                                <p className="text-muted-foreground">49 Đường số 8, Bình Hưng Hòa, Quận Bình Tân, HCM</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-4">
                            <Phone className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                            <div>
                                <h3 className="font-semibold">Hotline</h3>
                                <a href="tel:0934038567" className="text-muted-foreground hover:text-primary">0934-038-567</a>
                            </div>
                        </div>
                         <div className="flex items-start gap-4">
                            <Mail className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                            <div>
                                <h3 className="font-semibold">Email hỗ trợ</h3>
                                <a href="mailto:antcons68@gmail.com" className="text-muted-foreground hover:text-primary">antcons68@gmail.com</a>
                                <p className="text-sm text-muted-foreground mt-1">Để ứng tuyển, vui lòng gửi CV về địa chỉ này.</p>
                            </div>
                        </div>
                    </div>
                </MotionDiv>
                <MotionDiv variants={variants}>
                     <h3 className="font-headline text-2xl font-bold tracking-tighter mb-4">
                        Tìm chúng tôi trên bản đồ
                    </h3>
                    <div className="overflow-hidden rounded-lg border shadow-sm">
                    <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3919.124578132926!2d106.6006248153342!3d10.80164899230438!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31752be358a69d67%3A0x889355a605897e68!2zNDkgxJAuIFPhu5EgOCwgQsOsbmggSMawbmcgSMOyYSwgQsOsbmggVMOibiwgVGjDoG5oIHBo4buRIEjhu5MgQ2jDrSBNaW5oLCBWaeG7h3QgTmFt!5e0!3m2!1sen!2s!4v1689843657321!5m2!1sen!2s"
                        width="100%"
                        height="300"
                        style={{ border: 0 }}
                        allowFullScreen={false}
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Google Maps"
                    ></iframe>
                    </div>
                </MotionDiv>
            </MotionDiv>
          </div>
        </div>
      </section>
    </div>
  );
}

    