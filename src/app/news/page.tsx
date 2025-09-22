import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { newsArticles } from "@/lib/data";
import placeholderImages from "@/lib/placeholder-images.json";
import { ArrowRight, CalendarDays } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NewsPage() {
  const mainArticle = newsArticles[0];
  const sideArticles = newsArticles.slice(1);

  const mainArticleImage = placeholderImages.placeholderImages.find(
    (img) => img.id === mainArticle.imageId
  );
  
  return (
    <div className="bg-background pt-16">
      <section className="bg-secondary">
        <div className="container px-4 md:px-6 py-16 text-center">
          <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
            Tin Tức &amp; Kiến Thức
          </h1>
          <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl mt-4">
            Cập nhật những tin tức mới nhất và kiến thức chuyên sâu về ngành xây dựng và kiến trúc.
          </p>
        </div>
      </section>

      <section>
        <div className="container px-4 md:px-6">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-8">
              <h2 className="font-headline text-2xl font-bold tracking-tighter sm:text-3xl border-b pb-4">
                Bài viết mới nhất
              </h2>
              {newsArticles.map((article) => {
                 const articleImage = placeholderImages.placeholderImages.find(
                  (img) => img.id === article.imageId
                );
                return (
                  <Card key={article.title} className="flex flex-col md:flex-row overflow-hidden group">
                     <div className="md:w-1/3 relative aspect-video md:aspect-auto">
                      <Image
                        src={articleImage?.imageUrl || "https://picsum.photos/seed/news/400/250"}
                        alt={article.title}
                        data-ai-hint={articleImage?.imageHint}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="md:w-2/3 flex flex-col p-6">
                        <Badge variant="outline" className="w-fit">{article.category}</Badge>
                        <h3 className="font-headline text-xl font-bold mt-2 mb-2 group-hover:text-primary transition-colors">
                            <Link href="#">{article.title}</Link>
                        </h3>
                        <div className="text-sm text-muted-foreground flex items-center gap-2 mb-3">
                            <CalendarDays className="h-4 w-4" />
                            <span>{article.date}</span>
                        </div>
                        <p className="text-muted-foreground text-base flex-grow">{article.excerpt}</p>
                        <Button variant="link" asChild className="p-0 h-auto self-start mt-4">
                           <Link href="#">Đọc thêm <ArrowRight className="h-4 w-4 ml-1" /></Link>
                        </Button>
                    </div>
                  </Card>
                )
              })}
            </div>

            <aside className="space-y-8">
               <div className="sticky top-24">
                <h2 className="font-headline text-2xl font-bold tracking-tighter sm:text-3xl border-b pb-4 mb-8">
                    Bài viết nổi bật
                </h2>
                <div className="space-y-6">
                    {newsArticles.slice(0, 3).map(article => {
                         const articleImage = placeholderImages.placeholderImages.find(
                            (img) => img.id === article.imageId
                          );
                        return (
                        <Link href="#" key={article.title} className="flex items-center gap-4 group">
                             <div className="w-24 h-16 relative flex-shrink-0 rounded-md overflow-hidden">
                                <Image
                                src={articleImage?.imageUrl || "https://picsum.photos/seed/news/100/100"}
                                alt={article.title}
                                data-ai-hint={articleImage?.imageHint}
                                fill
                                className="object-cover"
                                />
                            </div>
                            <div className="flex-grow">
                                <p className="font-semibold text-sm leading-snug group-hover:text-primary transition-colors">{article.title}</p>
                                <p className="text-xs text-muted-foreground mt-1">{article.date}</p>
                            </div>
                        </Link>
                    )})}
                </div>
               </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
