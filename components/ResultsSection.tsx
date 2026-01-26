import React from 'react';
import { PayPackage, CalculatedResults } from '../types';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend } from 'recharts';
import { TrendingUp, AlertTriangle, CheckCircle2, DollarSign, Clock } from 'lucide-react';

interface ResultsSectionProps {
  packageA: PayPackage;
  packageB?: PayPackage;
  isComparing: boolean;
}

const calculateResults = (pkg: PayPackage): CalculatedResults => {
  const weeklyTaxable = pkg.hourlyRate * pkg.hoursPerWeek;
  const weeklyHousing = pkg.housingStipendFreq === 'daily' ? pkg.housingStipend * 7 : pkg.housingStipend;
  const weeklyMie = pkg.mieStipendFreq === 'daily' ? pkg.mieStipend * 7 : pkg.mieStipend;
  const weeklyBonuses = pkg.contractLengthWeeks > 0 ? pkg.oneTimeBonuses / pkg.contractLengthWeeks : 0;
  
  const totalWeeklyStipends = weeklyHousing + weeklyMie + weeklyBonuses; 
  const totalWeeklyGross = weeklyTaxable + weeklyHousing + weeklyMie + weeklyBonuses;
  const blendedHourlyRate = pkg.hoursPerWeek > 0 ? totalWeeklyGross / pkg.hoursPerWeek : 0;
  
  // Tax Calc
  const taxMultiplier = 1 - (pkg.estimatedTaxRate / 100);
  const netTaxable = weeklyTaxable * taxMultiplier;
  const netBonuses = weeklyBonuses * taxMultiplier;
  const estimatedWeeklyNet = netTaxable + weeklyHousing + weeklyMie + netBonuses;
  
  const overtimeRate = pkg.hourlyRate * 1.5;
  const totalContractValue = totalWeeklyGross * pkg.contractLengthWeeks;

  return {
    weeklyTaxable,
    weeklyHousing,
    weeklyMie,
    weeklyBonuses,
    totalWeeklyGross,
    totalWeeklyStipends: weeklyHousing + weeklyMie,
    blendedHourlyRate,
    estimatedWeeklyNet,
    overtimeRate,
    totalContractValue
  };
};

const formatCurrency = (val: number) => {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(val);
};

