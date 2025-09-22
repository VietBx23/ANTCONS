"use server";

import * as z from "zod";

const formSchema = z.object({
  name: z.string().min(2, { message: "Họ tên phải có ít nhất 2 ký tự." }),
  phone: z.string().regex(/^[0-9]{10,11}$/, { message: "Số điện thoại không hợp lệ." }),
  email: z.string().email({ message: "Địa chỉ email không hợp lệ." }),
  message: z.string().min(10, { message: "Nội dung yêu cầu phải có ít nhất 10 ký tự." }),
});

export async function submitContactForm(formData: FormData) {
  const rawFormData = {
    name: formData.get("name"),
    email: formData.get("email"),
    phone: formData.get("phone"),
    message: formData.get("message"),
  };

  const validation = formSchema.safeParse(rawFormData);

  if (!validation.success) {
    return {
      success: false,
      message: validation.error.errors.map((e) => e.message).join(", "),
    };
  }

  try {
    // In a real application, you would send an email, save to a database, etc.
    console.log("New contact form submission:", validation.data);

    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    return {
      success: true,
      message: "Yêu cầu đã được gửi thành công.",
    };
  } catch (error) {
    console.error("Error submitting contact form:", error);
    return {
      success: false,
      message: "Đã có lỗi xảy ra từ máy chủ. Vui lòng thử lại sau.",
    };
  }
}
