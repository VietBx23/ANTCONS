
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { testimonials, partners } from "@/lib/data";
import placeholderImagesData from "@/lib/placeholder-images.json";
import { Award, ShieldCheck, Star } from "lucide-react";
import { MotionDiv } from "@/components/motion-div";
import { variants } from "@/lib/animations";

const placeholderImages = placeholderImagesData.placeholderImages;

export default function ClientsPage() {
  const heroImage = placeholderImages.find(img => img.id === 'news-3');

  return (
    <div className="bg-background">
       <section className="relative h-[50vh] flex items-center justify-center text-center text-white">
        <div className="absolute inset-0 bg-black/50 z-10" />
        <Image
          src={heroImage?.imageUrl || "https://picsum.photos/seed/clients-hero/1920/1080"}
          alt={heroImage?.alt || "Business handshake"}
          data-ai-hint={heroImage?.imageHint || "business handshake"}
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
                Khách Hàng & Đối Tác
              </h1>
            </MotionDiv>
            <MotionDiv variants={variants}>
              <p className="mx-auto max-w-[700px] text-white/90 md:text-xl">
                Niềm tin của khách hàng và sự hợp tác bền chặt với các đối tác là nền tảng cho thành công của Antcons.
              </p>
            </MotionDiv>
          </MotionDiv>
        </div>
      </section>

      <section>
        <div className="container px-4 md:px-6">
          <MotionDiv
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ staggerChildren: 0.2 }} 
            className="mx-auto max-w-3xl text-center space-y-4 mb-12">
            <MotionDiv variants={variants}>
              <Badge variant="outline">Feedback khách hàng</Badge>
            </MotionDiv>
            <MotionDiv variants={variants}>
              <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
                Khách Hàng Tiêu Biểu Nói Gì?
              </h2>
            </MotionDiv>
          </MotionDiv>
          <MotionDiv
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={variants}
          >
            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              className="w-full max-w-5xl mx-auto"
            >
              <CarouselContent>
                {testimonials.map((testimonial, i) => {
                  const testimonialImage = placeholderImages.find(
                    (img) => img.id === testimonial.imageId
                  );
                  return (
                    <CarouselItem key={testimonial.name} className="md:basis-1/2">
                      <div className="p-4 h-full">
                        <Card className="flex flex-col h-full shadow-lg bg-card border">
                          <CardContent className="p-8 flex-grow space-y-4">
                            <div className="flex text-primary">
                              <Star className="fill-current" />
                              <Star className="fill-current" />
                              <Star className="fill-current" />
                              <Star className="fill-current" />
                              <Star className="fill-current" />
                            </div>
                            <q className="italic text-muted-foreground text-base">
                              {testimonial.quote}
                            </q>
                          </CardContent>
                          <CardHeader className="flex flex-row items-center gap-4 pt-0 p-6 bg-secondary/80">
                            <div className="relative h-14 w-14 rounded-full overflow-hidden border-2 border-primary">
                               <Image
                                src={
                                  testimonialImage?.imageUrl || "https://picsum.photos/seed/person/100/100"
                                }
                                alt={testimonial.name}
                                data-ai-hint={testimonialImage?.imageHint}
                                fill
                                className="object-cover"
                              />
                            </div>
                           
                            <div>
                              <CardTitle className="text-base">
                                {testimonial.name}
                              </CardTitle>
                              <p className="text-sm text-muted-foreground">
                                {testimonial.company}
                              </p>
                            </div>
                          </CardHeader>
                        </Card>
                      </div>
                    </CarouselItem>
                  );
                })}
              </CarouselContent>
              <CarouselPrevious className="hidden sm:flex -left-4" />
              <CarouselNext className="hidden sm:flex -right-4" />
            </Carousel>
          </MotionDiv>
        </div>
      </section>

      <section className="bg-secondary">
        <div className="container px-4 md:px-6">
          <MotionDiv 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ staggerChildren: 0.2 }} 
            className="mx-auto max-w-3xl text-center space-y-4 mb-12">
            <MotionDiv variants={variants}>
              <Badge variant="outline">Đối tác lớn</Badge>
            </MotionDiv>
            <MotionDiv variants={variants}>
              <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
                Đối Tác Đồng Hành
              </h2>
            </MotionDiv>
             <MotionDiv variants={variants}>
               <p className="max-w-[700px] mx-auto text-muted-foreground md:text-xl/relaxed">
                Chúng tôi tự hào là đối tác tin cậy của các thương hiệu hàng đầu trong nhiều lĩnh vực.
              </p>
            </MotionDiv>
          </MotionDiv>
          <MotionDiv 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ staggerChildren: 0.1 }}
            className="flex flex-wrap justify-center items-center gap-8 md:gap-12 lg:gap-16">
            {partners.map((partner, i) => {
              const partnerImage = placeholderImages.find(
                (img) => img.id === partner.imageId
              );
              return (
                <MotionDiv variants={variants} custom={i} key={partner.name} title={partner.name} className="grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-300">
                  <Image
                    src={partnerImage?.imageUrl || "https://picsum.photos/seed/partner/150/70"}
                    alt={partner.name}
                    data-ai-hint={partnerImage?.imageHint}
                    width={150}
                    height={70}
                    className="object-contain"
                  />
                </MotionDiv>
              );
            })}
          </MotionDiv>
        </div>
      </section>
      
      <section>
        <div className="container px-4 md:px-6">
           <MotionDiv 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ staggerChildren: 0.2 }} 
            className="mx-auto max-w-3xl text-center space-y-4 mb-12">
            <MotionDiv variants={variants}>
              <Badge variant="outline">Chứng nhận &amp; Giải thưởng</Badge>
            </MotionDiv>
            <MotionDiv variants={variants}>
              <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
                Khẳng Định Năng Lực
              </h2>
            </MotionDiv>
          </MotionDiv>
           <MotionDiv 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ staggerChildren: 0.2 }}
              className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
             <MotionDiv variants={variants}>
               <Card className="flex flex-col sm:flex-row items-center p-6 gap-6 text-center sm:text-left h-full bg-card border shadow-md">
                  <ShieldCheck className="w-16 h-16 text-accent flex-shrink-0" />
                  <div>
                    <h3 className="font-headline text-xl font-semibold">Chứng chỉ ISO 9001:2015</h3>
                    <p className="text-muted-foreground mt-1">Hệ thống quản lý chất lượng đạt chuẩn quốc tế, đảm bảo quy trình chuyên nghiệp.</p>
                  </div>
               </Card>
             </MotionDiv>
              <MotionDiv variants={variants}>
                <Card className="flex flex-col sm:flex-row items-center p-6 gap-6 text-center sm:text-left h-full bg-card border shadow-md">
                  <Award className="w-16 h-16 text-accent flex-shrink-0" />
                  <div>
                    <h3 className="font-headline text-xl font-semibold">Năng Lực Xây Dựng Hạng I</h3>
                    <p className="text-muted-foreground mt-1">Minh chứng năng lực và kinh nghiệm thực hiện các dự án quy mô lớn, phức tạp.</p>                  </div>
               </Card>
             </MotionDiv>
           </MotionDiv>
        </div>
      </section>

    </div>
  );
}

    