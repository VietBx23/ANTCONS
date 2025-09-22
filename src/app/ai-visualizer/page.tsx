import { Sparkles } from "lucide-react";
import { VisualizerForm } from "./visualizer-form";

export default function AIVisualizerPage() {
  return (
    <div className="bg-background pt-16">
      <section className="bg-secondary">
        <div className="container px-4 md:px-6 py-16 text-center">
          <Sparkles className="mx-auto h-12 w-12 text-accent" />
          <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl mt-4">
            AI Project Visualizer
          </h1>
          <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl mt-4">
            Trực quan hóa dự án của bạn. Tải lên bản vẽ, mô tả ý tưởng, và để
            AI kiến tạo hình ảnh công trình hoàn thiện cho bạn.
          </p>
        </div>
      </section>

      <section>
        <div className="container px-4 md:px-6">
          <div className="max-w-4xl mx-auto">
            <VisualizerForm />
          </div>
        </div>
      </section>
    </div>
  );
}