const ResultsSection: React.FC<ResultsSectionProps> = ({ packageA, packageB, isComparing }) => {
  const resA = calculateResults(packageA);
  const resB = packageB ? calculateResults(packageB) : null;

  // BRAND PALETTE MAPPING
  // Teal: #00AAA1 (Primary)
  // Ocean: #3E4E56 (Secondary)
  // Dark Teal: #137D79 (Accent)
  // Slate: #64748b (Neutral for readability)
  
  // Removed Yellow (#FFC700) from charts/legends due to poor readability on white backgrounds
  const COLORS = ['#3E4E56', '#00AAA1', '#137D79', '#64748b']; 

  const pieDataA = [
    { name: 'Taxable Wages', value: resA.weeklyTaxable },
    { name: 'Housing Stipend', value: resA.weeklyHousing },
    { name: 'M&IE Stipend', value: resA.weeklyMie },
    { name: 'Bonuses', value: resA.weeklyBonuses },
  ].filter(d => d.value > 0);

  const comparisonData = isComparing && resB ? [
    {
      name: 'Weekly Gross',
      OfferA: resA.totalWeeklyGross,
      OfferB: resB.totalWeeklyGross,
    },
    {
      name: 'Est. Net Pay',
      OfferA: resA.estimatedWeeklyNet,
      OfferB: resB.estimatedWeeklyNet,
    },
    {
      name: 'Taxable Base',
      OfferA: resA.weeklyTaxable,
      OfferB: resB.weeklyTaxable,
    },
     {
      name: 'Stipends',
      OfferA: resA.totalWeeklyStipends,
      OfferB: resB.totalWeeklyStipends,
    }
  ] : [];

  const StatCard = ({ title, value, subtext, color = "ocean", highlight = false }: { title: string, value: string, subtext?: string, color?: string, highlight?: boolean }) => {
    // Custom logic for brand color usage in cards
    let titleColor = 'text-slate-500';
    let valueColor = 'text-brand-ocean';
    let borderColor = 'border-slate-100';
    let bgColor = 'bg-white';

    if (highlight) {
      bgColor = 'bg-gradient-to-br from-teal-50 to-white';
      borderColor = 'border-brand-teal';
      valueColor = 'text-brand-teal';
    } else if (color === 'blue') {
      // Mapping old blue to Ocean
      valueColor = 'text-brand-ocean';
    } else if (color === 'green') {
       // Mapping old green to Teal
       valueColor = 'text-brand-teal';
    }

    return (
      <div className={`p-4 rounded-xl border ${borderColor} ${bgColor} shadow-sm`}>
        <p className={`text-xs font-semibold uppercase tracking-wider ${titleColor} mb-1`}>{title}</p>
        <p className={`text-2xl font-bold ${valueColor}`}>{value}</p>
        {subtext && <p className="text-xs text-slate-400 mt-1">{subtext}</p>}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      
      {/* Top Level Summary - Always Visible for Package A */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-brand-ocean flex items-center gap-2">
                <TrendingUp className="text-brand-teal" />
                {isComparing ? "Analysis: Offer A" : "Weekly Pay Analysis"}
            </h2>
            <div className="text-right">
                <p className="text-sm text-slate-500">Blended Rate</p>
                <p className="text-2xl font-bold text-brand-teal">{formatCurrency(resA.blendedHourlyRate)}<span className="text-sm font-normal text-slate-400">/hr</span></p>
            </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <StatCard title="Weekly Gross" value={formatCurrency(resA.totalWeeklyGross)} color="ocean" />
            <StatCard title="Est. Take Home" value={formatCurrency(resA.estimatedWeeklyNet)} color="teal" highlight />
            <StatCard title="Taxable Base" value={formatCurrency(resA.weeklyTaxable)} subtext="Drives OT & SS" color="blue" />
            <StatCard title="Tax-Free" value={formatCurrency(resA.totalWeeklyStipends)} subtext="Housing + M&IE" color="green" />
        </div>

        <div className="flex flex-col md:flex-row gap-6">
             <div className="flex-1 h-80 min-h-[320px]">
                <h3 className="text-sm font-medium text-slate-600 mb-2 text-center">Pay Package Composition</h3>
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={pieDataA}
                            cx="50%"
                            cy="45%"
                            innerRadius={60}
                            outerRadius={80}
                            fill="#8884d8"
                            paddingAngle={5}
                            dataKey="value"
                        >
                            {pieDataA.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip formatter={(value: number) => formatCurrency(value)} />
                        <Legend verticalAlign="bottom" height={undefined} wrapperStyle={{ paddingTop: "20px" }}/>
                    </PieChart>
                </ResponsiveContainer>
            </div>
            
            <div className="flex-1 bg-slate-50 rounded-lg p-5">
                <h3 className="text-sm font-bold text-brand-ocean mb-4 border-b border-slate-200 pb-2">Key Metrics</h3>
                <ul className="space-y-3 text-sm">
                    <li className="flex justify-between items-center">
                        <span className="text-slate-600">Overtime Rate (1.5x Base)</span>
                        <span className="font-mono font-bold text-brand-ocean">{formatCurrency(resA.overtimeRate)}/hr</span>
                    </li>
                     <li className="flex justify-between items-center">
                        <span className="text-slate-600">Total Contract Value</span>
                        <span className="font-mono font-bold text-brand-ocean">{formatCurrency(resA.totalContractValue)}</span>
                    </li>
                    <li className="flex justify-between items-center">
                        <span className="text-slate-600">Taxable Percentage</span>
                        <span className="font-mono font-bold text-brand-ocean">{Math.round((resA.weeklyTaxable / resA.totalWeeklyGross) * 100)}%</span>
                    </li>
                    <li className="flex justify-between items-center">
                        <span className="text-slate-600">Stipend Percentage</span>
                        <span className="font-mono font-bold text-brand-teal">{Math.round((resA.totalWeeklyStipends / resA.totalWeeklyGross) * 100)}%</span>
                    </li>
                </ul>
                <div className="mt-4 p-3 bg-yellow-50 border border-brand-yellow/30 rounded text-xs text-brand-ocean flex gap-2">
                    <AlertTriangle size={16} className="shrink-0 text-brand-yellow" />
                    <span>A low taxable percentage means lower overtime pay and lower Social Security contributions.</span>
                </div>
            </div>
        </div>
      </div>

      {/* Comparison View */}
      {isComparing && resB && (
        <div className="bg-white rounded-xl shadow-sm border border-brand-ocean/20 p-6 animate-fade-in">
           <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-brand-ocean">Side-by-Side Comparison</h2>
                <div className="flex gap-4">
                     <div className="text-right">
                        <p className="text-xs text-slate-500 uppercase">Offer A (Teal)</p>
                        <p className="font-bold text-brand-teal">{formatCurrency(resA.estimatedWeeklyNet)} <span className="text-xs text-slate-400">net</span></p>
                    </div>
                     <div className="text-right">
                        <p className="text-xs text-slate-500 uppercase">Offer B (Ocean)</p>
                        <p className="font-bold text-brand-ocean">{formatCurrency(resB.estimatedWeeklyNet)} <span className="text-xs text-slate-400">net</span></p>
                    </div>
                </div>
            </div>

            <div className="h-80 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                    data={comparisonData}
                    margin={{
                        top: 5,
                        right: 30,
                        left: 20,
                        bottom: 5,
                    }}
                    >
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" />
                    <YAxis tickFormatter={(val) => `$${val}`} />
                    <Tooltip formatter={(value: number) => formatCurrency(value)} cursor={{fill: '#f8fafc'}} />
                    <Legend />
                    <Bar dataKey="OfferA" fill="#00AAA1" name="Offer A" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="OfferB" fill="#3E4E56" name="Offer B" radius={[4, 4, 0, 0]} />
                    </BarChart>
                </ResponsiveContainer>
            </div>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                 <div className={`p-4 rounded-lg border ${resA.overtimeRate > resB.overtimeRate ? 'bg-teal-50 border-brand-teal' : 'bg-slate-100 border-brand-ocean'}`}>
                    <h4 className="font-bold text-brand-ocean mb-1 flex items-center gap-2">
                        <Clock size={16} /> Better Overtime?
                    </h4>
                    <p className="text-sm text-slate-600">
                        {resA.overtimeRate > resB.overtimeRate 
                            ? `Offer A pays ${formatCurrency(resA.overtimeRate - resB.overtimeRate)} more per OT hour.` 
                            : `Offer B pays ${formatCurrency(resB.overtimeRate - resA.overtimeRate)} more per OT hour.`}
                    </p>
                 </div>
                  <div className={`p-4 rounded-lg border ${resA.estimatedWeeklyNet > resB.estimatedWeeklyNet ? 'bg-teal-50 border-brand-teal' : 'bg-slate-100 border-brand-ocean'}`}>
                    <h4 className="font-bold text-brand-ocean mb-1 flex items-center gap-2">
                        <DollarSign size={16} /> Higher Net Pay?
                    </h4>
                    <p className="text-sm text-slate-600">
                        {resA.estimatedWeeklyNet > resB.estimatedWeeklyNet 
                            ? `Offer A nets approx. ${formatCurrency(resA.estimatedWeeklyNet - resB.estimatedWeeklyNet)} more weekly.` 
                            : `Offer B nets approx. ${formatCurrency(resB.estimatedWeeklyNet - resA.estimatedWeeklyNet)} more weekly.`}
                    </p>
                 </div>
            </div>
        </div>
      )}
    </div>
  );
};

export default ResultsSection;