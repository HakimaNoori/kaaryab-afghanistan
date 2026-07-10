import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import OpportunityForm from '@/components/opportunity/OpportunityForm';

export default function AddOpportunityPage() {
    return (
        <>
            <Navbar />
            <div className="max-w-3xl mx-auto px-6 py-16">
                <div className="text-center mb-12">
                    <h1 className="text-5xl font-bold mb-4">ثبت فرصت جدید</h1>
                    <p className="text-xl text-zinc-600 dark:text-zinc-400">فرصت خود را با جامعه جوانان افغانستان به اشتراک بگذارید</p>
                </div>

                <div className="bg-white dark:bg-zinc-900 rounded-3xl p-10 border border-zinc-200 dark:border-zinc-800">
                    <OpportunityForm />
                </div>
            </div>
            <Footer />
        </>
    );
}