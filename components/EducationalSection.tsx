import React, { useState } from 'react';
import { AlertCircle, FileText, CheckSquare, HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';

const EducationalSection: React.FC = () => {
    const [openSection, setOpenSection] = useState<string | null>('flags');

    const toggle = (section: string) => {
        setOpenSection(openSection === section ? null : section);
    };

    const AccordionItem = ({ id, title, icon, children }: { id: string, title: string, icon: React.ReactNode, children?: React.ReactNode }) => (
        <div className="border border-slate-200 rounded-lg mb-4 overflow-hidden bg-white shadow-sm">
            <button 
                onClick={() => toggle(id)}
                className="w-full flex items-center justify-between p-4 bg-slate-50 hover:bg-slate-100 transition-colors"
            >
                <div className="flex items-center gap-3">
                    <span className="text-brand-teal">{icon}</span>
                    <h3 className="font-semibold text-brand-ocean">{title}</h3>
                </div>
                {openSection === id ? <ChevronUp size={20} className="text-slate-400" /> : <ChevronDown size={20} className="text-slate-400" />}
            </button>
            {openSection === id && (
                <div className="p-5 text-slate-600 text-sm leading-relaxed border-t border-slate-200">
                    {children}
                </div>
            )}
        </div>
    );

    return (
        <div className="max-w-4xl mx-auto mt-12 mb-20 px-4">
            <h2 className="text-2xl font-bold text-brand-ocean mb-6 text-center">Guide: How to Read Your Pay Package</h2>
            
            <AccordionItem id="flags" title="Red Flags to Watch For" icon={<AlertCircle size={20} />}>
                <ul className="space-y-3 list-disc pl-4">
                    <li><strong>No Line-by-Line Breakdown:</strong> If a recruiter only gives a "blended" rate or "weekly take-home", that's a red flag. You cannot calculate overtime or tax liability without the taxable base.</li>
                    <li><strong>Excessive Stipends:</strong> Stipends far above the GSA per diem limits for the city can be considered "disguised wages" by the IRS and taxed later.</li>
                    <li><strong>Hours-Based Stipends:</strong> Stipends should be based on <em>days away from home</em>. If they drop hourly when you miss a shift (beyond reason), they might be viewed as wages.</li>
                    <li><strong>Low Taxable Base:</strong> A very low taxable base ($15-$20/hr) hurts your overtime rate, Social Security contributions, and ability to get loans/mortgages.</li>
                </ul>
            </AccordionItem>

             <AccordionItem id="overtime" title="How Overtime Works" icon={<FileText size={20} />}>
                <p className="mb-3">
                    In travel nursing, overtime is typically calculated as <strong>1.5x your Taxable Base Rate</strong>, NOT your blended rate.
                </p>
                <div className="bg-slate-100 p-3 rounded mb-3">
                    <p className="font-mono text-xs text-slate-700">Example:</p>
                    <p className="font-mono text-xs text-slate-700">Blended Rate: $72/hr (includes stipends)</p>
                    <p className="font-mono text-xs text-slate-700">Taxable Base: $28/hr</p>
                    <p className="font-mono text-xs font-bold text-brand-ocean">Overtime Rate: $42/hr (1.5 x 28)</p>
                </div>
                <p>
                    Your blended hourly rate often <em>decreases</em> when you work overtime because you don't get extra tax-free stipends for those extra hours.
                </p>
            </AccordionItem>

            <AccordionItem id="checklist" title="Questions to Ask Your Recruiter" icon={<HelpCircle size={20} />}>
                <ol className="space-y-2 list-decimal pl-4">
                    <li>"Can you send me a written line-by-line pay breakdown?"</li>
                    <li>"What is my taxable base hourly rate?"</li>
                    <li>"At what point does overtime start (36, 40, 48 hours)?"</li>
                    <li>"Do my stipends change if I get called off or float?"</li>
                    <li>"What are the GSA per diem limits for this city?"</li>
                    <li>"What are the penalties for early cancellation?"</li>
                </ol>
            </AccordionItem>
            
             <AccordionItem id="stipends" title="Tax-Free Stipend Rules" icon={<CheckSquare size={20} />}>
                <p className="mb-2">To qualify for tax-free stipends, you must satisfy IRS requirements for a "Tax Home":</p>
                <ul className="space-y-2 list-disc pl-4">
                    <li>You have a permanent residence where you incur expenses (rent/mortgage) while away.</li>
                    <li>You return to this home regularly.</li>
                    <li>The assignment is temporary (less than 1 year).</li>
                </ul>
                <p className="mt-2 text-xs italic text-slate-500">Always consult a tax professional. We are not tax advisors.</p>
            </AccordionItem>

            <div className="mt-8 text-center">
                <a href="https://www.gsa.gov/travel/plan-book/per-diem-rates" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-brand-teal font-medium hover:text-brand-darkTeal underline">
                    Check GSA Per Diem Rates for 2026 <FileText size={16} />
                </a>
            </div>
        </div>
    );
};

export default EducationalSection;