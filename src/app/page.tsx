
"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ChevronRight,
  Star,
  Calendar,
  Building,
  Users,
  ThumbsUp
} from "lucide-react";
import Autoplay from "embla-carousel-autoplay";
import { useRef } from "react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Badge } from "@/components/ui/badge";
import {
  featuredProjects,
  services,
  testimonials,
  workflowSteps,
  achievements,
} from "@/lib/data";
import placeholderImagesData from "@/lib/placeholder-images.json";
import { MotionDiv } from "@/components/motion-div";
import { staggeredFadeIn, fadeIn, variants } from "@/lib/animations";
import { AnimatedNumber } from "@/components/animated-number";
import { ParallaxBackground } from "@/components/parallax-background";

const placeholderImages = placeholderImagesData.placeholderImages;
const heroSlides = placeholderImages.filter(img => img.id.startsWith("hero-slide"));

export default function HomePage() {
   const autoplayPlugin = useRef(Autoplay({ delay: 5000, stopOnInteraction: true }));
   const aboutImage = placeholderImages.find(img => img.id === 'about-main');

  return (
    <div className="flex flex-col min-h-[100dvh] bg-background overflow-x-hidden">
      <section className="relative w-full h-[calc(100vh-80px)] text-center group py-0">
        <Carousel 
          plugins={[autoplayPlugin.current]}
          className="w-full h-full"
          onMouseEnter={autoplayPlugin.current.stop}
          onMouseLeave={autoplayPlugin.current.reset}
          opts={{ loop: true }}
        >
          <CarouselContent>
            {heroSlides.map((slide, index) => (
              <CarouselItem key={slide.id}>
                <div className="w-full h-[calc(100vh-80px)] relative">
                  <div className="absolute inset-0 bg-black/60 z-10" />
                  <Image
                    src={slide.imageUrl}
                    alt={slide.alt || "Banner image for Antcons"}
                    data-ai-hint={slide.imageHint}
                    fill
                    className="object-cover"
                    priority={index === 0}
                  />
                  <div className="container relative z-20 flex items-center justify-center h-full px-4 md:px-6">
                    <MotionDiv
                      initial="hidden"
                      animate="visible"
                      transition={{ staggerChildren: 0.4, delayChildren: 0.2 }}
                      className="max-w-4xl mx-auto space-y-6"
                    >
                      <MotionDiv variants={variants}>
                        <h1 className="font-headline tracking-tight text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl !leading-tight"
                         dangerouslySetInnerHTML={{ __html: slide.title || "" }}>
                        </h1>
                      </MotionDiv>
                      <MotionDiv variants={variants}>
                        <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto">
                          {slide.description}
                        </p>
                      </MotionDiv>
                      <MotionDiv variants={variants}>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                          <Button
                            asChild
                            size="lg"
                            className="font-bold shadow-lg transition-transform hover:scale-105"
                          >
                            <Link href="/contact">Yêu cầu báo giá</Link>
                          </Button>
                          <Button
                            asChild
                            size="lg"
                            variant="outline"
                            className="bg-transparent text-white border-white/50 hover:bg-white hover:text-primary font-medium shadow-lg transition-transform hover:scale-105"
                          >
                            <Link href="/services">Khám phá dịch vụ</Link>
                          </Button>
                        </div>
                      </MotionDiv>
                    </MotionDiv>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
           <CarouselPrevious className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 text-white bg-white/20 hover:bg-white/40 border-white/40 hidden md:flex opacity-0 group-hover:opacity-100 transition-opacity" />
           <CarouselNext className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 text-white bg-white/20 hover:bg-white/40 border-white/40 hidden md:flex opacity-0 group-hover:opacity-100 transition-opacity" />
        </Carousel>
      </section>

      <section>
        <div className="container px-4 md:px-6">
          <MotionDiv
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ staggerChildren: 0.15 }}
            className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4"
          >
            {achievements.map((achievement, i) => {
              const Icon = achievement.icon;
              return (
              <MotionDiv
                variants={variants}
                custom={i}
                key={achievement.label}
                className="text-center p-6 rounded-lg bg-card shadow-md border transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <Icon className="h-12 w-12 text-primary mx-auto mb-4" />
                <div className="text-4xl lg:text-5xl font-bold text-primary">
                  <AnimatedNumber value={achievement.value} />{achievement.suffix}
                </div>
                <p className="text-muted-foreground mt-2">{achievement.label}</p>
              </MotionDiv>
            )})}
          </MotionDiv>
        </div>
      </section>

      <ParallaxBackground
        src="https://images.unsplash.com/photo-1621997994806-33a393c84a51?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxhcmNoaXRlY3R1cmUlMjBibHVlcHJpbnR8ZW58MHx8fHwxNzU4NjE4NDAyfDA&ixlib=rb-4.1.0&q=80&w=1920"
        alt="background with architectural blueprints"
        data-ai-hint="architectural blueprints"
      />
      
      <section>
        <div className="container px-4 md:px-6">
          <MotionDiv 
             initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ staggerChildren: 0.2 }}
            className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <MotionDiv variants={variants} className="space-y-6">
              <Badge variant="outline">Về chúng tôi</Badge>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
                Chất lượng – Uy tín – Bền vững
              </h2>
              <p className="text-muted-foreground text-lg">
                Antcons được thành lập với định hướng trở thành công
                ty xây dựng hàng đầu, áp dụng những công nghệ tiên
                tiến và quy trình quản lý chuyên nghiệp. Triết lý của chúng tôi
                xoay quanh ba trụ cột chính: Chất lượng, Uy tín, và
                hướng tới sự phát triển Bền vững.
              </p>
               <p className="text-muted-foreground">
                    Sứ mệnh của chúng tôi là mang đến giải pháp xây dựng hiện đại, an toàn, tiết kiệm
                    chi phí và tối ưu công năng cho mọi khách hàng, góp phần
                    tạo nên những công trình mang giá trị vượt thời gian.
               </p>
                <Button asChild>
                  <Link href="/about">
                    Tìm hiểu thêm <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
            </MotionDiv>
            <MotionDiv variants={variants} className="relative h-[400px] w-full lg:h-[500px]">
              <Image
                src={aboutImage?.imageUrl || "https://picsum.photos/seed/about-main/600/800"}
                alt={aboutImage?.alt || "Antcons Team Meeting"}
                data-ai-hint={aboutImage?.imageHint}
                fill
                className="rounded-xl object-cover shadow-lg"
              />
            </MotionDiv>
          </MotionDiv>
        </div>
      </section>

      <section>
        <div className="container px-4 md:px-6 relative z-10">
          <MotionDiv
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ staggerChildren: 0.2 }}
            className="text-center space-y-4 mb-12"
          >
            <MotionDiv variants={variants}>
              <Badge variant="outline">Dịch vụ chính</Badge>
            </MotionDiv>
            <MotionDiv variants={variants}>
              <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Giải pháp toàn diện
              </h2>
            </MotionDiv>
            <MotionDiv variants={variants}>
              <p className="max-w-[700px] mx-auto text-muted-foreground md:text-xl/relaxed">
                Chúng tôi cung cấp các giải pháp chuyên nghiệp, đáp ứng mọi nhu
                cầu xây dựng của bạn.
              </p>
            </MotionDiv>
          </MotionDiv>
          <MotionDiv
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ staggerChildren: 0.1 }}
            className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
          >
            {services.map((service, i) => {
              const Icon = service.icon;
              return (
                <MotionDiv variants={variants} custom={i} key={service.title}>
                  <Card className="text-left group transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl border shadow-md bg-card h-full overflow-hidden">
                    <CardHeader className="flex-row items-center gap-5 space-y-0">
                      <div className="bg-primary/10 text-primary rounded-full p-3 w-fit">
                        <Icon className="h-7 w-7" />
                      </div>
                      <CardTitle className="text-xl">{service.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">
                        {service.description}
                      </p>
                      <Button variant="link" asChild className="p-0 h-auto mt-4">
                        <Link href={`/services/${service.slug}`}>
                          Tìm hiểu thêm <ChevronRight className="h-4 w-4 ml-1" />
                        </Link>
                      </Button>
                    </CardContent>
                  </Card>
                </MotionDiv>
              );
            })}
          </MotionDiv>
        </div>
      </section>

      <ParallaxBackground
        src="https://images.unsplash.com/photo-1542856391-d1a58a4907a3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxNXx8bWV0YWwlMjBzdHJ1Y3R1cmUlMjBjb25zdHJ1Y3Rpb258ZW58MHx8fHwxNzU4NjE4NDAyfDA&ixlib=rb-4.1.0&q=80&w=1920"
        alt="background with metal structure"
        data-ai-hint="metal structure"
      />

      <section>
        <div className="container px-4 md:px-6 relative z-10">
          <MotionDiv
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ staggerChildren: 0.2 }}
            className="text-center space-y-4 mb-12"
          >
            <MotionDiv variants={variants}>
              <Badge variant="outline">Dự án</Badge>
            </MotionDiv>
            <MotionDiv variants={variants}>
              <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Dự Án Tiêu Biểu
              </h2>
            </MotionDiv>
            <MotionDiv variants={variants}>
              <p className="max-w-[700px] mx-auto text-muted-foreground md:text-xl/relaxed">
                Khám phá các công trình chất lượng cao mà chúng tôi đã thực
                hiện.
              </p>
            </MotionDiv>
          </MotionDiv>
          <MotionDiv
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={fadeIn}
          >
            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              className="w-full"
            >
              <CarouselContent>
                {featuredProjects.map((project) => {
                  const projectImage = placeholderImages.find(
                    (img) => img.id === project.imageId
                  );
                  return (
                    <CarouselItem
                      key={project.title}
                      className="md:basis-1/2 lg:basis-1/3"
                    >
                      <div className="p-1">
                        <Link href={`/projects/${project.slug}`} className="block group">
                          <Card className="overflow-hidden shadow-md bg-card border transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
                            <CardContent className="p-0">
                              <div className="relative aspect-[4/3]">
                                <Image
                                  src={
                                    projectImage?.imageUrl ||
                                    "https://picsum.photos/seed/project/400/300"
                                  }
                                  alt={project.title}
                                  data-ai-hint={projectImage?.imageHint}
                                  fill
                                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                              </div>
                              <div className="p-6">
                                <Badge variant="secondary" className="mb-2">
                                  {project.category}
                                </Badge>
                                <h3 className="font-bold text-lg group-hover:text-primary transition-colors">
                                  {project.title}
                                </h3>
                                <p className="text-sm text-muted-foreground">
                                  {project.info.location}
                                </p>
                              </div>
                            </CardContent>
                          </Card>
                        </Link>
                      </div>
                    </CarouselItem>
                  );
                })}
              </CarouselContent>
              <CarouselPrevious className="hidden sm:flex -left-4 md:-left-8" />
              <CarouselNext className="hidden sm:flex -right-4 md:-right-8" />
            </Carousel>
          </MotionDiv>
          <MotionDiv
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeIn}
            className="text-center mt-12"
          >
            <Button asChild size="lg">
              <Link href="/projects">
                Xem tất cả dự án <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </MotionDiv>
        </div>
      </section>

      <ParallaxBackground
        src="https://images.unsplash.com/photo-1497215842964-222b430dc094?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxjb25zdHJ1Y3Rpb24lMjBzaXRlJTIwdG9wJTIwdmlld3xlbnwwfHx8fDE3NTg2MTg0MDJ8MA&ixlib=rb-4.1.0&q=80&w=1920"
        alt="background with construction site top view"
        data-ai-hint="construction site top view"
      />

      <section>
        <div className="container px-4 md:px-6 relative z-10">
          <MotionDiv
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ staggerChildren: 0.2 }}
            className="text-center space-y-4 mb-16"
          >
            <MotionDiv variants={variants}>
              <Badge variant="outline">Quy trình làm việc</Badge>
            </MotionDiv>
            <MotionDiv variants={variants}>
              <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Minh Bạch & Rõ Ràng
              </h2>
            </MotionDiv>
            <MotionDiv variants={variants}>
              <p className="max-w-[700px] mx-auto text-muted-foreground md:text-xl/relaxed">
                Khách hàng dễ dàng hình dung cách Antcons triển khai một dự án
                qua 6 bước chuyên nghiệp.
              </p>
            </MotionDiv>
          </MotionDiv>
          <MotionDiv
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            transition={{ staggerChildren: 0.1 }}
            className="grid gap-10 md:grid-cols-2 lg:grid-cols-3"
          >
            {workflowSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <MotionDiv variants={variants} custom={index} key={step.title}>
                  <Card className="p-6 text-left h-full flex items-start gap-5 shadow-md border bg-card hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                    <div className="text-4xl font-bold text-primary/20">
                      0{index + 1}
                    </div>
                    <div className="flex-1">
                      <Icon className="h-10 w-10 text-primary mb-3" />
                      <h3 className="font-bold text-lg mb-2">{step.title}</h3>
                      <p className="text-muted-foreground text-sm">
                        {step.description}
                      </p>
                    </div>
                  </Card>
                </MotionDiv>
              );
            })}
          </MotionDiv>
        </div>
      </section>

      <ParallaxBackground
        src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjB3b3JrZXJ8ZW58MHx8fHwxNzU4NTk4MjA3fDA&ixlib=rb-4.1.0&q=80&w=1920"
        alt="background with construction worker"
        data-ai-hint="construction worker"
      />

      <section>
        <div className="container px-4 md:px-6 relative z-10">
          <MotionDiv
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ staggerChildren: 0.2 }}
            className="text-center space-y-4 mb-12"
          >
            <MotionDiv variants={variants}>
              <Badge variant="outline">Khách hàng nói gì</Badge>
            </MotionDiv>
            <MotionDiv variants={variants}>
              <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Chuyên nghiệp, tận tâm và chất lượng vượt trội
              </h2>
            </MotionDiv>
          </MotionDiv>
          <MotionDiv
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={fadeIn}
          >
            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              className="w-full max-w-5xl mx-auto"
            >
              <CarouselContent>
                {testimonials.map((testimonial) => {
                  const testimonialImage = placeholderImages.find(
                    (img) => img.id === testimonial.imageId
                  );
                  return (
                    <CarouselItem
                      key={testimonial.name}
                      className="md:basis-1/2"
                    >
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
              <CarouselPrevious className="hidden md:flex -left-4" />
              <CarouselNext className="hidden md:flex -right-4" />
            </Carousel>
          </MotionDiv>
        </div>
      </section>

      <section>
        <div className="container px-4 md:px-6">
          <MotionDiv
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            variants={fadeIn}
            className="bg-primary text-primary-foreground rounded-2xl p-8 md:p-12 lg:p-16 shadow-2xl"
          >
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="text-center md:text-left space-y-4">
                <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
                  Sẵn sàng để bắt đầu dự án của bạn?
                </h2>
                <p className="text-primary-foreground/80 md:text-lg">
                  Hãy để Antcons đồng hành cùng bạn kiến tạo nên những công trình
                  mơ ước. Liên hệ ngay để nhận tư vấn chuyên nghiệp.
                </p>
              </div>
              <div className="flex justify-center md:justify-end">
                <Button
                  asChild
                  size="lg"
                  className="bg-accent text-accent-foreground hover:bg-accent/90 font-bold shadow-lg transition-transform hover:scale-105 w-full sm:w-auto px-10 py-6 text-lg"
                >
                  <Link href="/contact">Liên hệ ngay</Link>
                </Button>
              </div>
            </div>
          </MotionDiv>
        </div>
      </section>
    </div>
  );
}
    

    







