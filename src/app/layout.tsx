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

export const metadata: Metadata = {
  title: "Antcons Digital",
  description: "Kiến tạo công trình – Xây dựng tương lai",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" className="dark" suppressHydrationWarning>
      <body className={`${beVietnamPro.variable} font-sans antialiased bg-background text-foreground`}>
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <Toaster />
        <FloatingButtons />
      </body>
    </html>
  );
}
