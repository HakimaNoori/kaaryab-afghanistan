import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import OpportunityCard from '@/components/opportunity/OpportunityCard';
import { initialOpportunities } from '@/data/opportunities';
import Link from 'next/link';
import { ArrowRight, Users, Award, Briefcase } from 'lucide-react';

export default function Home() {
  const featured = initialOpportunities.slice(0, 3);

  return (
    <>
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="pt-24 pb-20 bg-gradient-to-br from-zinc-900 via-zinc-950 to-black text-white">
          <div className="max-w-5xl mx-auto px-6 text-center">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full mb-6">
              <span className="text-emerald-400">🇦🇫</span>
              <span className="text-sm font-medium">فرصت برای جوانان افغانستان</span>
            </div>

            <h1 className="text-6xl md:text-7xl font-bold tracking-tighter mb-6">
              فرصت‌هاتو <span className="text-emerald-500">پیدا کن</span>
            </h1>
            <p className="text-xl md:text-2xl text-zinc-400 max-w-2xl mx-auto mb-10">
              شغل، بورسیه، اینترنشیپ و دوره‌های آنلاین رو در یک جا پیدا کن
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/opportunities"
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-10 py-4 rounded-2xl text-lg font-semibold flex items-center justify-center gap-3 group"
              >
                دیدن همه فرصت‌ها
                <ArrowRight className="group-hover:translate-x-1 transition" />
              </Link>
              <Link
                href="/add-opportunity"
                className="border border-white/30 hover:bg-white/10 px-10 py-4 rounded-2xl text-lg font-semibold transition"
              >
                ثبت فرصت جدید
              </Link>
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-12 border-b">
          <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-emerald-600">۱۲۰+</div>
              <div className="text-zinc-600 dark:text-zinc-400">فرصت فعال</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-emerald-600">۴۵۰+</div>
              <div className="text-zinc-600 dark:text-zinc-400">جوان موفق</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-emerald-600">۲۵</div>
              <div className="text-zinc-600 dark:text-zinc-400">سازمان همکار</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-emerald-600">۱۰۰٪</div>
              <div className="text-zinc-600 dark:text-zinc-400">رایگان</div>
            </div>
          </div>
        </section>

        {/* Featured Opportunities */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex justify-between items-end mb-10">
              <div>
                <h2 className="text-4xl font-bold">فرصت‌های ویژه</h2>
                <p className="text-zinc-600 dark:text-zinc-400 mt-2">جدیدترین و مهم‌ترین فرصت‌ها</p>
              </div>
              <Link href="/opportunities" className="flex items-center gap-2 text-emerald-600 hover:underline">
                همه فرصت‌ها <ArrowRight />
              </Link>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featured.map((opp) => (
                <OpportunityCard key={opp.id} opportunity={opp} />
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}