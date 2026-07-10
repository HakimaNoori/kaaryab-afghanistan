'use client';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';

const formSchema = z.object({
    title: z.string().min(5, "عنوان باید حداقل ۵ کاراکتر باشد"),
    organization: z.string().min(3, "نام سازمان الزامی است"),
    category: z.enum(["Job", "Internship", "Scholarship", "Online Course", "Remote Work", "Training Program", "Volunteer"]),
    location: z.string().min(2, "مکان الزامی است"),
    type: z.enum(["Remote", "On-site", "Hybrid"]),
    deadline: z.string().min(1, "مهلت الزامی است"),
    description: z.string().min(20, "توضیحات باید حداقل ۲۰ کاراکتر باشد"),
    requirements: z.string().min(10, "الزامات را وارد کنید"),
    applyLink: z.string().url("لینک معتبر وارد کنید"),
    tags: z.string().optional(),
});

type FormData = z.infer<typeof formSchema>;

export default function OpportunityForm() {
    const router = useRouter();
    const { register, handleSubmit, formState: { errors }, reset } = useForm<FormData>({
        resolver: zodResolver(formSchema),
    });

    const onSubmit = async (data: FormData) => {
        const newOpportunity = {
            id: Date.now().toString(),
            ...data,
            requirements: data.requirements.split(',').map(r => r.trim()),
            tags: data.tags ? data.tags.split(',').map(t => t.trim()) : [],
            postedDate: new Date().toISOString().split('T')[0],
        };

        const existing = JSON.parse(localStorage.getItem('allOpportunities') || '[]');
        localStorage.setItem('allOpportunities', JSON.stringify([...existing, newOpportunity]));

        toast.success('فرصت با موفقیت ثبت شد! ✅');
        reset();
        router.push('/opportunities');
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            <div>
                <label className="block text-sm font-medium mb-2 text-zinc-700 dark:text-zinc-300">عنوان فرصت</label>
                <input
                    {...register("title")}
                    className="w-full p-4 rounded-2xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white focus:ring-2 focus:ring-emerald-500 outline-none"
                    placeholder="مثال: Frontend Developer Intern"
                />
                {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title.message}</p>}
            </div>

            <div>
                <label className="block text-sm font-medium mb-2 text-zinc-700 dark:text-zinc-300">نام سازمان / موسسه</label>
                <input
                    {...register("organization")}
                    className="w-full p-4 rounded-2xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white focus:ring-2 focus:ring-emerald-500"
                />
                {errors.organization && <p className="text-red-500 text-sm mt-1">{errors.organization.message}</p>}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                    <label className="block text-sm font-medium mb-2 text-zinc-700 dark:text-zinc-300">دسته‌بندی</label>
                    <select {...register("category")} className="w-full p-4 rounded-2xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white focus:ring-2 focus:ring-emerald-500">
                        <option value="Internship">اینترنشیپ</option>
                        <option value="Job">شغل</option>
                        <option value="Scholarship">بورسیه</option>
                        <option value="Online Course">دوره آنلاین</option>
                        <option value="Remote Work">کار ریموت</option>
                        <option value="Training Program">برنامه آموزشی</option>
                        <option value="Volunteer">داوطلبانه</option>
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium mb-2 text-zinc-700 dark:text-zinc-300">نوع</label>
                    <select {...register("type")} className="w-full p-4 rounded-2xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white focus:ring-2 focus:ring-emerald-500">
                        <option value="Remote">ریموت</option>
                        <option value="On-site">حضوری</option>
                        <option value="Hybrid">ترکیبی</option>
                    </select>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                    <label className="block text-sm font-medium mb-2 text-zinc-700 dark:text-zinc-300">مکان</label>
                    <input {...register("location")} className="w-full p-4 rounded-2xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white" placeholder="کابل / آنلاین" />
                </div>
                <div>
                    <label className="block text-sm font-medium mb-2 text-zinc-700 dark:text-zinc-300">مهلت ارسال</label>
                    <input type="date" {...register("deadline")} className="w-full p-4 rounded-2xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white" />
                </div>
            </div>

            <div>
                <label className="block text-sm font-medium mb-2 text-zinc-700 dark:text-zinc-300">توضیحات کامل</label>
                <textarea {...register("description")} rows={6} className="w-full p-4 rounded-3xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white" />
                {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description.message}</p>}
            </div>

            <div>
                <label className="block text-sm font-medium mb-2 text-zinc-700 dark:text-zinc-300">الزامات (با کاما جدا کنید)</label>
                <textarea {...register("requirements")} placeholder="React, Next.js, انگلیسی متوسط" rows={3} className="w-full p-4 rounded-3xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white" />
            </div>

            <div>
                <label className="block text-sm font-medium mb-2 text-zinc-700 dark:text-zinc-300">لینک ثبت‌نام</label>
                <input type="url" {...register("applyLink")} className="w-full p-4 rounded-2xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-900 dark:text-white" placeholder="https://" />
                {errors.applyLink && <p className="text-red-500 text-sm mt-1">{errors.applyLink.message}</p>}
            </div>

            <button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-5 rounded-2xl text-xl font-semibold transition-all active:scale-[0.985]"
            >
                ثبت فرصت جدید
            </button>
        </form>
    );
}