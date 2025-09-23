
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { newsArticles } from "@/lib/data";
import placeholderImagesData from "@/lib/placeholder-images.json";
import { ArrowRight, CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MotionDiv } from "@/components/motion-div";
import { variants } from "@/lib/animations";

const placeholderImages = placeholderImagesData.placeholderImages;

export default function NewsPage() {
  const heroImage = placeholderImages.find(img => img.id === 'blueprint-bg');

  return (
    <div className="bg-background">
      <section className="relative h-[50vh] flex items-center justify-center text-center text-white">
        <div className="absolute inset-0 bg-black/50 z-10" />
        <Image
          src={heroImage?.imageUrl || "https://picsum.photos/seed/news-hero/1920/1080"}
          alt={heroImage?.alt || "Construction tools"}
          data-ai-hint={heroImage?.imageHint || "construction tools"}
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
                Tin Tức & Kiến Thức
              </h1>
            </MotionDiv>
            <MotionDiv variants={variants}>
              <p className="mx-auto max-w-[700px] text-white/90 md:text-xl">
                Cập nhật những tin tức mới nhất và kiến thức chuyên sâu về ngành xây dựng và kiến trúc.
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
            viewport={{ once: true, amount: 0.1 }}
            transition={{ staggerChildren: 0.15 }}
            className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-8">
               <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl border-b pb-4">
                Bài viết mới nhất
              </h2>
              {newsArticles.map((article, i) => {
                 const articleImage = placeholderImages.find(
                  (img) => img.id === article.imageId
                );
                return (
                  <MotionDiv variants={variants} custom={i} key={article.title}>
                    <Card className="flex flex-col md:flex-row overflow-hidden group transition-shadow hover:shadow-lg bg-card border">
                      <div className="md:w-2/5 relative aspect-video md:aspect-auto">
                        <Image
                          src={articleImage?.imageUrl || "https://picsum.photos/seed/news/400/250"}
                          alt={article.title}
                          data-ai-hint={articleImage?.imageHint}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="md:w-3/5 flex flex-col p-6">
                          <Badge variant="outline" className="w-fit">{article.category}</Badge>
                          <h3 className="text-xl font-bold mt-2 mb-2 group-hover:text-primary transition-colors">
                              <Link href="#">{article.title}</Link>
                          </h3>
                          <div className="text-sm text-muted-foreground flex items-center gap-2 mb-3">
                              <CalendarDays className="h-4 w-4" />
                              <span>{article.date}</span>
                          </div>
                          <p className="text-muted-foreground text-base flex-grow line-clamp-3">{article.excerpt}</p>
                          <Button variant="link" asChild className="p-0 h-auto self-start mt-4">
                             <Link href="#">Đọc thêm <ArrowRight className="h-4 w-4 ml-1" /></Link>
                          </Button>
                      </div>
                    </Card>
                  </MotionDiv>
                )
              })}
            </div>

            <aside className="space-y-8">
               <div className="sticky top-24">
                <MotionDiv
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ staggerChildren: 0.2 }}
                >
                    <MotionDiv variants={variants}>
                        <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl border-b pb-4 mb-8">
                            Danh mục
                        </h2>
                    </MotionDiv>
                    <ul className="space-y-3">
                    {["Xu hướng kiến trúc", "Mẹo & kinh nghiệm xây dựng", "Tin ngành xây dựng", "Phân tích dự án"].map((category, i) => (
                        <MotionDiv variants={variants} custom={i} key={category}>
                        <li>
                        <Link href="#" className="flex justify-between items-center text-muted-foreground hover:text-primary group">
                            <span>{category}</span>
                            <ArrowRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </Link>
                        </li>
                        </MotionDiv>
                    ))}
                    </ul>
                </MotionDiv>
               </div>
            </aside>
          </MotionDiv>
        </div>
      </section>
    </div>
  );
}

    