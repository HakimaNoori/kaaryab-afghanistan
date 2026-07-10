'use client';
import Link from 'next/link';
import { Calendar, MapPin, Clock, Heart } from 'lucide-react';
import { Opportunity } from '@/data/opportunities';
import { useSaved } from '@/context/SavedContext';
import { toast } from 'sonner';

export default function OpportunityCard({ opportunity }: { opportunity: Opportunity }) {
    const { saveOpportunity, isSaved, removeOpportunity } = useSaved();
    const saved = isSaved(opportunity.id);

    const handleSave = (e: React.MouseEvent) => {
        e.preventDefault();
        if (saved) {
            removeOpportunity(opportunity.id);
            toast.success('از لیست ذخیره‌ها حذف شد');
        } else {
            saveOpportunity(opportunity);
            toast.success('به لیست ذخیره‌ها اضافه شد ❤️');
        }
    };

    return (
        <Link href={`/opportunities/${opportunity.id}`} className="group">
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-3xl p-6 h-full flex flex-col hover:shadow-xl hover:-translate-y-1 transition-all duration-300 card-hover">
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <span className="text-xs font-medium px-3 py-1 bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-400 rounded-full">
                            {opportunity.category}
                        </span>
                    </div>
                    <button onClick={handleSave} className="text-zinc-400 hover:text-red-500 transition">
                        <Heart className={`w-5 h-5 ${saved ? 'fill-red-500 text-red-500' : ''}`} />
                    </button>
                </div>

                <h3 className="font-semibold text-xl mb-2 line-clamp-2 text-zinc-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
                    {opportunity.title}
                </h3>

                <p className="text-zinc-600 dark:text-zinc-400 mb-4">{opportunity.organization}</p>

                <div className="flex flex-wrap gap-4 text-sm text-zinc-500 dark:text-zinc-400 mb-6">
                    <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" /> {opportunity.location}
                    </div>
                    <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" /> {opportunity.type}
                    </div>
                    <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" /> {new Date(opportunity.deadline).toLocaleDateString('fa-IR')}
                    </div>
                </div>

                <div className="mt-auto pt-4 border-t border-zinc-100 dark:border-zinc-800">
                    <div className="flex flex-wrap gap-2">
                        {opportunity.tags.slice(0, 3).map(tag => (
                            <span key={tag} className="text-[10px] bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 px-3 py-1 rounded-full">
                                {tag}
                            </span>
                        ))}
                    </div>
                </div>
            </div>
        </Link>
    );
}