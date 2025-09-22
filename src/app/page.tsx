import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Building2,
  ChevronRight,
  ClipboardList,
  HardHat,
  Home as HomeIcon,
  Paintbrush,
  ShieldCheck,
  Star,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Badge } from "@/components/ui/badge";
import { featuredProjects, services, testimonials, partners } from "@/lib/data";
import { AntconsLogo, CraneIcon } from "@/components/icons";
import placeholderImages from "@/lib/placeholder-images.json";
import { MotionDiv } from "@/components/motion-div";

const heroImage = placeholderImages.placeholderImages.find(
  (img) => img.id === "hero-1"
);

const variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function Home() {
  return (
    <div className="flex flex-col min-h-[100dvh]">
       <section className="relative w-full h-[80vh] md:h-screen flex items-center justify-center text-center text-white pt-16">
        <div className="absolute inset-0 bg-slate-900/60 z-10" />
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            data-ai-hint={heroImage.imageHint}
            fill
            className="object-cover"
            priority
          />
        )}
        <div className="container relative z-20 px-4 md:px-6">
          <MotionDiv 
            initial="hidden"
            animate="visible"
            transition={{ staggerChildren: 0.2 }}
            className="max-w-4xl mx-auto space-y-6">
            <MotionDiv variants={variants} transition={{ duration: 0.5 }}>
              <Badge variant="secondary" className="text-sm backdrop-blur-sm bg-white/20 text-white border-white/30">
                Kiến tạo công trình – Xây dựng tương lai
              </Badge>
            </MotionDiv>
            <MotionDiv variants={variants} transition={{ duration: 0.5, delay: 0.2 }}>
              <h1 className="font-bold tracking-tighter text-4xl sm:text-5xl md:text-6xl lg:text-7xl !leading-tight">
                Antcons – Đồng hành cùng mọi công trình của bạn
              </h1>
            </MotionDiv>
            <MotionDiv variants={variants} transition={{ duration: 0.5, delay: 0.4 }}>
              <p className="text-lg md:text-xl text-primary-foreground/90">
                Giải pháp xây dựng chuyên nghiệp, uy tín và bền vững cho mọi dự án.
              </p>
            </MotionDiv>
            <MotionDiv variants={variants} transition={{ duration: 0.5, delay: 0.6 }}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold shadow-lg transition-transform hover:scale-105">
                <Link href="/contact">Yêu cầu báo giá</Link>
              </Button>
              <Button asChild size="lg" variant="secondary" className="bg-white/20 text-white backdrop-blur-sm border border-white/30 hover:bg-white/30 shadow-lg transition-transform hover:scale-105">
                <Link href="/services">Khám phá dịch vụ</Link>
              </Button>
            </div>
            </MotionDiv>
          </MotionDiv>
        </div>
      </section>

      <section className="bg-background">
        <div className="container px-4 md:px-6">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-center">
            <div className="space-y-4">
              <Badge variant="outline" className="text-sm">Về chúng tôi</Badge>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Tạo Nên Những Công Trình Vững Chắc
              </h2>
              <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                Với hơn 10 năm kinh nghiệm trong ngành, Antcons tự hào đã đồng
                hành cùng hàng trăm khách hàng để tạo nên những công trình vững
                chắc, bền đẹp với thời gian.
              </p>
              <Button asChild>
                <Link href="/about">
                  Tìm hiểu thêm <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
             <div className="grid grid-cols-2 gap-4">
               <Image
                src="https://picsum.photos/seed/about1/600/400"
                alt="Construction site"
                data-ai-hint="construction site"
                width={600}
                height={400}
                className="rounded-lg object-cover aspect-[3/2] shadow-lg"
              />
               <Image
                src="https://picsum.photos/seed/about2/600/400"
                alt="Engineers planning"
                data-ai-hint="engineers planning"
                width={600}
                height={400}
                className="rounded-lg object-cover aspect-[3/2] shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-secondary">
        <div className="container px-4 md:px-6">
          <div className="text-center space-y-4 mb-12">
            <Badge variant="outline" className="text-sm">Dịch vụ</Badge>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Dịch Vụ Nổi Bật
            </h2>
            <p className="max-w-[700px] mx-auto text-muted-foreground md:text-xl/relaxed">
              Chúng tôi cung cấp các giải pháp toàn diện cho dự án xây dựng của
              bạn.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.slice(0, 4).map((service, index) => {
              const Icon =
                index === 0
                  ? HardHat
                  : index === 1
                  ? CraneIcon
                  : index === 2
                  ? Paintbrush
                  : ClipboardList;
              return (
                <Card key={service.title} className="text-center group hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                  <CardHeader>
                    <div className="mx-auto bg-primary/10 text-primary rounded-full p-4 w-fit group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                      <Icon className="h-8 w-8" />
                    </div>
                    <CardTitle className="pt-4">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-4">{service.description}</p>
                    <Button variant="ghost" asChild className="text-primary hover:text-primary">
                      <Link href="/services">
                        Xem chi tiết <ChevronRight className="h-4 w-4 ml-1" />
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      <section>
        <div className="container px-4 md:px-6">
          <div className="text-center space-y-4 mb-12">
            <Badge variant="outline" className="text-sm">Dự án</Badge>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Dự Án Tiêu Biểu
            </h2>
            <p className="max-w-[700px] mx-auto text-muted-foreground md:text-xl/relaxed">
              Khám phá các công trình chất lượng cao mà chúng tôi đã thực hiện.
            </p>
          </div>
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {featuredProjects.map((project) => {
                 const projectImage = placeholderImages.placeholderImages.find(img => img.id === project.imageId);
                 return(
                <CarouselItem key={project.title} className="md:basis-1/2 lg:basis-1/3">
                  <div className="p-1">
                    <Card className="overflow-hidden group">
                      <CardContent className="p-0">
                        <div className="relative aspect-video">
                          <Image
                            src={projectImage?.imageUrl || "https://picsum.photos/seed/project/400/300"}
                            alt={project.title}
                            data-ai-hint={projectImage?.imageHint}
                            fill
                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                           <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                            <div className="absolute top-3 right-3">
                               <Badge variant="secondary">{project.category}</Badge>
                            </div>
                        </div>
                        <div className="p-4 absolute bottom-0 text-white">
                          <h3 className="font-bold text-xl">{project.title}</h3>
                          <p className="text-sm opacity-90">{project.info.location}</p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              )})}
            </CarouselContent>
            <CarouselPrevious className="hidden sm:flex" />
            <CarouselNext className="hidden sm:flex" />
          </Carousel>
           <div className="text-center mt-8">
            <Button asChild>
                <Link href="/projects">Xem tất cả dự án <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
           </div>
        </div>
      </section>
      
      <section className="bg-secondary">
        <div className="container px-4 md:px-6">
           <div className="text-center space-y-4 mb-12">
            <Badge variant="outline" className="text-sm">Đánh giá</Badge>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Khách Hàng Nói Gì Về Antcons
            </h2>
          </div>
          <div className="grid gap-8 lg:grid-cols-3">
             {testimonials.map((testimonial) => {
               const testimonialImage = placeholderImages.placeholderImages.find(img => img.id === testimonial.imageId);
              return (
                <Card key={testimonial.name} className="flex flex-col bg-background/50">
                   <CardHeader className="flex flex-row items-center gap-4 p-6 pb-2">
                    <Avatar className="w-12 h-12">
                      <AvatarImage src={testimonialImage?.imageUrl} alt={testimonial.name} data-ai-hint={testimonialImage?.imageHint} />
                      <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className="text-base">{testimonial.name}</CardTitle>
                      <p className="text-sm text-muted-foreground">{testimonial.company}</p>
                    </div>
                  </CardHeader>
                  <CardContent className="p-6 pt-2 flex-grow">
                    <div className="flex text-accent mb-2">
                        <Star className="w-5 h-5 fill-current" />
                        <Star className="w-5 h-5 fill-current" />
                        <Star className="w-5 h-5 fill-current" />
                        <Star className="w-5 h-5 fill-current" />
                        <Star className="w-5 h-5 fill-current" />
                    </div>
                    <q className="italic text-muted-foreground">
                      {testimonial.quote}
                    </q>
                  </CardContent>
                </Card>
            )})}
          </div>
        </div>
      </section>

      <section>
        <div className="container px-4 md:px-6">
          <div className="text-center space-y-4 mb-12">
             <Badge variant="outline" className="text-sm">Đối tác &amp; Chứng chỉ</Badge>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Uy Tín Được khẳng định
            </h2>
             <p className="max-w-[700px] mx-auto text-muted-foreground md:text-xl/relaxed">
              Chúng tôi tự hào là đối tác tin cậy của các thương hiệu lớn và đạt được các chứng chỉ uy tín trong ngành.
            </p>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 lg:gap-16">
            {partners.map((partner) => {
              const partnerImage = placeholderImages.placeholderImages.find(img => img.id === partner.imageId);
              return (
              <div key={partner.name} className="grayscale opacity-60 hover:opacity-100 hover:grayscale-0 transition-all duration-300">
                <Image
                  src={partnerImage?.imageUrl || "https://picsum.photos/seed/partner/150/70"}
                  alt={partner.name}
                  data-ai-hint={partnerImage?.imageHint}
                  width={140}
                  height={60}
                  className="object-contain"
                />
              </div>
            )})}
          </div>
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <div className="flex items-center gap-4 rounded-lg border p-6">
                <ShieldCheck className="w-12 h-12 text-primary" />
                <div>
                  <h3 className="font-semibold text-lg">ISO 9001:2015</h3>
                  <p className="text-muted-foreground text-sm">Hệ thống quản lý chất lượng đạt chuẩn quốc tế.</p>
                </div>
              </div>
              <div className="flex items-center gap-4 rounded-lg border p-6">
                <Award className="w-12 h-12 text-primary" />
                <div>
                   <h3 className="font-semibold text-lg">Chứng Chỉ Năng Lực Hạng I</h3>
                   <p className="text-muted-foreground text-sm">Năng lực thực hiện các dự án quy mô lớn, phức tạp.</p>
                </div>
              </div>
          </div>
        </div>
      </section>

      <section className="bg-primary text-primary-foreground">
        <div className="container px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
              Bạn đang tìm đơn vị xây dựng uy tín?
            </h2>
            <p className="text-primary-foreground/80 md:text-lg">
              Liên hệ ngay với Antcons để nhận tư vấn miễn phí và bắt đầu hiện thực hóa dự án của bạn.
            </p>
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold shadow-lg transition-transform hover:scale-105">
              <Link href="/contact">Liên hệ ngay</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
