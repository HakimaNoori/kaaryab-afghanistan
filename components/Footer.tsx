import Link from 'next/link';
import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-zinc-900 text-zinc-400 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-9 h-9 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center text-white font-bold text-2xl">
                ک
              </div>
              <div className="text-white text-2xl font-bold">KaarYab</div>
            </div>
            <p className="text-sm leading-relaxed">
              پلتفرمی برای اتصال جوانان افغانستان به فرصت‌های شغلی، آموزشی و رشد حرفه‌ای.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">لینک‌های سریع</h4>
            <div className="space-y-2 text-sm">
              <Link href="/opportunities" className="hover:text-white block">همه فرصت‌ها</Link>
              <Link href="/add-opportunity" className="hover:text-white block">ثبت فرصت</Link>
              <Link href="/saved" className="hover:text-white block">فرصت‌های ذخیره شده</Link>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">دسته‌بندی‌ها</h4>
            <div className="space-y-2 text-sm">
              <p>شغل</p>
              <p>اینترنشیپ</p>
              <p>بورسیه</p>
              <p>دوره آنلاین</p>
              <p>کار ریموت</p>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">ارتباط با ما</h4>
            <p className="text-sm mb-4">پیشنهاد، انتقاد یا همکاری دارید؟</p>
            <Link
              href="/contact"
              className="inline-block bg-white/10 hover:bg-white/20 transition px-6 py-3 rounded-2xl text-sm"
            >
              تماس با ما
            </Link>
          </div>
        </div>

        <div className="border-t border-zinc-800 mt-16 pt-8 text-center text-xs flex flex-col md:flex-row justify-between items-center gap-4">
          <p>© ۱۴۰۵ KaarYab Afghanistan - ساخته شده با ❤️ برای افغانستان</p>
          <p className="flex items-center gap-1">
            Made with <Heart className="w-4 h-4 text-red-500" /> for Afghan Youth
          </p>
        </div>
      </div>
    </footer>
  );
}
