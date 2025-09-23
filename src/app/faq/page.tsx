
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqs } from "@/lib/data";
import placeholderImagesData from "@/lib/placeholder-images.json";
import { MotionDiv } from "@/components/motion-div";
import { variants } from "@/lib/animations";
import { ParallaxBackground } from "@/components/parallax-background";

const placeholderImages = placeholderImagesData.placeholderImages;

export default function FAQPage() {
  const heroImage = placeholderImages.find((img) => img.id === "faq-hero");
  const separatorImage = placeholderImages.find((img) => img.id === 'about-story');

  return (
    <div className="bg-background">
      <section className="relative h-[50vh] flex items-center justify-center text-center text-white">
        <div className="absolute inset-0 bg-black/50 z-10" />
        <Image
          src={
            heroImage?.imageUrl ||
            "https://picsum.photos/seed/faq-hero/1920/1080"
          }
          alt={heroImage?.alt || "Question marks"}
          data-ai-hint={heroImage?.imageHint || "question marks"}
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
                Câu Hỏi Thường Gặp (FAQ)
              </h1>
            </MotionDiv>
            <MotionDiv variants={variants}>
              <p className="mx-auto max-w-[700px] text-white/90 md:text-xl">
                Giải đáp những thắc mắc phổ biến nhất về dịch vụ của Antcons.
              </p>
            </MotionDiv>
          </MotionDiv>
        </div>
      </section>

      <section className="py-0">
          <div className="relative h-64 w-full">
               <div className="absolute inset-0 bg-black/40 z-10" />
               <Image
                    src="https://images.unsplash.com/photo-1487958449943-2429e8be8625?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                    alt="Architectural plans and tools"
                    data-ai-hint="architectural plans"
                    fill
                    className="object-cover"
                />
          </div>
      </section>

      <section>
        <div className="container px-4 md:px-6">
          <MotionDiv
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            transition={{ staggerChildren: 0.1 }}
            className="max-w-4xl mx-auto"
          >
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <MotionDiv variants={variants} custom={index} key={index}>
                  <AccordionItem value={`item-${index}`} className="border-b">
                    <AccordionTrigger className="text-left text-lg font-semibold hover:no-underline">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground text-base pt-2">
                      <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: faq.answer }} />
                    </AccordionContent>
                  </AccordionItem>
                </MotionDiv>
              ))}
            </Accordion>
          </MotionDiv>
        </div>
      </section>
    </div>
  );
}
