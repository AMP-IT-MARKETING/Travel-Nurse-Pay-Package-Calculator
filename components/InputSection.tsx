import React from 'react';
import { PayPackage } from '../types';
import { Calculator, DollarSign, Clock, Calendar, Home, Coffee, Briefcase } from 'lucide-react';

interface InputSectionProps {
  data: PayPackage;
  onChange: (field: keyof PayPackage, value: any) => void;
  label?: string;
  colorTheme?: 'teal' | 'ocean';
}

const InputSection: React.FC<InputSectionProps> = ({ data, onChange, label = "Offer Details", colorTheme = 'teal' }) => {
  // Styles based on brand colors
  const themeClass = colorTheme === 'teal' 
    ? 'border-brand-teal text-brand-teal' 
    : 'border-brand-ocean text-brand-ocean';
    
  const bgClass = colorTheme === 'teal'
    ? 'bg-teal-50 text-brand-teal'
    : 'bg-slate-100 text-brand-ocean';

  const ringClass = colorTheme === 'teal' ? 'focus:ring-brand-teal' : 'focus:ring-brand-ocean';

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    let finalValue: any = value;
    
    if (type === 'number') {
      finalValue = parseFloat(value) || 0;
    }

    onChange(name as keyof PayPackage, finalValue);
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 h-full">
      <div className={`flex items-center gap-2 mb-6 border-b pb-4 ${colorTheme === 'teal' ? 'border-teal-100' : 'border-slate-200'}`}>
        <div className={`p-2 rounded-lg ${bgClass}`}>
          <Calculator size={20} />
        </div>
        <h2 className={`text-lg font-bold ${colorTheme === 'teal' ? 'text-brand-ocean' : 'text-brand-ocean'}`}>{label}</h2>
      </div>

      <div className="space-y-5">
        {/* Contract Basics */}
        <div>
          <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-1">
            <Clock size={14} /> Contract Basics
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-brand-ocean mb-1">Total Weeks</label>
              <input
                type="number"
                name="contractLengthWeeks"
                value={data.contractLengthWeeks}
                onChange={handleChange}
                className={`w-full rounded-md border-slate-300 shadow-sm focus:border-transparent focus:ring-2 ${ringClass} transition-all p-2 bg-slate-50`}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-brand-ocean mb-1">Hours/Week</label>
              <input
                type="number"
                name="hoursPerWeek"
                value={data.hoursPerWeek}
                onChange={handleChange}
                className={`w-full rounded-md border-slate-300 shadow-sm focus:border-transparent focus:ring-2 ${ringClass} transition-all p-2 bg-slate-50`}
              />
            </div>
          </div>
        </div>

        {/* Taxable Pay */}
        <div>
          <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-1">
            <Briefcase size={14} /> Taxable Income
          </h3>
          <div className="grid grid-cols-1 gap-4">
            <div className="relative">
              <label className="block text-sm font-medium text-brand-ocean mb-1">Base Hourly Rate</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="text-slate-500 sm:text-sm">$</span>
                </div>
                <input
                  type="number"
                  name="hourlyRate"
                  value={data.hourlyRate}
                  onChange={handleChange}
                  className={`w-full pl-7 rounded-md border-slate-300 shadow-sm focus:border-transparent focus:ring-2 ${ringClass} transition-all p-2 bg-slate-50`}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Tax-Free Stipends */}
        <div>
          <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-1">
            <Home size={14} /> Tax-Free Stipends
          </h3>
          
          {/* Housing */}
          <div className="mb-4">
            <label className="block text-sm font-medium text-brand-ocean mb-1">Housing Stipend</label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="text-slate-500 sm:text-sm">$</span>
                </div>
                <input
                  type="number"
                  name="housingStipend"
                  value={data.housingStipend}
                  onChange={handleChange}
                  className={`w-full pl-7 rounded-md border-slate-300 shadow-sm focus:border-transparent focus:ring-2 ${ringClass} transition-all p-2 bg-slate-50`}
                />
              </div>
              <select
                name="housingStipendFreq"
                value={data.housingStipendFreq}
                onChange={handleChange}
                className="rounded-md border-slate-300 shadow-sm bg-slate-50 text-sm focus:ring-2 focus:ring-slate-200"
              >
                <option value="weekly">/ wk</option>
                <option value="daily">/ day</option>
              </select>
            </div>
          </div>

          {/* M&IE */}
          <div>
            <label className="block text-sm font-medium text-brand-ocean mb-1 flex items-center gap-1">
               Meals & Incidentals
            </label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="text-slate-500 sm:text-sm">$</span>
                </div>
                <input
                  type="number"
                  name="mieStipend"
                  value={data.mieStipend}
                  onChange={handleChange}
                  className={`w-full pl-7 rounded-md border-slate-300 shadow-sm focus:border-transparent focus:ring-2 ${ringClass} transition-all p-2 bg-slate-50`}
                />
              </div>
              <select
                name="mieStipendFreq"
                value={data.mieStipendFreq}
                onChange={handleChange}
                className="rounded-md border-slate-300 shadow-sm bg-slate-50 text-sm focus:ring-2 focus:ring-slate-200"
              >
                <option value="weekly">/ wk</option>
                <option value="daily">/ day</option>
              </select>
            </div>
          </div>
        </div>

        {/* Extras */}
        <div>
          <h3 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-1">
            <DollarSign size={14} /> Bonuses & Taxes
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-brand-ocean mb-1">Total One-Time Bonuses</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="text-slate-500 sm:text-sm">$</span>
                </div>
                <input
                  type="number"
                  name="oneTimeBonuses"
                  placeholder="Travel, Sign-on"
                  value={data.oneTimeBonuses}
                  onChange={handleChange}
                  className={`w-full pl-7 rounded-md border-slate-300 shadow-sm focus:border-transparent focus:ring-2 ${ringClass} transition-all p-2 bg-slate-50`}
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-brand-ocean mb-1">Est. Tax Rate (%)</label>
              <div className="relative">
                 <input
                  type="number"
                  name="estimatedTaxRate"
                  value={data.estimatedTaxRate}
                  onChange={handleChange}
                  className={`w-full rounded-md border-slate-300 shadow-sm focus:border-transparent focus:ring-2 ${ringClass} transition-all p-2 bg-slate-50`}
                />
                 <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
                  <span className="text-slate-500 sm:text-sm">%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InputSection;