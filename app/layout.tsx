import type { Metadata } from "next";
import "./globals.css";
import { Header, Footer } from "@/components/layout";
import { VoiceAssistant } from "@/components";

export const metadata: Metadata = {
  title: "梁上飞虹，檐下人家 - 弘扬优秀传统文化",
  description: "通过数据可视化技术展示中国古代桥梁、民居等建筑瑰宝，挖掘冷门但高价值的文化潜力城市",
  keywords: ["古建筑", "桥梁", "民居", "文化遗产", "数据可视化", "中国传统文化"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Serif+SC:wght@400;500;600;700&family=Noto+Sans+SC:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen bg-ancient-cream font-sans antialiased">
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
          <VoiceAssistant />
        </div>
      </body>
    </html>
  );
}
