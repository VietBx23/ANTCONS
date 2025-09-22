import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Users,
  Calendar,
  Building,
  ThumbsUp,
  CalendarDays,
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
import { featuredProjects, services, partners, testimonials, teamMembers, newsArticles, workflowSteps, achievements, commitments } from "@/lib/data";
import placeholderImages from "@/lib/placeholder-images.json";
import { MotionDiv } from "@/components/motion-div";
import { variants } from "@/lib/animations";

const heroImage = placeholderImages.placeholderImages.find(
  (img) => img.id === "hero-1"
);


export default function HomePage() {

  return (
    <div className="flex flex-col min-h-[100dvh]">
       <section className="relative w-full h-screen flex items-center justify-center text-center text-white">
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
            <MotionDiv variants={variants}>
              <Badge variant="secondary" className="text-sm backdrop-blur-sm bg-white/20 text-white border-white/30">
                Kiến tạo công trình – Xây dựng tương lai
              </Badge>
            </MotionDiv>
            <MotionDiv variants={variants}>
              <h1 className="font-bold tracking-tighter text-4xl sm:text-5xl md:text-6xl lg:text-7xl !leading-tight">
                Antcons – <span className="text-accent">Đồng Hành</span> Cùng Mọi Công Trình
              </h1>
            </MotionDiv>
            <MotionDiv variants={variants}>
              <p className="text-lg md:text-xl text-primary-foreground/90 max-w-2xl mx-auto">
                Giải pháp xây dựng chuyên nghiệp, uy tín và bền vững cho mọi dự án, từ thiết kế đến thi công hoàn thiện.
              </p>
            </MotionDiv>
            <MotionDiv variants={variants}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="font-bold shadow-lg transition-transform hover:scale-105">
                <Link href="/contact">Yêu cầu báo giá</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="bg-transparent text-white border-white hover:bg-white hover:text-primary shadow-lg transition-transform hover:scale-105">
                <Link href="/services">Khám phá dịch vụ</Link>
              </Button>
            </div>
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
            className="grid lg:grid-cols-2 gap-16 items-center">
            <MotionDiv variants={variants} className="relative h-[450px] rounded-xl overflow-hidden shadow-lg order-last lg:order-first">
               <Image
                src="https://picsum.photos/seed/about-main/600/800"
                alt="Antcons Team"
                data-ai-hint="construction team"
                fill
                className="object-cover"
              />
            </MotionDiv>
            <MotionDiv variants={variants} className="space-y-6">
              <Badge variant="outline">Về chúng tôi</Badge>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">Chất lượng – Uy tín – Bền vững</h2>
              <p className="text-muted-foreground text-lg">
                Với hơn 10 năm kinh nghiệm, Antcons tự hào là đơn vị tổng thầu uy tín, mang đến các giải pháp xây dựng toàn diện, áp dụng công nghệ tiên tiến và quy trình quản lý chuyên nghiệp, kiến tạo nên những công trình vượt thời gian.
              </p>
               <Button asChild variant="outline">
                <Link href="/about">Tìm hiểu thêm <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </MotionDiv>
          </MotionDiv>
        </div>
      </section>

      <section className="bg-secondary">
        <div className="container px-4 md:px-6">
          <MotionDiv 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ staggerChildren: 0.2 }}
            className="text-center space-y-4 mb-12">
            <MotionDiv variants={variants}>
              <Badge variant="outline">Quy trình làm việc</Badge>
            </MotionDiv>
            <MotionDiv variants={variants}>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Minh Bạch & Rõ Ràng
              </h2>
            </MotionDiv>
            <MotionDiv variants={variants}>
              <p className="max-w-[700px] mx-auto text-muted-foreground md:text-xl/relaxed">
                Khách hàng dễ dàng hình dung cách Antcons triển khai một dự án.
              </p>
            </MotionDiv>
          </MotionDiv>
          <div className="relative">
            <div className="absolute left-1/2 top-8 bottom-8 w-0.5 bg-border -translate-x-1/2 hidden md:block"></div>
            <MotionDiv 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              transition={{ staggerChildren: 0.15 }}
              className="grid md:grid-cols-2 gap-x-16 gap-y-12">
              {workflowSteps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <MotionDiv
                    key={step.title}
                    variants={variants}
                    className={`flex gap-6 items-start ${index % 2 === 1 ? "md:flex-row-reverse" : ""}`}
                  >
                    <div className="bg-background border-4 border-secondary p-4 rounded-full relative">
                      <Icon className="h-8 w-8 text-primary" />
                      <div className="absolute top-1/2 -translate-y-1/2 w-4 h-0.5 bg-border hidden md:block" style={index % 2 === 1 ? {left: "100%"} : {right: "100%"}}></div>
                    </div>
                    <div className={index % 2 === 1 ? "text-left md:text-right" : "text-left"}>
                      <h3 className="font-bold text-lg">{step.title}</h3>
                      <p className="text-muted-foreground mt-1">{step.description}</p>
                    </div>
                  </MotionDiv>
                );
              })}
            </MotionDiv>
          </div>
        </div>
      </section>

      <section>
         <div className="container px-4 md:px-6">
          <MotionDiv 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            transition={{ staggerChildren: 0.2 }}
            className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {achievements.map((achievement) => {
              const Icon = achievement.icon;
              return (
                <MotionDiv variants={variants} key={achievement.label} className="text-center">
                  <Icon className="h-12 w-12 text-accent mx-auto mb-4" />
                  <p className="text-4xl font-bold">{achievement.value}</p>
                  <p className="text-muted-foreground mt-1">{achievement.label}</p>
                </MotionDiv>
              );
            })}
          </MotionDiv>
        </div>
      </section>

      <section className="bg-secondary">
        <div className="container px-4 md:px-6">
          <MotionDiv 
             initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ staggerChildren: 0.2 }}
            className="text-center space-y-4 mb-12">
            <MotionDiv variants={variants}>
              <Badge variant="outline">Dịch vụ chính</Badge>
            </MotionDiv>
            <MotionDiv variants={variants}>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Giải pháp toàn diện
              </h2>
            </MotionDiv>
            <MotionDiv variants={variants}>
              <p className="max-w-[700px] mx-auto text-muted-foreground md:text-xl/relaxed">
                Chúng tôi cung cấp các giải pháp chuyên nghiệp, đáp ứng mọi nhu cầu xây dựng của bạn.
              </p>
            </MotionDiv>
          </MotionDiv>
          <MotionDiv 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ staggerChildren: 0.15 }}
            className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {services.slice(0, 4).map((service) => {
              const Icon = service.icon;
              return (
                <MotionDiv variants={variants} key={service.title}>
                  <Card className="text-center group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border bg-background h-full">
                    <CardHeader>
                      <div className="mx-auto bg-primary text-primary-foreground rounded-full p-4 w-fit group-hover:scale-110 group-hover:bg-accent group-hover:text-accent-foreground transition-all duration-300">
                        <Icon className="h-8 w-8" />
                      </div>
                      <CardTitle className="pt-4 text-xl">{service.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground">{service.description}</p>
                    </CardContent>
                  </Card>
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
            viewport={{ once: true, amount: 0.2 }}
            transition={{ staggerChildren: 0.2 }}
            className="text-center space-y-4 mb-12">
            <MotionDiv variants={variants}>
              <Badge variant="outline">Dự án</Badge>
            </MotionDiv>
            <MotionDiv variants={variants}>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Dự Án Tiêu Biểu
              </h2>
            </MotionDiv>
            <MotionDiv variants={variants}>
              <p className="max-w-[700px] mx-auto text-muted-foreground md:text-xl/relaxed">
                Khám phá các công trình chất lượng cao mà chúng tôi đã thực hiện.
              </p>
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
              className="w-full"
            >
              <CarouselContent>
                {featuredProjects.map((project) => {
                   const projectImage = placeholderImages.placeholderImages.find(img => img.id === project.imageId);
                   return(
                  <CarouselItem key={project.title} className="md:basis-1/2 lg:basis-1/3">
                    <div className="p-1">
                       <Link href="/projects" className="block group">
                        <Card className="overflow-hidden">
                          <CardContent className="p-0">
                            <div className="relative aspect-[4/3]">
                              <Image
                                src={projectImage?.imageUrl || "https://picsum.photos/seed/project/400/300"}
                                alt={project.title}
                                data-ai-hint={projectImage?.imageHint}
                                fill
                                className="object-cover transition-transform duration-300 group-hover:scale-105"
                              />
                               <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                            </div>
                            <div className="p-4 bg-card">
                              <Badge variant="secondary" className="mb-2">{project.category}</Badge>
                              <h3 className="font-bold text-lg group-hover:text-primary transition-colors">{project.title}</h3>
                              <p className="text-sm text-muted-foreground">{project.info.location}</p>
                            </div>
                          </CardContent>
                        </Card>
                      </Link>
                    </div>
                  </CarouselItem>
                )})}
              </CarouselContent>
              <CarouselPrevious className="hidden sm:flex" />
              <CarouselNext className="hidden sm:flex" />
            </Carousel>
          </MotionDiv>
           <MotionDiv
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={variants}
            className="text-center mt-12">
            <Button asChild size="lg">
                <Link href="/projects">Xem tất cả dự án <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
           </MotionDiv>
        </div>
      </section>
      
      <section className="bg-secondary">
        <div className="container px-4 md:px-6">
          <MotionDiv 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ staggerChildren: 0.2 }}
            className="mx-auto max-w-3xl text-center space-y-4">
            <MotionDiv variants={variants}>
              <Badge variant="outline">Đội ngũ chuyên gia</Badge>
            </MotionDiv>
            <MotionDiv variants={variants}>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
                Con Người Là Yếu Tố Then Chốt
              </h2>
            </MotionDiv>
            <MotionDiv variants={variants}>
              <p className="text-muted-foreground md:text-xl">
                Chúng tôi tự hào sở hữu đội ngũ kỹ sư, kiến trúc sư và chuyên gia
                giàu kinh nghiệm, nhiệt huyết và không ngừng học hỏi.
              </p>
            </MotionDiv>
          </MotionDiv>
          <MotionDiv 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ staggerChildren: 0.15 }}
            className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {teamMembers.map((member) => {
              const memberImage = placeholderImages.placeholderImages.find(
                (img) => img.id === member.imageId
              );
              return (
                <MotionDiv variants={variants} key={member.name}>
                  <Card className="overflow-hidden text-center group h-full">
                    <div className="relative h-64 w-full">
                      <Image
                        src={memberImage?.imageUrl || "https://picsum.photos/seed/team/400/400"}
                        alt={member.name}
                        data-ai-hint={memberImage?.imageHint}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <CardHeader className="p-4">
                      <CardTitle className="text-lg">
                        {member.name}
                      </CardTitle>
                      <p className="text-primary font-semibold text-sm">
                        {member.role}
                      </p>
                    </CardHeader>
                  </Card>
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
            className="text-center space-y-4 mb-12">
            <MotionDiv variants={variants}>
              <Badge variant="outline">Cam kết</Badge>
            </MotionDiv>
            <MotionDiv variants={variants}>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Sự An Tâm Của Khách Hàng Là Ưu Tiên
              </h2>
            </MotionDiv>
          </MotionDiv>
          <MotionDiv 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ staggerChildren: 0.15 }}
            className="grid gap-8 md:grid-cols-2 max-w-4xl mx-auto">
             {commitments.map((item) => (
                <MotionDiv variants={variants} key={item.title}>
                  <Card className="flex items-start gap-4 p-6 h-full">
                    <div className="bg-primary/10 text-primary p-3 rounded-full">
                      <item.icon className="w-6 h-6"/>
                    </div>
                    <div>
                      <h3 className="font-bold text-lg mb-1">{item.title}</h3>
                      <p className="text-muted-foreground">{item.description}</p>
                    </div>
                  </Card>
                </MotionDiv>
            ))}
          </MotionDiv>
        </div>
      </section>

       <section className="bg-secondary">
        <div className="container px-4 md:px-6">
           <MotionDiv 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ staggerChildren: 0.2 }}
            className="text-center space-y-4 mb-12">
            <MotionDiv variants={variants}>
              <Badge variant="outline">Tin tức & kiến thức</Badge>
            </MotionDiv>
            <MotionDiv variants={variants}>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Cập nhật cùng Antcons
              </h2>
            </MotionDiv>
             <MotionDiv variants={variants}>
              <p className="max-w-[700px] mx-auto text-muted-foreground md:text-xl/relaxed">
                Những bài viết mới nhất về xu hướng, kinh nghiệm và công nghệ trong ngành xây dựng.
              </p>
            </MotionDiv>
          </MotionDiv>
          <MotionDiv 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ staggerChildren: 0.15 }}
            className="grid lg:grid-cols-3 gap-8">
              {newsArticles.map((article) => {
                 const articleImage = placeholderImages.placeholderImages.find(
                  (img) => img.id === article.imageId
                );
                return (
                  <MotionDiv variants={variants} key={article.title}>
                    <Card className="flex flex-col overflow-hidden group h-full">
                      <Link href="/news" className="block">
                        <div className="relative aspect-video">
                          <Image
                            src={articleImage?.imageUrl || "https://picsum.photos/seed/news/400/250"}
                            alt={article.title}
                            data-ai-hint={articleImage?.imageHint}
                            fill
                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                      </Link>
                      <div className="flex flex-col p-6 flex-grow">
                          <Badge variant="outline" className="w-fit">{article.category}</Badge>
                          <h3 className="font-headline text-lg font-bold mt-2 mb-2 group-hover:text-primary transition-colors">
                              <Link href="/news">{article.title}</Link>
                          </h3>
                          <div className="text-sm text-muted-foreground flex items-center gap-2 mb-3">
                              <CalendarDays className="h-4 w-4" />
                              <span>{article.date}</span>
                          </div>
                          <p className="text-muted-foreground text-sm flex-grow">{article.excerpt}</p>
                          <Button variant="link" asChild className="p-0 h-auto self-start mt-4 text-sm">
                             <Link href="/news">Đọc thêm <ArrowRight className="h-4 w-4 ml-1" /></Link>
                          </Button>
                      </div>
                    </Card>
                  </MotionDiv>
                )
              })}
            </MotionDiv>
             <MotionDiv 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={variants}
                className="text-center mt-12">
                <Button asChild size="lg">
                    <Link href="/news">Xem tất cả tin tức <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
            </MotionDiv>
        </div>
      </section>

      <section>
        <div className="container px-4 md:px-6">
           <MotionDiv 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ staggerChildren: 0.2 }}
            className="text-center space-y-4 mb-12">
            <MotionDiv variants={variants}>
              <Badge variant="outline">Khách hàng nói gì</Badge>
            </MotionDiv>
            <MotionDiv variants={variants}>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
                Chuyên nghiệp, tận tâm và chất lượng vượt trội
              </h2>
            </MotionDiv>
          </MotionDiv>
           <MotionDiv 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            variants={variants}>
            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              className="w-full max-w-5xl mx-auto"
            >
              <CarouselContent>
                {testimonials.map((testimonial) => {
                  const testimonialImage = placeholderImages.placeholderImages.find(
                    (img) => img.id === testimonial.imageId
                  );
                  return (
                    <CarouselItem key={testimonial.name} className="md:basis-1/2 lg:basis-1/3">
                      <div className="p-4 h-full">
                        <Card className="flex flex-col h-full text-center shadow-lg">
                          <CardContent className="p-8 flex-grow flex flex-col items-center justify-center">
                             <Avatar className="h-20 w-20 mb-4 border-4 border-accent">
                              <AvatarImage
                                src={testimonialImage?.imageUrl}
                                alt={testimonial.name}
                                data-ai-hint={testimonialImage?.imageHint}
                              />
                              <AvatarFallback>
                                {testimonial.name.charAt(0)}
                              </AvatarFallback>
                            </Avatar>
                             <p className="text-sm text-muted-foreground mb-4">
                              {testimonial.company}
                            </p>
                            <q className="italic text-muted-foreground flex-grow">
                              {testimonial.quote}
                            </q>
                          </CardContent>
                           <CardHeader className="bg-secondary/50 p-4 border-t">
                            <CardTitle className="text-base">{testimonial.name}</CardTitle>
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
           <MotionDiv 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={variants}
            className="text-center mt-8">
             <Button asChild variant="link" className="text-base">
                <Link href="/clients">Xem tất cả đánh giá <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
           </MotionDiv>
        </div>
      </section>

       <section className="bg-secondary">
        <div className="container px-4 md:px-6 text-center">
            <MotionDiv 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.5 }}
              variants={variants}
            >
              <h2 className="text-2xl font-bold tracking-tighter sm:text-3xl mb-8">
                Đối Tác Tin Cậy Của Các Thương Hiệu Hàng Đầu
              </h2>
            </MotionDiv>
          <MotionDiv 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ staggerChildren: 0.1 }}
            className="flex flex-wrap justify-center items-center gap-x-12 gap-y-8">
            {partners.map((partner) => {
              const partnerImage = placeholderImages.placeholderImages.find(img => img.id === partner.imageId);
              return (
              <MotionDiv variants={variants} key={partner.name} title={partner.name} className="grayscale opacity-60 hover:opacity-100 hover:grayscale-0 transition-all duration-300">
                <Image
                  src={partnerImage?.imageUrl || "https://picsum.photos/seed/partner/150/70"}
                  alt={partner.name}
                  data-ai-hint={partnerImage?.imageHint}
                  width={140}
                  height={50}
                  className="object-contain"
                />
              </MotionDiv>
            )})}
          </MotionDiv>
        </div>
      </section>

      <section>
        <div className="container px-4 md:px-6">
          <MotionDiv 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.5 }}
            variants={variants}
            className="bg-primary text-primary-foreground rounded-2xl p-8 md:p-16">
            <div className="max-w-3xl mx-auto text-center space-y-6">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
                Sẵn sàng để bắt đầu dự án của bạn?
              </h2>
              <p className="text-primary-foreground/80 md:text-lg">
                Hãy để Antcons đồng hành cùng bạn kiến tạo nên những công trình mơ ước. Liên hệ ngay với chúng tôi để nhận được sự tư vấn chuyên nghiệp và báo giá chi tiết nhất.
              </p>
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold shadow-lg transition-transform hover:scale-105">
                <Link href="/contact">Liên hệ ngay</Link>
              </Button>
            </div>
          </MotionDiv>
        </div>
      </section>
    </div>
  );
}
