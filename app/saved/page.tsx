'use client';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import OpportunityCard from '@/components/opportunity/OpportunityCard';
import { useSaved } from '@/context/SavedContext';
import Link from 'next/link';
import { Heart } from 'lucide-react';

export default function SavedPage() {
    const { savedOpportunities } = useSaved();

    return (
        <>
            <Navbar />
            <div className="min-h-screen pt-8 pb-20">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex items-center gap-4 mb-10">
                        <Heart className="w-10 h-10 text-red-500" />
                        <div>
                            <h1 className="text-5xl font-bold">فرصت‌های ذخیره شده</h1>
                            <p className="text-zinc-600 dark:text-zinc-400 mt-2">
                                {savedOpportunities.length} فرصت ذخیره کرده‌اید
                            </p>
                        </div>
                    </div>

                    {savedOpportunities.length > 0 ? (
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {savedOpportunities.map(opp => (
                                <OpportunityCard key={opp.id} opportunity={opp} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-24 bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800">
                            <Heart className="w-20 h-20 mx-auto text-zinc-300 dark:text-zinc-700 mb-6" />
                            <h3 className="text-2xl font-semibold mb-3">هنوز چیزی ذخیره نکرده‌اید</h3>
                            <p className="text-zinc-600 dark:text-zinc-400 mb-8 max-w-md mx-auto">
                                فرصت‌های مورد علاقه‌ات رو ذخیره کن تا بعداً راحت‌تر پیدا کنی
                            </p>
                            <Link
                                href="/opportunities"
                                className="bg-emerald-600 text-white px-8 py-4 rounded-2xl inline-block hover:bg-emerald-700 transition"
                            >
                                دیدن همه فرصت‌ها
                            </Link>
                        </div>
                    )}
                </div>
            </div>
            <Footer />
        </>
    );
}