import React, { useState } from 'react';
import { PayPackage } from './types';
import InputSection from './components/InputSection';
import ResultsSection from './components/ResultsSection';
import EducationalSection from './components/EducationalSection';
import { ArrowRightLeft, RefreshCw } from 'lucide-react';

const defaultPackage: PayPackage = {
  id: 'default',
  name: 'Offer A',
  hourlyRate: 30,
  hoursPerWeek: 36,
  housingStipend: 1050,
  housingStipendFreq: 'weekly',
  mieStipend: 420,
  mieStipendFreq: 'weekly',
  oneTimeBonuses: 650, // Travel reimbursement spread
  contractLengthWeeks: 13,
  estimatedTaxRate: 24,
};

function App() {
  const [packageA, setPackageA] = useState<PayPackage>({ ...defaultPackage, id: 'A', name: 'Offer A' });
  const [packageB, setPackageB] = useState<PayPackage>({ ...defaultPackage, id: 'B', name: 'Offer B', hourlyRate: 40, housingStipend: 900, mieStipend: 350, oneTimeBonuses: 800 });
  const [isComparing, setIsComparing] = useState(false);

  const handlePackageAChange = (field: keyof PayPackage, value: any) => {
    setPackageA(prev => ({ ...prev, [field]: value }));
  };

  const handlePackageBChange = (field: keyof PayPackage, value: any) => {
    setPackageB(prev => ({ ...prev, [field]: value }));
  };

  const reset = () => {
      setPackageA({ ...defaultPackage, id: 'A' });
      setPackageB({ ...defaultPackage, id: 'B', hourlyRate: 40, housingStipend: 900, mieStipend: 350 });
      setIsComparing(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-brand-ocean pb-12">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[80px] py-2 flex flex-wrap md:flex-nowrap items-center justify-between gap-4">
          <div className="flex items-center flex-shrink-0">
            <img 
               src="https://23122670.fs1.hubspotusercontent-na1.net/hubfs/23122670/Transparent%20Logo%20Cropped.png" 
               alt="Advantage Medical Professionals" 
               className="h-10 md:h-14 w-auto object-contain"
             />
          </div>
          <div className="flex items-center gap-3 md:gap-6 ml-auto md:ml-0 flex-wrap justify-end">
             {/* HubSpot CTA Embed */}
             <div className="hs-cta-embed hs-cta-simple-placeholder hs-cta-embed-201049964412 flex-shrink-0"
                style={{ maxWidth:'100%', maxHeight:'100%', width:'250px', height:'50.390625px' }} 
                data-hubspot-wrapper-cta-id="201049964412"
             >
                <a href="https://cta-service-cms2.hubspot.com/web-interactives/public/v1/track/redirect?encryptedPayload=AVxigLJv8g8rc%2Fv8rl14YR%2BetFvawihcG93cAIKwpLwIeM%2FOZrQ5q%2FIfgJDXlw6zLmJCai1G5a4vHW1sdecbdItykBQs2i8r6w5WTqJCnBq3YwsHByfjSJF0nij1E1uv33N5fWohICE7dEaPJJnVYXVxNPR%2FFZeF2H4OwudLmrYcQHWsLw0SgaNFLbRzw9rAsisBQ4IeX6iXCgUbV62YTdQMe20T2PUk2B9UFIr43fzCLIZGtRQM198KdY2UIREC6A%3D%3D&webInteractiveContentId=201049964412&portalId=23122670" target="_blank" rel="noopener noreferrer">
                    <img 
                        alt="Talk to a Recruiter" 
                        loading="lazy" 
                        src="https://no-cache.hubspot.com/cta/default/23122670/interactive-201049964412.png" 
                        style={{ height: '100%', width: '100%', objectFit: 'fill' }}
                        onError={(e) => { (e.target as HTMLImageElement).style.display='none'; }} 
                    />
                </a>
             </div>

             <div className="flex items-center gap-2">
                 <button 
                    onClick={reset}
                    className="p-2 text-slate-400 hover:text-brand-ocean transition-colors"
                    title="Reset"
                 >
                     <RefreshCw size={20} />
                 </button>
                 <button
                    onClick={() => setIsComparing(!isComparing)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all ${
                        isComparing 
                        ? 'bg-brand-ocean text-white ring-2 ring-brand-ocean ring-offset-2' 
                        : 'bg-slate-100 text-brand-ocean hover:bg-slate-200'
                    }`}
                 >
                    <ArrowRightLeft size={16} />
                    <span className="hidden sm:inline">{isComparing ? 'Comparison Mode' : 'Compare Offers'}</span>
                 </button>
             </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Intro */}
        <div className="mb-8 text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold text-brand-ocean mb-3">Pay Package Calculator</h2>
            <p className="text-slate-500 text-lg">
                Don't get tricked by a "blended rate". Break down your taxable wages, tax-free stipends, and overtime to see the real value.
            </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Input Columns */}
            <div className={`lg:col-span-5 space-y-6 ${isComparing ? 'lg:col-span-12 grid lg:grid-cols-2 gap-8 space-y-0' : ''}`}>
                
                {/* Offer A Input */}
                <div className="h-full">
                    <InputSection 
                        data={packageA} 
                        onChange={handlePackageAChange} 
                        label={isComparing ? "Offer A (Teal)" : "Contract Details"}
                        colorTheme="teal"
                    />
                </div>

                {/* Offer B Input (Conditional) */}
                {isComparing && (
                    <div className="h-full animate-in slide-in-from-right-4 duration-500">
                        <InputSection 
                            data={packageB} 
                            onChange={handlePackageBChange} 
                            label="Offer B (Ocean)"
                            colorTheme="ocean"
                        />
                    </div>
                )}
            </div>

            {/* Results Column */}
            <div className={`lg:col-span-7 ${isComparing ? 'lg:col-span-12' : ''}`}>
                 <div className="sticky top-20">
                    <ResultsSection 
                        packageA={packageA} 
                        packageB={packageB} 
                        isComparing={isComparing} 
                    />
                 </div>
            </div>
        </div>

        {/* Educational Content */}
        <div className="border-t border-slate-200 mt-16 pt-12">
            <EducationalSection />
        </div>

      </main>

      <footer className="bg-white border-t border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
            <div className="mb-4">
               <p className="text-brand-ocean font-bold uppercase">Advantage Medical Professionals</p>
            </div>
            <p className="text-slate-500 text-sm mb-2">
                <strong>Disclaimer:</strong> This calculator is for educational purposes only. It does not constitute tax or legal advice.
            </p>
            <p className="text-slate-400 text-xs">
                Always consult a qualified tax professional regarding your specific tax home situation and GSA per diem eligibility.
            </p>
            <p className="text-slate-400 text-xs mt-4">
                © 2026 Advantage Medical Professionals. All rights reserved.
            </p>
        </div>
      </footer>
    </div>
  );
}

export default App;