import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { teamMembers } from "@/lib/data";
import placeholderImages from "@/lib/placeholder-images.json";
import { CheckCircle2 } from "lucide-react";

export default function AboutPage() {
  const coreValues = [
    "Uy tín",
    "Chuyên nghiệp",
    "Sáng tạo",
    "Hợp tác lâu dài",
  ];

  return (
    <div className="bg-background pt-16">
      <section className="bg-secondary">
        <div className="container px-4 md:px-6 py-16 text-center">
          <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl">
            Về Antcons
          </h1>
          <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl mt-4">
            Kiến tạo công trình – Xây dựng tương lai
          </p>
        </div>
      </section>

      <section>
        <div className="container px-4 md:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="space-y-6">
              <Badge variant="outline">Câu chuyện thương hiệu</Badge>
              <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
                Chất lượng – Uy tín – Bền vững
              </h2>
              <p className="text-muted-foreground">
                Antcons được thành lập từ năm 2010 với định hướng trở thành công
                ty xây dựng hàng đầu Việt Nam, áp dụng những công nghệ tiên
                tiến và quy trình quản lý chuyên nghiệp. Triết lý của chúng tôi
                xoay quanh ba trụ cột chính: Chất lượng công trình là ưu tiên
                số một, Uy tín với khách hàng và đối tác là tài sản vô giá, và
                hướng tới sự phát triển Bền vững cho cộng đồng và môi trường.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <h3 className="font-headline text-xl font-semibold mb-2">Tầm nhìn</h3>
                  <p className="text-muted-foreground">
                    Trở thành thương hiệu dẫn đầu trong ngành xây dựng tại Việt
                    Nam và vươn tầm khu vực, tiên phong trong các giải pháp
                    xây dựng thông minh và bền vững.
                  </p>
                </div>
                <div>
                  <h3 className="font-headline text-xl font-semibold mb-2">Sứ mệnh</h3>
                  <p className="text-muted-foreground">
                    Mang đến giải pháp xây dựng hiện đại, an toàn, tiết kiệm
                    chi phí và tối ưu công năng cho mọi khách hàng, góp phần
                    tạo nên những công trình mang giá trị vượt thời gian.
                  </p>
                </div>
              </div>
            </div>
            <div className="relative h-[400px] w-full lg:h-[500px]">
              <Image
                src="https://picsum.photos/seed/about-main/600/800"
                alt="Antcons Team Meeting"
                data-ai-hint="team meeting"
                fill
                className="rounded-xl object-cover shadow-lg"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-secondary">
        <div className="container px-4 md:px-6">
          <div className="mx-auto max-w-3xl text-center space-y-4">
            <Badge variant="outline">Giá trị cốt lõi</Badge>
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
              Nền Tảng Cho Mọi Thành Công
            </h2>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {coreValues.map((value) => (
              <Card key={value} className="text-center">
                <CardContent className="p-6">
                  <CheckCircle2 className="mx-auto h-10 w-10 text-accent mb-4" />
                  <p className="font-headline text-lg font-semibold">{value}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="container px-4 md:px-6">
          <div className="mx-auto max-w-3xl text-center space-y-4">
            <Badge variant="outline">Đội ngũ chuyên gia</Badge>
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl">
              Con Người Là Yếu Tố Then Chốt
            </h2>
            <p className="text-muted-foreground md:text-xl">
              Chúng tôi tự hào sở hữu đội ngũ kỹ sư, kiến trúc sư và chuyên gia
              giàu kinh nghiệm, nhiệt huyết và không ngừng học hỏi.
            </p>
          </div>
          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {teamMembers.map((member) => {
              const memberImage = placeholderImages.placeholderImages.find(
                (img) => img.id === member.imageId
              );
              return (
                <Card key={member.name} className="overflow-hidden text-center group">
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
                    <CardTitle className="font-headline text-lg">
                      {member.name}
                    </CardTitle>
                    <p className="text-accent font-semibold text-sm">
                      {member.role}
                    </p>
                  </CardHeader>
                  <CardContent className="p-4 pt-0">
                     <p className="text-sm text-muted-foreground">{member.bio}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
