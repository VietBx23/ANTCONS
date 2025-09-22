import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { services } from "@/lib/data";
import placeholderImages from "@/lib/placeholder-images.json";
import { ArrowRight, Sparkles } from "lucide-react";
import { MotionDiv } from "@/components/motion-div";
import { variants } from "@/lib/animations";

export default function ServicesPage() {
  return (
    <div className="bg-background pt-16">
      <section className="bg-secondary">
        <div className="container px-4 md:px-6 py-16 text-center">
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
              <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl">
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
              const serviceImage = placeholderImages.placeholderImages.find(
                (img) => img.id === service.imageId
              );
              return (
                <MotionDiv
                  key={service.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.3 }}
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
                      {service.details}
                    </p>
                    <Button asChild>
                      <Link href="/contact">
                        Đăng ký dịch vụ{" "}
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
                        "https://picsum.photos/seed/service/600/400"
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
            className="grid md:grid-cols-2 gap-8 items-center">
            <MotionDiv variants={variants} className="space-y-4">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
                Trực Quan Hóa Dự Án Của Bạn Với AI
              </h2>
              <p className="text-primary-foreground/80 md:text-lg">
                Tải lên bản vẽ và mô tả ý tưởng của bạn, công nghệ AI của chúng tôi sẽ tạo ra một hình ảnh trực quan về công trình hoàn thiện. Trải nghiệm tương lai của ngành xây dựng ngay hôm nay!
              </p>
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground font-bold gap-2">
                <Link href="/ai-visualizer">
                  <Sparkles className="h-5 w-5" />
                  Thử Ngay AI Visualizer
                </Link>
              </Button>
            </MotionDiv>
            <MotionDiv variants={variants} className="relative aspect-video rounded-xl overflow-hidden shadow-2xl">
                 <Image
                    src="https://picsum.photos/seed/aiviz/600/338"
                    alt="AI Visualization"
                    data-ai-hint="futuristic architecture"
                    fill
                    className="object-cover"
                  />
            </MotionDiv>
          </MotionDiv>
        </div>
      </section>
    </div>
  );
}
