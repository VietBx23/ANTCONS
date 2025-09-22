"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { useFormState, useFormStatus } from "react-dom";
import { generateVisualization } from "./actions";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Loader2, Sparkles, UploadCloud, AlertCircle } from "lucide-react";

const initialState = {
  success: false,
  message: "",
  imageUrl: "",
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full gap-2">
      {pending ? (
        <>
          <Loader2 className="h-5 w-5 animate-spin" />
          Đang tạo hình ảnh...
        </>
      ) : (
        <>
          <Sparkles className="h-5 w-5" />
          Tạo hình ảnh
        </>
      )}
    </Button>
  );
}

export function VisualizerForm() {
  const [state, formAction] = useFormState(generateVisualization, initialState);
  const [file, setFile] = useState<File | null>(null);
  const [filePreview, setFilePreview] = useState<string | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
        if (selectedFile.size > 4 * 1024 * 1024) { // 4MB limit
            setFileError("Kích thước file không được vượt quá 4MB.");
            setFile(null);
            setFilePreview(null);
            return;
        }

      setFile(selectedFile);
      setFileError(null);
      const reader = new FileReader();
      reader.onloadend = () => {
        setFilePreview(reader.result as string);
      };
      reader.readAsDataURL(selectedFile);
    }
  };

  return (
    <form action={formAction}>
      <Card>
        <CardHeader>
          <CardTitle>Tạo hình ảnh dự án</CardTitle>
          <CardDescription>
            Điền thông tin bên dưới để AI tạo ra hình ảnh cho dự án của bạn.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="projectDescription">Mô tả dự án</Label>
            <Textarea
              id="projectDescription"
              name="projectDescription"
              placeholder="Ví dụ: Một biệt thự 2 tầng hiện đại với hồ bơi, sân vườn rộng, vật liệu chủ đạo là kính và gỗ."
              required
              className="min-h-[120px]"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="projectPlan">Bản vẽ hoặc kế hoạch dự án</Label>
             <input
                type="file"
                id="projectPlan"
                name="projectPlan"
                accept="image/*,.pdf"
                onChange={handleFileChange}
                className="hidden"
                ref={fileInputRef}
                required
              />
              <input type="hidden" name="projectPlanDataUri" value={filePreview || ""} />
             <div
                className="flex flex-col items-center justify-center w-full p-6 border-2 border-dashed rounded-lg cursor-pointer hover:bg-secondary transition-colors"
                onClick={() => fileInputRef.current?.click()}
              >
                <UploadCloud className="w-10 h-10 text-muted-foreground mb-2" />
                {file ? (
                    <p className="text-sm text-center">
                        <span className="font-semibold">{file.name}</span>
                        <span className="text-muted-foreground"> ({(file.size / 1024 / 1024).toFixed(2)} MB)</span>
                    </p>
                ) : (
                    <>
                        <p className="font-semibold">Nhấn để tải file lên</p>
                        <p className="text-xs text-muted-foreground">PNG, JPG, GIF hoặc PDF (tối đa 4MB)</p>
                    </>
                )}
            </div>
            {fileError && <p className="text-sm font-medium text-destructive">{fileError}</p>}
          </div>

        </CardContent>
        <CardFooter className="flex-col gap-4">
          <SubmitButton />
          {!state.success && state.message && (
             <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Lỗi!</AlertTitle>
                <AlertDescription>{state.message}</AlertDescription>
            </Alert>
          )}
        </CardFooter>
      </Card>

      {state.success && state.imageUrl && (
        <Card className="mt-8">
            <CardHeader>
                <CardTitle>Kết quả trực quan hóa</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="relative aspect-video w-full overflow-hidden rounded-lg border">
                    <Image
                        src={state.imageUrl}
                        alt="AI Generated Project Visualization"
                        fill
                        className="object-contain"
                    />
                </div>
            </CardContent>
             <CardFooter>
                <p className="text-sm text-muted-foreground">Đây là hình ảnh do AI tạo ra dựa trên thông tin bạn cung cấp.</p>
            </CardFooter>
        </Card>
      )}
    </form>
  );
}
