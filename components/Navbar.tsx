'use client';
import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, Moon, Sun, Heart } from 'lucide-react';
import { useSaved } from '@/context/SavedContext';
import { useTheme } from 'next-themes';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const { savedOpportunities } = useSaved();
    const { theme, setTheme } = useTheme();

    return (
        <nav className="sticky top-0 z-50 bg-white/80 dark:bg-zinc-950/80 backdrop-blur-lg border-b border-zinc-200 dark:border-zinc-800">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center text-white font-bold text-2xl">
                            ک
                        </div>
                        <div>
                            <span className="text-2xl font-bold tracking-tight">KaarYab</span>
                            <p className="text-[10px] text-zinc-500 -mt-1">افغانستان</p>
                        </div>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center gap-10">
                        <Link href="/opportunities" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors font-medium">
                            فرصت‌ها
                        </Link>
                        <Link href="/add-opportunity" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors font-medium">
                            ثبت فرصت
                        </Link>
                        <Link href="/saved" className="flex items-center gap-2 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors font-medium">
                            <Heart className="w-5 h-5" />
                            ذخیره‌ها <span className="text-xs bg-emerald-100 dark:bg-emerald-900 text-emerald-600 dark:text-emerald-400 px-2 py-0.5 rounded-full">{savedOpportunities.length}</span>
                        </Link>
                        <Link href="/dashboard" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors font-medium">
                            داشبورد
                        </Link>
                        <Link href="/about" className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors font-medium">
                            درباره ما
                        </Link>
                    </div>

                    {/* Right Side */}
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                            className="p-3 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                        >
                            {theme === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
                        </button>

                        <Link
                            href="/add-opportunity"
                            className="hidden md:block bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-2xl font-medium transition-all active:scale-95"
                        >
                            + ثبت فرصت جدید
                        </Link>

                        {/* Mobile Menu Button */}
                        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden p-3">
                            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isOpen && (
                    <div className="md:hidden border-t py-6 space-y-6 text-lg">
                        <Link href="/opportunities" className="block">فرصت‌ها</Link>
                        <Link href="/add-opportunity" className="block">ثبت فرصت</Link>
                        <Link href="/saved" className="block">ذخیره‌ها ({savedOpportunities.length})</Link>
                        <Link href="/dashboard" className="block">داشبورد</Link>
                        <Link href="/about" className="block">درباره ما</Link>
                        <Link href="/contact" className="block">تماس با ما</Link>
                    </div>
                )}
            </div>
        </nav>
    );
}