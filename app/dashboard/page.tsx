'use client';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { initialOpportunities } from '@/data/opportunities';
import { useSaved } from '@/context/SavedContext';
import { Briefcase, GraduationCap, Users, Clock, TrendingUp, Heart } from 'lucide-react';

export default function DashboardPage() {
    const { savedOpportunities } = useSaved();

    const totalOpps = initialOpportunities.length;
    const internships = initialOpportunities.filter(o => o.category === 'Internship').length;
    const scholarships = initialOpportunities.filter(o => o.category === 'Scholarship').length;
    const remote = initialOpportunities.filter(o => o.type === 'Remote').length;

    const expiringSoon = initialOpportunities.filter(opp => {
        const deadline = new Date(opp.deadline);
        const today = new Date();
        const diffDays = Math.ceil((deadline.getTime() - today.getTime()) / (1000 * 3600 * 24));
        return diffDays <= 15 && diffDays > 0;
    });

    return (
        <>
            <Navbar />
            <div className="min-h-screen pt-8 pb-20 bg-zinc-50 dark:bg-zinc-950">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="mb-12">
                        <h1 className="text-5xl font-bold text-zinc-900 dark:text-white">داشبورد</h1>
                        <p className="text-zinc-600 dark:text-zinc-400 mt-2">خلاصه وضعیت فرصت‌ها</p>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
                        <div className="bg-white dark:bg-zinc-900 rounded-3xl p-8 border border-zinc-200 dark:border-zinc-800">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-zinc-500 dark:text-zinc-400 text-sm">کل فرصت‌ها</p>
                                    <p className="text-5xl font-bold mt-4 text-zinc-900 dark:text-white">{totalOpps}</p>
                                </div>
                                <Briefcase className="w-12 h-12 text-emerald-600" />
                            </div>
                        </div>

                        <div className="bg-white dark:bg-zinc-900 rounded-3xl p-8 border border-zinc-200 dark:border-zinc-800">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-zinc-500 dark:text-zinc-400 text-sm">اینترنشیپ</p>
                                    <p className="text-5xl font-bold mt-4 text-zinc-900 dark:text-white">{internships}</p>
                                </div>
                                <GraduationCap className="w-12 h-12 text-blue-600" />
                            </div>
                        </div>

                        <div className="bg-white dark:bg-zinc-900 rounded-3xl p-8 border border-zinc-200 dark:border-zinc-800">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-zinc-500 dark:text-zinc-400 text-sm">بورسیه</p>
                                    <p className="text-5xl font-bold mt-4 text-zinc-900 dark:text-white">{scholarships}</p>
                                </div>
                                <Users className="w-12 h-12 text-purple-600" />
                            </div>
                        </div>

                        <div className="bg-white dark:bg-zinc-900 rounded-3xl p-8 border border-zinc-200 dark:border-zinc-800">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-zinc-500 dark:text-zinc-400 text-sm">ریموت</p>
                                    <p className="text-5xl font-bold mt-4 text-zinc-900 dark:text-white">{remote}</p>
                                </div>
                                <Clock className="w-12 h-12 text-amber-600" />
                            </div>
                        </div>
                    </div>

                    {/* Expiring Soon */}
                    <div className="mb-16">
                        <h2 className="text-2xl font-semibold mb-8 flex items-center gap-3 text-zinc-900 dark:text-white">
                            <TrendingUp className="w-6 h-6 text-orange-500" /> فرصت‌های در حال انقضا
                        </h2>
                        {expiringSoon.length > 0 ? (
                            <div className="grid md:grid-cols-2 gap-6">
                                {expiringSoon.map(opp => (
                                    <div key={opp.id} className="bg-white dark:bg-zinc-900 border border-orange-200 dark:border-orange-800 rounded-3xl p-8">
                                        <h3 className="font-semibold text-lg text-zinc-900 dark:text-white">{opp.title}</h3>
                                        <p className="text-zinc-600 dark:text-zinc-400 mt-1">{opp.organization}</p>
                                        <p className="mt-6 text-sm text-orange-600 dark:text-orange-400">
                                            مهلت: {new Date(opp.deadline).toLocaleDateString('fa-IR')}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-12 text-center">
                                <p className="text-zinc-500 dark:text-zinc-400">فعلاً فرصتی در حال انقضا نیست.</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
}