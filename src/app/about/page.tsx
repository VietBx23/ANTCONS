
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { teamMembers, commitments } from "@/lib/data";
import placeholderImagesData from "@/lib/placeholder-images.json";
import { Handshake, Lightbulb, ShieldCheck, UserCheck, Award } from "lucide-react";
import { MotionDiv } from "@/components/motion-div";
import { variants } from "@/lib/animations";
import { ParallaxBackground } from "@/components/parallax-background";

const placeholderImages = placeholderImagesData.placeholderImages;

export default function AboutPage() {
  const coreValues = [
    { title: "Uy tín", description: "Luôn đặt chữ tín lên hàng đầu trong mọi hoạt động.", icon: ShieldCheck },
    { title: "Chuyên nghiệp", description: "Quy trình làm việc rõ ràng, đội ngũ chuyên môn cao.", icon: UserCheck },
    { title: "Sáng tạo", description: "Không ngừng đổi mới để tạo ra các giải pháp tối ưu.", icon: Lightbulb },
    { title: "Hợp tác lâu dài", description: "Xây dựng mối quan hệ bền vững với khách hàng và đối tác.", icon: Handshake },
  ];

  const aboutMainImage = placeholderImages.find(img => img.id === 'about-main');
  const heroImage = placeholderImages.find(img => img.id === 'about-story');


  return (
    <div className="bg-background">
      <section className="relative h-[50vh] flex items-center justify-center text-center text-white">
        <div className="absolute inset-0 bg-black/50 z-10" />
        <Image
          src={heroImage?.imageUrl || "https://picsum.photos/seed/about-hero/1920/1080"}
          alt={heroImage?.alt || "Antcons Team"}
          data-ai-hint={heroImage?.imageHint || "team collaboration"}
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
              <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
                Về Antcons
              </h1>
            </MotionDiv>
            <MotionDiv variants={variants}>
              <p className="mx-auto max-w-[700px] text-white/90 md:text-xl">
                Kiến tạo công trình – Xây dựng tương lai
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
            viewport={{ once: true, amount: 0.2 }}
            transition={{ staggerChildren: 0.2 }}
            className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <MotionDiv variants={variants} className="space-y-6">
              <Badge variant="outline">Câu chuyện thương hiệu</Badge>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
                Chất lượng – Uy tín – Bền vững
              </h2>
              <p className="text-muted-foreground text-lg">
                Antcons được thành lập từ năm 2010 với định hướng trở thành công ty xây dựng hàng đầu Việt Nam, áp dụng những công nghệ tiên tiến và quy trình quản lý chuyên nghiệp. Triết lý của chúng tôi xoay quanh ba trụ cột chính: Chất lượng công trình là ưu tiên số một, Uy tín với khách hàng và đối tác là tài sản vô giá, và hướng tới sự phát triển Bền vững cho cộng đồng và môi trường.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-xl font-semibold mb-2">Tầm nhìn</h3>
                  <p className="text-muted-foreground">
                    Trở thành thương hiệu dẫn đầu trong ngành xây dựng tại Việt Nam và vươn tầm khu vực, tiên phong trong các giải pháp xây dựng thông minh và bền vững.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">Sứ mệnh</h3>
                  <p className="text-muted-foreground">
                    Mang đến giải pháp xây dựng hiện đại, an toàn, tiết kiệm chi phí và tối ưu công năng cho mọi khách hàng, góp phần tạo nên những công trình mang giá trị vượt thời gian.
                  </p>
                </div>
              </div>
            </MotionDiv>
            <MotionDiv variants={variants} className="relative h-[400px] w-full lg:h-[500px]">
              <Image
                src={aboutMainImage?.imageUrl || "https://picsum.photos/seed/about-main/600/800"}
                alt={aboutMainImage?.alt || "Antcons Team Meeting"}
                data-ai-hint={aboutMainImage?.imageHint || "architect meeting"}
                fill
                className="rounded-xl object-cover shadow-lg"
              />
            </MotionDiv>
          </MotionDiv>
        </div>
      </section>

      <ParallaxBackground
        src="https://images.unsplash.com/photo-1729551610640-e8adee1172e3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxlbmdpbmVlcnMlMjBibHVlcHJpbnRzfGVufDB8fHx8MTc1ODYwODE5Mnww&ixlib=rb-4.1.0&q=80&w=1080"
        alt="Engineers reviewing blueprints"
        data-ai-hint="engineers blueprints"
        className="py-0"
      />

      <section className="bg-secondary">
        <div className="container px-4 md:px-6">
          <MotionDiv 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            transition={{ staggerChildren: 0.2 }}
            className="mx-auto max-w-3xl text-center space-y-4">
            <MotionDiv variants={variants}>
              <Badge variant="outline">Giá trị cốt lõi</Badge>
            </MotionDiv>
            <MotionDiv variants={variants}>
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl">
                Nền Tảng Cho Mọi Thành Công
              </h2>
            </MotionDiv>
          </MotionDiv>
          <MotionDiv
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            transition={{ staggerChildren: 0.1 }} 
            className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {coreValues.map((value, i) => {
              const Icon = value.icon;
              return (
              <MotionDiv variants={variants} custom={i} key={value.title}>
                <Card className="text-center py-6 h-full hover:-translate-y-2 transition-transform duration-300 bg-card border shadow-md hover:shadow-xl">
                  <CardHeader>
                    <Icon className="mx-auto h-10 w-10 text-accent" />
                    <CardTitle>{value.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-sm">{value.description}</p>
                  </CardContent>
                </Card>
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
            viewport={{ once: true, amount: 0.3 }}
            transition={{ staggerChildren: 0.2 }} 
            className="mx-auto max-w-3xl text-center space-y-4 mb-12">
            <MotionDiv variants={variants}>
              <Badge variant="outline">Cam kết của chúng tôi</Badge>
            </MotionDiv>
            <MotionDiv variants={variants}>
              <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
                Xây Dựng Niềm Tin Bền Vững
              </h2>
            </MotionDiv>
          </MotionDiv>
           <MotionDiv 
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ staggerChildren: 0.2 }}
              className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
             {commitments.map((commitment, i) => {
                const Icon = commitment.icon;
                return (
                 <MotionDiv variants={variants} custom={i} key={commitment.title}>
                   <Card className="p-6 text-center h-full bg-card border shadow-md hover:shadow-xl transition-shadow hover:-translate-y-2">
                      <Icon className="w-12 h-12 text-accent mx-auto mb-4" />
                        <h3 className="font-headline text-xl font-semibold">{commitment.title}</h3>
                        <p className="text-muted-foreground mt-2 text-sm">{commitment.description}</p>
                   </Card>
                 </MotionDiv>
                )
             })}
           </MotionDiv>
        </div>
      </section>

       <ParallaxBackground
        src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        alt="Construction site"
        data-ai-hint="construction site"
        className="py-0"
      />

      <section className="bg-secondary">
        <div className="container px-4 md:px-6">
          <MotionDiv 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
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
            transition={{ staggerChildren: 0.1 }}
            className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {teamMembers.map((member, i) => {
              const memberImage = placeholderImages.find(
                (img) => img.id === member.imageId
              );
              return (
                <MotionDiv variants={variants} custom={i} key={member.name}>
                  <Card className="overflow-hidden text-center group h-full bg-card border shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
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
                    <CardContent className="p-4 pt-0">
                       <p className="text-sm text-muted-foreground">{member.bio}</p>
                    </CardContent>
                  </Card>
                </MotionDiv>
              );
            })}
          </MotionDiv>
        </div>
      </section>
    </div>
  );
}
