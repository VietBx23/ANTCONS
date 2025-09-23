
import type { Metadata } from "next";
import { Toaster } from "@/components/ui/toaster";
import "./globals.css";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Be_Vietnam_Pro } from "next/font/google";
import { FloatingButtons } from "@/components/layout/floating-buttons";

const beVietnamPro = Be_Vietnam_Pro({
  weight: ["400", "500", "600", "700", "800"],
  subsets: ["latin", "vietnamese"],
  variable: "--font-sans",
  display: 'swap',
});

const iconUrl = "https://static.wixstatic.com/media/9671d8_32bf14cba5e846c587e51a4df4e9e0c6~mv2.png";

export const metadata: Metadata = {
  title: "Công ty TNHH Dịch Vụ Tư Vấn Thiết Kế Xây Dựng Ant cons | công ty xây dựng",
  description: "ANT Cons - Công ty TNHH Dịch Vụ Tư Vấn Thiết Kế Xây Dựng Ant cons Thi công thành công nhiều dự án lớn nhỏ, công ty xây nhà từ các công trình dân dụng như nhà ở, chung cư, văn phòng,… đến các công trình công nghiệp, hạ tầng,…",
  icons: {
    icon: [
      { url: `${iconUrl}/v1/fill/w_32,h_32,lg_1,usm_0.66_1.00_0.01/9671d8_32bf14cba5e846c587e51a4df4e9e0c6~mv2.png`, sizes: '32x32', type: 'image/png' },
      { url: `${iconUrl}/v1/fill/w_192,h_192,lg_1,usm_0.66_1.00_0.01/9671d8_32bf14cba5e846c587e51a4df4e9e0c6~mv2.png`, sizes: '192x192', type: 'image/png' }
    ],
    shortcut: `${iconUrl}/v1/fill/w_32,h_32,lg_1,usm_0.66_1.00_0.01/9671d8_32bf14cba5e846c587e51a4df4e9e0c6~mv2.png`,
    apple: `${iconUrl}/v1/fill/w_180,h_180,lg_1,usm_0.66_1.00_0.01/9671d8_32bf14cba5e846c587e51a4df4e9e0c6~mv2.png`,
  },
  openGraph: {
    title: "Công ty TNHH Dịch Vụ Tư Vấn Thiết Kế Xây Dựng Ant cons | công ty xây dựng | 49 Đường số 8, Phường Bình Hưng Hòa, Quận Bình Tân, Thành phố Hồ Chí Minh",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body className={`${beVietnamPro.variable} font-sans antialiased bg-background text-foreground`}>
        <Header />
        <main>{children}</main>
        <Footer />
        <Toaster />
        <FloatingButtons />
      </body>
    </html>
  );
}
