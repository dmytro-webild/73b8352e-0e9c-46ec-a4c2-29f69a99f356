import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Open_Sans } from "next/font/google";



export const metadata: Metadata = {
  title: 'Kennal Beach Resort | Nghỉ dưỡng biển đẳng cấp tại Phú Yên',
  description: 'Khách sạn nghỉ dưỡng Kennal Beach với 100% view biển, bãi biển an toàn và hải sản tuyển chọn. Điểm đến hoàn hảo tại Phú Yên.',
  openGraph: {
    "title": "Kennal Beach Resort",
    "description": "Nghỉ dưỡng thiên nhiên tại Kennal Beach, Phú Yên.",
    "siteName": "Kennal Beach"
  },
};

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});
const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${inter.variable} ${openSans.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
