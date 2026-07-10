import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { SavedProvider } from "@/context/SavedContext";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Toaster } from "sonner";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "KaarYab Afghanistan",
  description: "فرصت‌یاب افغانستانی",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <body className={`${inter.className}`}>
        <ThemeProvider>
          <SavedProvider>
            {children}
            <Toaster position="top-center" richColors />
          </SavedProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}