'use client';
import { useParams, notFound } from 'next/navigation';
import { useEffect, useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { Opportunity, initialOpportunities } from '@/data/opportunities';
import { Calendar, MapPin, Clock, ExternalLink, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { useSaved } from '@/context/SavedContext';
import { toast } from 'sonner';

export default function OpportunityDetail() {
    const params = useParams();
    const id = params.id as string;
    const [opportunity, setOpportunity] = useState<Opportunity | null>(null);
    const { saveOpportunity, isSaved, removeOpportunity } = useSaved();

    useEffect(() => {
        const found = initialOpportunities.find(opp => opp.id === id);
        if (found) {
            setOpportunity(found);
        } else {
            notFound();
        }
    }, [id]);

    if (!opportunity) return <div>در حال بارگذاری...</div>;

    const saved = isSaved(opportunity.id);

    const handleSave = () => {
        if (saved) {
            removeOpportunity(opportunity.id);
            toast.success('از لیست ذخیره‌ها حذف شد');
        } else {
            saveOpportunity(opportunity);
            toast.success('به لیست ذخیره‌ها اضافه شد ❤️');
        }
    };

    return (
        <>
            <Navbar />
            <div className="max-w-4xl mx-auto px-6 py-12">
                <Link href="/opportunities" className="inline-flex items-center gap-2 text-emerald-600 hover:underline mb-8">
                    <ArrowLeft className="w-5 h-5" /> بازگشت به فرصت‌ها
                </Link>

                <div className="bg-white dark:bg-zinc-900 rounded-3xl p-10 border border-zinc-200 dark:border-zinc-800">
                    <div className="flex flex-col md:flex-row justify-between gap-6 mb-10">
                        <div>
                            <span className="inline-block px-4 py-1.5 bg-emerald-100 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300 rounded-full text-sm font-medium mb-4">
                                {opportunity.category}
                            </span>
                            <h1 className="text-4xl font-bold leading-tight">{opportunity.title}</h1>
                            <p className="text-xl text-zinc-600 dark:text-zinc-400 mt-3">{opportunity.organization}</p>
                        </div>

                        <button
                            onClick={handleSave}
                            className={`px-8 py-4 rounded-2xl flex items-center gap-3 text-lg font-medium transition-all ${saved
                                ? 'bg-red-500 hover:bg-red-600 text-white'
                                : 'border-2 border-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950 text-emerald-600'}`}
                        >
                            {saved ? '❤️ ذخیره شده' : 'ذخیره کردن'}
                        </button>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8 mb-12">
                        <div className="flex items-center gap-4 bg-zinc-50 dark:bg-zinc-800 p-5 rounded-2xl">
                            <MapPin className="w-8 h-8 text-emerald-600" />
                            <div>
                                <p className="text-sm text-zinc-500">مکان</p>
                                <p className="font-medium">{opportunity.location}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4 bg-zinc-50 dark:bg-zinc-800 p-5 rounded-2xl">
                            <Clock className="w-8 h-8 text-emerald-600" />
                            <div>
                                <p className="text-sm text-zinc-500">نوع</p>
                                <p className="font-medium">{opportunity.type}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4 bg-zinc-50 dark:bg-zinc-800 p-5 rounded-2xl">
                            <Calendar className="w-8 h-8 text-emerald-600" />
                            <div>
                                <p className="text-sm text-zinc-500">مهلت</p>
                                <p className="font-medium">{new Date(opportunity.deadline).toLocaleDateString('fa-IR')}</p>
                            </div>
                        </div>
                    </div>

                    <div className="prose dark:prose-invert max-w-none">
                        <h3 className="text-2xl font-semibold mb-4">توضیحات</h3>
                        <p className="text-lg leading-relaxed text-zinc-700 dark:text-zinc-300 mb-10">
                            {opportunity.description}
                        </p>

                        <h3 className="text-2xl font-semibold mb-4">الزامات</h3>
                        <ul className="list-disc list-inside space-y-3 text-lg mb-12">
                            {opportunity.requirements.map((req, index) => (
                                <li key={index}>{req}</li>
                            ))}
                        </ul>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 pt-8 border-t">
                        <a
                            href={opportunity.applyLink}
                            target="_blank"
                            className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white text-center py-5 rounded-2xl text-xl font-semibold flex items-center justify-center gap-3 transition"
                        >
                            اقدام به ثبت‌نام
                            <ExternalLink className="w-6 h-6" />
                        </a>

                        <button
                            onClick={handleSave}
                            className="flex-1 border-2 border-emerald-600 text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950 py-5 rounded-2xl text-xl font-semibold transition"
                        >
                            {saved ? 'حذف از ذخیره‌ها' : 'ذخیره برای بعد'}
                        </button>
                    </div>
                </div>
            </div>
            <Footer />
        </>
    );
}