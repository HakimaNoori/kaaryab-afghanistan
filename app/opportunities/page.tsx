'use client';
import { useState, useMemo } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import OpportunityCard from '@/components/opportunity/OpportunityCard';
import { initialOpportunities, Opportunity } from '@/data/opportunities';
import { Search, Filter } from 'lucide-react';

export default function OpportunitiesPage() {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedCategory, setSelectedCategory] = useState<string>('all');
    const [selectedType, setSelectedType] = useState<string>('all');
    const [selectedLocation, setSelectedLocation] = useState<string>('all');

    const categories = ['Job', 'Internship', 'Scholarship', 'Online Course', 'Remote Work', 'Training Program', 'Volunteer'];
    const types = ['Remote', 'On-site', 'Hybrid'];
    const locations = ['Kabul', 'Herat', 'Mazar', 'Online', ...new Set(initialOpportunities.map(o => o.location))];

    const filteredOpportunities = useMemo(() => {
        return initialOpportunities.filter(opp => {
            const matchesSearch =
                opp.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                opp.organization.toLowerCase().includes(searchTerm.toLowerCase()) ||
                opp.description.toLowerCase().includes(searchTerm.toLowerCase());

            const matchesCategory = selectedCategory === 'all' || opp.category === selectedCategory;
            const matchesType = selectedType === 'all' || opp.type === selectedType;
            const matchesLocation = selectedLocation === 'all' || opp.location === selectedLocation;

            return matchesSearch && matchesCategory && matchesType && matchesLocation;
        });
    }, [searchTerm, selectedCategory, selectedType, selectedLocation]);

    return (
        <>
            <Navbar />
            <div className="min-h-screen pt-8 pb-20">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-10">
                        <div>
                            <h1 className="text-5xl font-bold tracking-tight">همه فرصت‌ها</h1>
                            <p className="text-zinc-600 dark:text-zinc-400 mt-3 text-lg">
                                {filteredOpportunities.length} فرصت پیدا شد
                            </p>
                        </div>
                    </div>

                    {/* Search & Filters */}
                    <div className="bg-white dark:bg-zinc-900 rounded-3xl p-6 mb-10 border border-zinc-200 dark:border-zinc-800 shadow-sm">
                        <div className="flex flex-col md:flex-row gap-6">
                            {/* Search */}
                            <div className="flex-1 relative">
                                <Search className="absolute right-5 top-4 text-zinc-400 dark:text-zinc-500" size={20} />
                                <input
                                    type="text"
                                    placeholder="جستجو در عنوان، سازمان یا توضیحات..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-2xl py-4 pr-14 pl-6 focus:ring-2 focus:ring-emerald-500 outline-none text-zinc-900 dark:text-white placeholder:text-zinc-500"
                                />
                            </div>

                            {/* Category Filter */}
                            <select
                                value={selectedCategory}
                                onChange={(e) => setSelectedCategory(e.target.value)}
                                className="bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-2xl px-6 py-4 text-zinc-900 dark:text-white focus:ring-2 focus:ring-emerald-500"
                            >
                                <option value="all">همه دسته‌ها</option>
                                {categories.map(cat => (
                                    <option key={cat} value={cat}>{cat}</option>
                                ))}
                            </select>

                            {/* Type Filter */}
                            <select
                                value={selectedType}
                                onChange={(e) => setSelectedType(e.target.value)}
                                className="bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-2xl px-6 py-4 text-zinc-900 dark:text-white focus:ring-2 focus:ring-emerald-500"
                            >
                                <option value="all">همه نوع‌ها</option>
                                {types.map(t => (
                                    <option key={t} value={t}>{t}</option>
                                ))}
                            </select>

                            {/* Location Filter */}
                            <select
                                value={selectedLocation}
                                onChange={(e) => setSelectedLocation(e.target.value)}
                                className="bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-2xl px-6 py-4 text-zinc-900 dark:text-white focus:ring-2 focus:ring-emerald-500"
                            >
                                <option value="all">همه مکان‌ها</option>
                                {locations.map(loc => (
                                    <option key={loc} value={loc}>{loc}</option>
                                ))}
                            </select>
                        </div>
                    </div>

                    {/* Results */}
                    {filteredOpportunities.length > 0 ? (
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {filteredOpportunities.map(opp => (
                                <OpportunityCard key={opp.id} opportunity={opp} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20">
                            <p className="text-2xl text-zinc-400">هیچ فرصتی پیدا نشد 😔</p>
                            <p className="text-zinc-500 mt-3">جستجوی خود را تغییر دهید</p>
                        </div>
                    )}
                </div>
            </div>
            <Footer />
        </>
    );
}