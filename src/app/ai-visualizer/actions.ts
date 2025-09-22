"use server";

import { visualizeProject } from '@/ai/flows/ai-project-visualization';
import { z } from 'zod';

const ActionInputSchema = z.object({
  projectPlanDataUri: z.string().startsWith("data:", { message: "File phải được tải lên." }),
  projectDescription: z.string().min(10, { message: "Mô tả dự án phải có ít nhất 10 ký tự." }),
});

export async function generateVisualization(prevState: any, formData: FormData) {
  const validatedFields = ActionInputSchema.safeParse({
    projectPlanDataUri: formData.get('projectPlanDataUri'),
    projectDescription: formData.get('projectDescription'),
  });

  if (!validatedFields.success) {
    return {
      success: false,
      message: validatedFields.error.flatten().fieldErrors,
      imageUrl: "",
    };
  }
  
  try {
    const result = await visualizeProject(validatedFields.data);

    if (result.visualization.imageUrl) {
      return {
        success: true,
        message: 'Visualization generated successfully.',
        imageUrl: result.visualization.imageUrl,
      };
    } else {
      return {
        success: false,
        message: 'Không thể tạo hình ảnh. AI không trả về kết quả.',
        imageUrl: "",
      };
    }
  } catch (error) {
    console.error("AI Visualization Error:", error);
    return {
      success: false,
      message: 'Đã có lỗi xảy ra trong quá trình tạo ảnh. Vui lòng thử lại.',
      imageUrl: "",
    };
  }
}
