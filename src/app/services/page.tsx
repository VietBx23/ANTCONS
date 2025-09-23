
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { services } from "@/lib/data";
import placeholderImagesData from "@/lib/placeholder-images.json";
import { ArrowRight } from "lucide-react";
import { MotionDiv } from "@/components/motion-div";
import { variants } from "@/lib/animations";

const placeholderImages = placeholderImagesData.placeholderImages;

export default function ServicesPage() {
  const heroImage = placeholderImages.find(img => img.id === 'concrete-bg');

  return (
    <div className="bg-background">
       <section className="relative h-[50vh] flex items-center justify-center text-center text-white">
        <div className="absolute inset-0 bg-black/50 z-10" />
        <Image
          src={heroImage?.imageUrl || "https://picsum.photos/seed/services-hero/1920/1080"}
          alt={heroImage?.alt || "High-rise building construction in a city"}
          data-ai-hint={heroImage?.imageHint || "city construction"}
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
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
                Dịch Vụ Của Chúng Tôi
              </h1>
            </MotionDiv>
            <MotionDiv variants={variants}>
              <p className="mx-auto max-w-[700px] text-white/90 md:text-xl">
                Cung cấp giải pháp xây dựng toàn diện, hiện đại, an toàn và tối ưu
                chi phí.
              </p>
            </MotionDiv>
          </MotionDiv>
        </div>
      </section>

      <section>
        <div className="container px-4 md:px-6">
          <div className="space-y-20">
            {services.map((service, index) => {
              const serviceImage = placeholderImages.find(
                (img) => img.id === service.imageId
              );
              return (
                <MotionDiv
                  key={service.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ staggerChildren: 0.2 }}
                  className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-16`}
                >
                  <MotionDiv
                    variants={variants}
                    className={`space-y-6 ${
                      index % 2 !== 0 ? "lg:col-start-2" : ""
                    }`}
                  >
                    <Badge variant="outline" className="text-primary border-primary">{service.title}</Badge>
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
                      {service.title}
                    </h2>
                    <p className="text-muted-foreground text-lg">
                      {service.description}
                    </p>
                    <Button asChild>
                      <Link href={`/services/${service.slug}`}>
                        Khám phá chi tiết{" "}
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </MotionDiv>
                  <MotionDiv variants={variants} className={`relative h-[400px] w-full lg:h-[450px] ${
                      index % 2 !== 0 ? "lg:col-start-1 lg:row-start-1" : ""
                    }`}>
                    <Image
                      src={
                        serviceImage?.imageUrl ||
                        "https://picsum.photos/seed/service/800/600"
                      }
                      alt={service.title}
                      data-ai-hint={serviceImage?.imageHint}
                      fill
                      className="rounded-xl object-cover shadow-lg"
                    />
                  </MotionDiv>
                </MotionDiv>
              );
            })}
          </div>
        </div>
      </section>
      
      <section className="bg-primary text-primary-foreground">
        <div className="container px-4 md:px-6">
           <MotionDiv 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ staggerChildren: 0.2 }}
            className="max-w-3xl mx-auto text-center space-y-6"
          >
              <MotionDiv variants={variants}>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
                  Sẵn sàng để bắt đầu dự án của bạn?
                </h2>
              </MotionDiv>
              <MotionDiv variants={variants}>
                <p className="text-primary-foreground/80 md:text-lg">
                  Hãy để Antcons đồng hành cùng bạn kiến tạo nên những công trình mơ ước. Liên hệ ngay với chúng tôi để nhận được sự tư vấn chuyên nghiệp và báo giá chi tiết nhất.
                </p>
              </MotionDiv>
              <MotionDiv variants={variants}>
                <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold shadow-lg transition-transform hover:scale-105">
                  <Link href="/contact">Liên hệ ngay</Link>
                </Button>
              </MotionDiv>
            </MotionDiv>
        </div>
      </section>
    </div>
  );
}

    