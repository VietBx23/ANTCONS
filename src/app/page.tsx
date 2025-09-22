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

const heroImage = placeholderImages.placeholderImages.find(
  (img) => img.id === "hero-1"
);

export default function Home() {
  return (
    <div className="flex flex-col min-h-[100dvh]">
      <section className="relative w-full h-[70vh] md:h-[80vh] flex items-center justify-center text-center text-white pt-16">
        <div className="absolute inset-0 bg-primary/70 z-10" />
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
          <div className="max-w-3xl mx-auto space-y-4">
            <h1 className="font-headline text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
              Antcons – Đồng hành cùng mọi công trình của bạn
            </h1>
            <p className="text-lg md:text-xl text-primary-foreground/90">
              Kiến tạo công trình – Xây dựng tương lai
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold">
                <Link href="/contact">Yêu cầu báo giá</Link>
              </Button>
              <Button asChild size="lg" variant="secondary">
                <Link href="/services">Khám phá dịch vụ</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-background">
        <div className="container px-4 md:px-6">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-center">
            <div className="space-y-4">
              <Badge variant="outline" className="text-sm">Về chúng tôi</Badge>
              <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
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
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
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
                <Card key={service.title} className="text-center group hover:shadow-xl transition-shadow duration-300">
                  <CardHeader>
                    <div className="mx-auto bg-accent text-accent-foreground rounded-full p-4 w-fit group-hover:scale-110 transition-transform duration-300">
                      <Icon className="h-8 w-8" />
                    </div>
                    <CardTitle className="font-headline pt-4">{service.title}</CardTitle>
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
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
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
                           <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                        </div>
                        <div className="p-4 absolute bottom-0 text-white">
                          <h3 className="font-headline text-xl font-bold">{project.title}</h3>
                          <p className="text-sm opacity-90">{project.category}</p>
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
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
              Khách Hàng Nói Gì Về Antcons
            </h2>
          </div>
          <div className="grid gap-8 lg:grid-cols-3">
             {testimonials.map((testimonial) => {
               const testimonialImage = placeholderImages.placeholderImages.find(img => img.id === testimonial.imageId);
              return (
                <Card key={testimonial.name} className="flex flex-col">
                  <CardContent className="p-6 flex-grow">
                    <q className="italic text-muted-foreground">
                      {testimonial.quote}
                    </q>
                  </CardContent>
                  <CardHeader className="flex flex-row items-center gap-4 pt-0 p-6">
                    <Avatar>
                      <AvatarImage src={testimonialImage?.imageUrl} alt={testimonial.name} data-ai-hint={testimonialImage?.imageHint} />
                      <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div>
                      <CardTitle className="text-base">{testimonial.name}</CardTitle>
                      <p className="text-sm text-muted-foreground">{testimonial.company}</p>
                    </div>
                  </CardHeader>
                </Card>
            )})}
          </div>
        </div>
      </section>

      <section>
        <div className="container px-4 md:px-6">
          <div className="text-center space-y-4 mb-12">
             <Badge variant="outline" className="text-sm">Đối tác &amp; Chứng chỉ</Badge>
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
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
              <div key={partner.name} className="grayscale hover:grayscale-0 transition-all">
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
          <div className="mt-12 flex justify-center items-center gap-8">
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-8 h-8 text-accent" />
                <span className="font-semibold">ISO 9001:2015</span>
              </div>
              <div className="flex items-center gap-3">
                <Award className="w-8 h-8 text-accent" />
                <span className="font-semibold">Chứng Chỉ Năng Lực Xây Dựng Hạng I</span>
              </div>
          </div>
        </div>
      </section>

      <section className="bg-primary text-primary-foreground">
        <div className="container px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
              Bạn đang tìm đơn vị xây dựng uy tín?
            </h2>
            <p className="text-primary-foreground/80 md:text-lg">
              Liên hệ ngay với Antcons để nhận tư vấn miễn phí và bắt đầu hiện thực hóa dự án của bạn.
            </p>
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold">
              <Link href="/contact">Liên hệ ngay</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
