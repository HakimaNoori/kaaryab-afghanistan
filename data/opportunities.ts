// data/opportunities.ts
export type Opportunity = {
    id: string;
    title: string;
    organization: string;
    category: 'Job' | 'Internship' | 'Scholarship' | 'Online Course' | 'Remote Work' | 'Training Program' | 'Volunteer';
    location: string;
    type: 'Remote' | 'On-site' | 'Hybrid';
    deadline: string;
    description: string;
    requirements: string[];
    applyLink: string;
    tags: string[];
    postedDate: string;
};

export const initialOpportunities: Opportunity[] = [
    {
        id: "1",
        title: "Frontend Developer Intern",
        organization: "Kabul Tech Community",
        category: "Internship",
        location: "Kabul",
        type: "Remote",
        deadline: "2026-07-20",
        description: "یک اینترنشیپ عالی برای دانشجویانی که React و Next.js بلد هستند.",
        requirements: ["React", "Next.js", "Tailwind CSS", "Git"],
        applyLink: "https://example.com/apply1",
        tags: ["React", "Frontend", "Internship"],
        postedDate: "2026-06-01"
    },
    {
        id: "2",
        title: "Women in Tech Scholarship 2026",
        organization: "Global Learning Foundation",
        category: "Scholarship",
        location: "Online",
        type: "Remote",
        deadline: "2026-08-10",
        description: "بورسیه کامل برای دختران افغان که علاقه‌مند به فناوری هستند.",
        requirements: ["انگلیسی متوسط", "انگیزه‌نامه", "دسترسی به اینترنت"],
        applyLink: "https://example.com/scholarship",
        tags: ["Scholarship", "Women", "Tech"],
        postedDate: "2026-05-25"
    }
];