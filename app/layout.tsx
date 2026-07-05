import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SavedProvider } from "@/context/SavedContext";
import { Toaster } from "sonner";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "KaarYab Afghanistan | فرصت‌های شغلی و آموزشی",
  description: "پلتفرم فرصت‌یاب افغانستانی - شغل، بورسیه، اینترنشیپ و دوره‌های آنلاین",
  icons: { icon: "/favicon.ico" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" dir="rtl" className="dark">
      <body className={`${inter.className} bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 min-h-screen`}>
        <SavedProvider>
          {children}
          <Toaster position="top-center" richColors />
        </SavedProvider>
      </body>
    </html>
  );
}