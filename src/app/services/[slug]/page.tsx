
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';

import { services } from '@/lib/data';
import placeholderImagesData from '@/lib/placeholder-images.json';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { MotionDiv } from '@/components/motion-div';
import { variants } from '@/lib/animations';

const placeholderImages = placeholderImagesData.placeholderImages;

export async function generateStaticParams() {
  return services.map((service) => ({
    slug: service.slug,
  }));
}

export default function ServiceDetailPage({ params }: { params: { slug: string } }) {
  const service = services.find((s) => s.slug === params.slug);

  if (!service) {
    notFound();
  }

  const serviceImage = placeholderImages.find(img => img.id === service.imageId);

  return (
    <div className="bg-background pt-16">
      <section className="bg-secondary relative h-[50vh] flex items-center justify-center text-center">
        <div className="absolute inset-0 bg-black/60 z-10" />
        <Image 
            src={serviceImage?.imageUrl || `https://picsum.photos/seed/${service.slug}/1920/1080`}
            alt={service.title}
            data-ai-hint={serviceImage?.imageHint}
            fill
            className="object-cover"
            priority
        />
        <div className="container relative z-20 px-4 md:px-6">
            <MotionDiv 
                initial="hidden"
                animate="visible"
                transition={{ staggerChildren: 0.2 }}
                className="max-w-3xl mx-auto space-y-4"
            >
                <MotionDiv variants={variants}>
                    <Badge variant="outline" className="bg-background/20 text-white border-white/50">{service.title}</Badge>
                </MotionDiv>
                <MotionDiv variants={variants}>
                <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl text-white">
                    {service.title}
                </h1>
                </MotionDiv>
            </MotionDiv>
        </div>
      </section>

      <section>
        <div className="container px-4 md:px-6">
            <div className="max-w-4xl mx-auto">
                 <MotionDiv 
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ staggerChildren: 0.2 }}
                    className="prose prose-lg max-w-none text-muted-foreground prose-h2:text-foreground prose-h2:font-bold prose-h2:mb-4 prose-h2:border-b prose-h2:pb-2 prose-p:mb-6"
                >
                    <MotionDiv variants={variants}>
                        <p className="text-xl leading-relaxed">{service.description}</p>
                    </MotionDiv>
                    <MotionDiv variants={variants}>
                         <div dangerouslySetInnerHTML={{ __html: service.details }} />
                    </MotionDiv>
                    <MotionDiv variants={variants} className="mt-8 not-prose">
                         <Button asChild size="lg">
                            <Link href="/contact">
                                Đăng ký tư vấn dịch vụ <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                    </MotionDiv>
                 </MotionDiv>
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
