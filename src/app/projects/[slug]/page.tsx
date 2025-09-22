
import { notFound } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';

import { projects } from '@/lib/data';
import placeholderImagesData from '@/lib/placeholder-images.json';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Button } from '@/components/ui/button';
import { Calendar, Maximize, MapPin, ArrowLeft } from 'lucide-react';
import { MotionDiv } from '@/components/motion-div';
import { variants } from '@/lib/animations';

const placeholderImages = placeholderImagesData.placeholderImages;

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export default function ProjectDetailPage({ params }: { params: { slug: string } }) {
  const project = projects.find((p) => p.slug === params.slug);

  if (!project) {
    notFound();
  }
  
  const otherProjects = projects.filter(p => p.slug !== params.slug).slice(0, 3);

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
                <Badge variant="outline">{project.category}</Badge>
            </MotionDiv>
            <MotionDiv variants={variants}>
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
                {project.title}
              </h1>
            </MotionDiv>
          </MotionDiv>
        </div>
      </section>

      <section>
        <div className="container px-4 md:px-6">
            <MotionDiv 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                transition={{ staggerChildren: 0.2 }}
                className="grid lg:grid-cols-3 gap-12"
            >
                <MotionDiv variants={variants} className="lg:col-span-2">
                    <Carousel className="w-full mb-8 rounded-lg overflow-hidden border shadow-lg">
                        <CarouselContent>
                            {project.images.map(imageId => {
                                const image = placeholderImages.find(img => img.id === imageId);
                                return (
                                    <CarouselItem key={imageId}>
                                        <div className="aspect-video relative">
                                            <Image 
                                                src={image?.imageUrl || `https://picsum.photos/seed/${imageId}/800/450`}
                                                alt={image?.alt || project.title}
                                                data-ai-hint={image?.imageHint}
                                                fill
                                                className="object-cover"
                                            />
                                        </div>
                                    </CarouselItem>
                                )
                            })}
                        </CarouselContent>
                         <CarouselPrevious className="hidden sm:flex left-4" />
                         <CarouselNext className="hidden sm:flex right-4" />
                    </Carousel>
                    <div className="prose prose-lg max-w-none text-muted-foreground">
                        <h2 className="text-2xl font-bold text-foreground mb-4 border-b pb-2">Mô tả dự án</h2>
                        <p>{project.description}</p>
                    </div>
                </MotionDiv>

                <MotionDiv variants={variants} className="lg:col-span-1">
                    <div className="sticky top-24">
                        <Card className="bg-card border shadow-sm">
                            <CardHeader>
                                <CardTitle>Thông tin chi tiết</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                               <div className="flex items-start gap-3">
                                 <Maximize className="w-5 h-5 text-primary flex-shrink-0 mt-1"/>
                                 <div>
                                    <h3 className="font-semibold text-card-foreground">Diện tích:</h3>
                                    <p className="text-muted-foreground">{project.info.area}</p>
                                 </div>
                               </div>
                               <div className="flex items-start gap-3">
                                <Calendar className="w-5 h-5 text-primary flex-shrink-0 mt-1"/>
                                 <div>
                                    <h3 className="font-semibold text-card-foreground">Thời gian:</h3>
                                    <p className="text-muted-foreground">{project.info.duration}</p>
                                 </div>
                               </div>
                               <div className="flex items-start gap-3">
                                <MapPin className="w-5 h-5 text-primary flex-shrink-0 mt-1"/>
                                 <div>
                                    <h3 className="font-semibold text-card-foreground">Vị trí:</h3>
                                    <p className="text-muted-foreground">{project.info.location}</p>
                                 </div>
                               </div>
                            </CardContent>
                        </Card>
                        <Button asChild variant="outline" className="w-full mt-6">
                            <Link href="/projects">
                                <ArrowLeft className="h-4 w-4 mr-2" />
                                Quay lại danh sách dự án
                            </Link>
                        </Button>
                    </div>
                </MotionDiv>
            </MotionDiv>
        </div>
      </section>

      <section className="bg-secondary">
          <div className="container px-4 md:px-6">
            <MotionDiv
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={variants}
            >
                <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl text-center mb-12">Các dự án khác</h2>
            </MotionDiv>
            <MotionDiv 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                transition={{ staggerChildren: 0.1 }}
                className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {otherProjects.map((p, i) => {
                    const projectImage = placeholderImages.find(img => img.id === p.imageId);
                    return (
                        <MotionDiv variants={variants} custom={i} key={p.slug}>
                            <Link href={`/projects/${p.slug}`} className="block group">
                            <Card className="overflow-hidden shadow-lg bg-card border h-full transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
                                <CardContent className="p-0">
                                <div className="relative aspect-[4/3]">
                                    <Image
                                    src={projectImage?.imageUrl || "https://picsum.photos/seed/project/400/300"}
                                    alt={p.title}
                                    data-ai-hint={projectImage?.imageHint}
                                    fill
                                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                                </div>
                                <div className="p-6">
                                    <Badge variant="secondary" className="mb-2">
                                    {p.category}
                                    </Badge>
                                    <h3 className="font-bold text-lg group-hover:text-primary transition-colors">
                                    {p.title}
                                    </h3>
                                    <p className="text-sm text-muted-foreground">
                                    {p.info.location}
                                    </p>
                                </div>
                                </CardContent>
                            </Card>
                            </Link>
                        </MotionDiv>
                    )
                })}
            </MotionDiv>
          </div>
      </section>
    </div>
  );
}
