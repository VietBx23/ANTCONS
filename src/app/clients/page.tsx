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
import placeholderImages from "@/lib/placeholder-images.json";
import { Award, ShieldCheck, Star } from "lucide-react";

export default function ClientsPage() {
  return (
    <div className="bg-background pt-16">
      <section className="bg-secondary">
        <div className="container px-4 md:px-6 py-16 text-center">
          <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
            Khách Hàng &amp; Đối Tác
          </h1>
          <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl mt-4">
            Niềm tin của khách hàng và sự hợp tác bền chặt với các đối tác là nền tảng cho thành công của Antcons.
          </p>
        </div>
      </section>

      <section>
        <div className="container px-4 md:px-6">
          <div className="mx-auto max-w-3xl text-center space-y-4 mb-12">
            <Badge variant="outline">Feedback khách hàng</Badge>
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
              Khách Hàng Tiêu Biểu Nói Gì?
            </h2>
          </div>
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
                  <CarouselItem key={testimonial.name} className="md:basis-1/2">
                    <div className="p-4 h-full">
                      <Card className="flex flex-col h-full shadow-sm">
                        <CardContent className="p-6 flex-grow space-y-4">
                          <div className="flex text-accent">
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
                        <CardHeader className="flex flex-row items-center gap-4 pt-0 p-6 bg-secondary/50">
                          <Avatar className="h-12 w-12">
                            <AvatarImage
                              src={testimonialImage?.imageUrl}
                              alt={testimonial.name}
                              data-ai-hint={testimonialImage?.imageHint}
                            />
                            <AvatarFallback>
                              {testimonial.name.charAt(0)}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <CardTitle className="text-base">{testimonial.name}</CardTitle>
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
        </div>
      </section>

      <section className="bg-secondary">
        <div className="container px-4 md:px-6">
          <div className="mx-auto max-w-3xl text-center space-y-4 mb-12">
            <Badge variant="outline">Đối tác lớn</Badge>
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
              Đối Tác Đồng Hành
            </h2>
             <p className="max-w-[700px] mx-auto text-muted-foreground md:text-xl/relaxed">
              Chúng tôi tự hào là đối tác tin cậy của các thương hiệu hàng đầu trong nhiều lĩnh vực.
            </p>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 lg:gap-16">
            {partners.map((partner) => {
              const partnerImage = placeholderImages.placeholderImages.find(
                (img) => img.id === partner.imageId
              );
              return (
                <div key={partner.name} title={partner.name} className="grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-300">
                  <Image
                    src={partnerImage?.imageUrl || "https://picsum.photos/seed/partner/150/70"}
                    alt={partner.name}
                    data-ai-hint={partnerImage?.imageHint}
                    width={150}
                    height={70}
                    className="object-contain"
                  />
                </div>
              );
            })}
          </div>
        </div>
      </section>
      
      <section>
        <div className="container px-4 md:px-6">
           <div className="mx-auto max-w-3xl text-center space-y-4 mb-12">
            <Badge variant="outline">Chứng nhận &amp; Giải thưởng</Badge>
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
              Khẳng Định Năng Lực
            </h2>
          </div>
           <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
             <Card className="flex flex-col sm:flex-row items-center p-6 gap-6 text-center sm:text-left">
                <ShieldCheck className="w-16 h-16 text-accent flex-shrink-0" />
                <div>
                  <h3 className="font-headline text-xl font-semibold">Chứng chỉ ISO 9001:2015</h3>
                  <p className="text-muted-foreground mt-1">Hệ thống quản lý chất lượng đạt chuẩn quốc tế, đảm bảo quy trình chuyên nghiệp.</p>
                </div>
             </Card>
              <Card className="flex flex-col sm:flex-row items-center p-6 gap-6 text-center sm:text-left">
                <Award className="w-16 h-16 text-accent flex-shrink-0" />
                <div>
                  <h3 className="font-headline text-xl font-semibold">Năng Lực Xây Dựng Hạng I</h3>
                  <p className="text-muted-foreground mt-1">Minh chứng năng lực và kinh nghiệm thực hiện các dự án quy mô lớn, phức tạp.</p>
                </div>
             </Card>
           </div>
        </div>
      </section>

    </div>
  );
}
