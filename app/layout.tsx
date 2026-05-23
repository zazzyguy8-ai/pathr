import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { PathrProvider } from "@/lib/store";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Pathr — Find work that fits your life",
  description: "AI-powered career discovery for modern people. Swipe through personalized career paths matched to your personality and goals.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#fafafa",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geist.variable} h-full`}>
      <body className="min-h-full flex flex-col">
        <PathrProvider>
          <div className="mx-auto w-full max-w-md flex-1 flex flex-col relative">
            {children}
          </div>
        </PathrProvider>
      </body>
    </html>
  );
}
