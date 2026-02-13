# CLAUDE.md - Travel Nurse Pay Package Calculator

## Project Overview

This is a React-based web application designed to help travel nurses understand and compare their compensation packages. The calculator breaks down pay packages into taxable wages, tax-free stipends, bonuses, and provides comparison tools to evaluate multiple offers side-by-side.

**Purpose**: Help travel nurses make informed decisions by revealing the true value of pay packages beyond "blended rates" that can be misleading.

**Target Users**: Travel nurses evaluating job offers from Advantage Medical Professionals and other agencies.

**Live App**: https://ai.studio/apps/drive/12StgKdPlPZqc9zw-vad8ilxq_BatP83s

## Tech Stack

- **Framework**: React 18.2.0 (using TypeScript)
- **Build Tool**: Vite 6.2.0
- **Styling**: TailwindCSS (via CDN in index.html)
- **Charts**: Recharts 2.12.7 (pie charts and bar charts)
- **Icons**: Lucide React 0.344.0
- **Fonts**: Source Sans Pro (Google Fonts)
- **TypeScript**: 5.8.2
- **Module System**: ESM with import maps in HTML

## Architecture & File Structure

```
/
├── App.tsx                    # Main application component with state management
├── index.tsx                  # React app entry point
├── types.ts                   # TypeScript type definitions
├── index.html                 # HTML entry with Tailwind config, analytics, and HubSpot integration
├── components/
│   ├── InputSection.tsx       # Input form for pay package details
│   ├── ResultsSection.tsx     # Results display with charts and calculations
│   └── EducationalSection.tsx # Educational content accordion
├── package.json               # Dependencies and scripts
├── vite.config.ts             # Vite configuration
├── tsconfig.json              # TypeScript configuration
└── .gitignore                 # Git ignore patterns
```

### Component Architecture

**Single-Page Application** with the following component hierarchy:

```
App (state container)
├── Header (logo, CTA, controls)
├── InputSection (Package A)
├── InputSection (Package B) [conditional]
├── ResultsSection
│   ├── StatCards
│   ├── PieChart (Recharts)
│   └── BarChart (Recharts) [comparison mode]
├── EducationalSection
│   └── AccordionItems
└── Footer
```

## Core Data Model

### PayPackage Interface (types.ts:1-13)
```typescript
{
  id: string;                    // Unique identifier
  name: string;                  // Display name (e.g., "Offer A")
  hourlyRate: number;            // Taxable base hourly wage
  hoursPerWeek: number;          // Expected weekly hours
  housingStipend: number;        // Tax-free housing amount
  housingStipendFreq: 'weekly' | 'daily';
  mieStipend: number;            // Meals & Incidentals Expense
  mieStipendFreq: 'weekly' | 'daily';
  oneTimeBonuses: number;        // Sign-on, travel reimbursement, etc.
  contractLengthWeeks: number;   // Total contract duration
  estimatedTaxRate: number;      // User's estimated tax percentage
}
```

### CalculatedResults Interface (types.ts:15-26)
All derived values computed from PayPackage inputs.

## Key Components

### 1. App.tsx (Root Component)
**Location**: App.tsx:1-171

**Responsibilities**:
- State management for Package A and Package B
- Comparison mode toggle
- Layout orchestration
- Reset functionality

**Key State**:
- `packageA`: PayPackage - First offer (always visible)
- `packageB`: PayPackage - Second offer (comparison mode)
- `isComparing`: boolean - Toggle between single/comparison view

**State Management Pattern**: Simple React useState, props drilling to children.

### 2. InputSection.tsx
**Location**: components/InputSection.tsx:1-207

**Responsibilities**:
- Collect pay package input data
- Validate and parse numeric inputs
- Support both "teal" and "ocean" color themes
- Dynamic frequency selectors (weekly/daily)

**Props**:
- `data`: PayPackage
- `onChange`: (field, value) => void
- `label`: string (default: "Offer Details")
- `colorTheme`: 'teal' | 'ocean' (default: 'teal')

**Input Sections**:
1. Contract Basics (weeks, hours/week)
2. Taxable Income (hourly rate)
3. Tax-Free Stipends (housing, M&IE with frequency selectors)
4. Bonuses & Taxes (one-time bonuses, tax rate %)

### 3. ResultsSection.tsx
**Location**: components/ResultsSection.tsx:1-263

**Responsibilities**:
- Calculate all derived metrics from input data
- Display pie chart showing pay composition
- Display comparison bar chart (when comparing)
- Show key metrics and warnings

**Calculation Logic** (calculateResults function, ResultsSection.tsx:12-43):
```
Weekly Taxable = hourlyRate × hoursPerWeek
Weekly Stipends = housing + M&IE (normalized to weekly)
Weekly Bonuses = oneTimeBonuses / contractLengthWeeks
Total Weekly Gross = taxable + stipends + bonuses
Blended Hourly = totalWeeklyGross / hoursPerWeek
Net Pay = (taxable × taxMultiplier) + stipends + (bonuses × taxMultiplier)
Overtime Rate = hourlyRate × 1.5
Total Contract Value = totalWeeklyGross × contractLengthWeeks
```

**Charts**:
- Pie Chart: Shows breakdown of weekly pay components
- Bar Chart: Side-by-side comparison of key metrics

### 4. EducationalSection.tsx
**Location**: components/EducationalSection.tsx:1-89

**Responsibilities**:
- Educate users about travel nursing compensation
- Warning signs (red flags)
- Overtime calculation explanation
- Tax-free stipend eligibility rules
- Questions to ask recruiters

**Pattern**: Accordion UI with controlled state (only one section open at a time).

## Brand Identity & Design System

### Color Palette
Defined in index.html:20-37 (Tailwind config)

```javascript
brand: {
  teal: '#00AAA1',      // Primary brand color
  darkTeal: '#137D79',  // Accent/hover state
  ocean: '#3E4E56',     // Secondary/text color
  yellow: '#FFC700',    // Warning/alert color
}
```

**Usage Guidelines**:
- **Teal (#00AAA1)**: Primary actions, highlights, "Offer A" in comparison mode
- **Ocean (#3E4E56)**: Default text, "Offer B" in comparison mode, headers
- **Dark Teal (#137D79)**: Hover states, accents
- **Yellow (#FFC700)**: Warnings, alerts (used sparingly due to readability on white)
- **Slate variants**: Neutral backgrounds, borders, secondary text

### Typography
- **Font**: Source Sans Pro (weights: 300, 400, 600, 700)
- **Hierarchy**:
  - Headers: font-bold text-brand-ocean
  - Labels: text-sm font-medium
  - Stats: text-2xl font-bold with brand colors

### Component Styling Patterns
- Cards: `bg-white rounded-xl shadow-sm border border-slate-200`
- Inputs: `rounded-md border-slate-300 bg-slate-50`
- Focus states: `focus:ring-2 focus:ring-brand-{color}`
- Hover: Subtle transitions on backgrounds and colors

## Development Workflows

### Local Development

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run dev server**:
   ```bash
   npm run dev
   ```
   - Runs on http://localhost:3000
   - Server binds to 0.0.0.0 (accessible from network)
   - Hot module replacement enabled

3. **Build for production**:
   ```bash
   npm run build
   ```
   - Outputs to `dist/` directory

4. **Preview production build**:
   ```bash
   npm run preview
   ```

### Git Workflow

**Current Branch**: `claude/add-claude-documentation-ddlPY`

**Branch Strategy**:
- `main`: Production branch
- `master`: Legacy branch
- `claude/*`: Feature branches for AI-assisted development

**Important**: When working on this repository:
- Always develop on the designated `claude/add-claude-documentation-ddlPY` branch
- Commit with clear, descriptive messages
- Push to origin with: `git push -u origin claude/add-claude-documentation-ddlPY`

### Environment Variables

**Note**: The app references `GEMINI_API_KEY` in vite.config.ts but does NOT actually use Google's Gemini API in the current implementation. This appears to be legacy configuration from the AI Studio template.

**No sensitive environment variables required** for the calculator to function.

## Code Conventions & Patterns

### TypeScript Patterns

1. **Strict typing**: All components use proper TypeScript interfaces
2. **Props interfaces**: Defined inline with components
3. **Type safety**: Avoid `any` types; use specific types or unions
4. **Module resolution**: Uses `@/*` path alias for imports

### React Patterns

1. **Functional Components**: All components are functional (no class components)
2. **Hooks**:
   - `useState` for local state
   - No custom hooks (simple app)
3. **Props drilling**: State passed from App → children (no context needed)
4. **Controlled inputs**: All form inputs controlled via state

### Naming Conventions

- **Components**: PascalCase (e.g., `InputSection`, `ResultsSection`)
- **Files**: PascalCase matching component name (e.g., `InputSection.tsx`)
- **Functions**: camelCase (e.g., `calculateResults`, `handleChange`)
- **Constants**: UPPER_CASE for global constants (e.g., `COLORS`)
- **Interfaces**: PascalCase (e.g., `PayPackage`, `CalculatedResults`)

### State Management

- **Simple state**: Just useState (no Redux, Zustand, etc.)
- **State location**: Top-level state in App.tsx
- **State updates**: Immutable updates using spread operator
- **Callbacks**: Pass update functions as props

### Styling Patterns

1. **Tailwind utility classes**: Primary styling method
2. **Inline config**: Tailwind configured in index.html (not separate config file)
3. **Conditional classes**: Use template literals for dynamic styling
4. **Responsive**: Mobile-first approach (sm:, md:, lg: breakpoints)
5. **Theme variants**: Color themes passed as props (teal vs ocean)

## Important Domain Knowledge

### Travel Nursing Compensation

**Key Concepts**:

1. **Blended Rate**: Total weekly pay ÷ hours = misleading metric that hides tax implications
2. **Taxable Base**: Hourly wage subject to taxes, SS, Medicare
3. **Tax-Free Stipends**: Housing and M&IE based on GSA per diem rates
4. **Overtime Calculation**: 1.5× taxable base (NOT blended rate)
5. **Tax Home Requirements**: Must maintain permanent residence to qualify for tax-free stipends

**Red Flags** (EducationalSection.tsx:35-42):
- No line-by-line breakdown
- Excessive stipends (above GSA limits)
- Hours-based stipends (should be day-based)
- Very low taxable base ($15-20/hr)

**Why This Matters**:
- Low taxable base = lower overtime pay
- Low taxable base = lower Social Security contributions
- Low taxable base = harder to qualify for loans/mortgages
- Excessive stipends = potential IRS audit risk

## Integration Points

### Third-Party Services

1. **Google Analytics**: Tag ID `G-N2QCWRE7EV` (index.html:4-12)
2. **HubSpot**:
   - Script: ID `23122670` (index.html:76)
   - CTA Embed: `201049964412` (App.tsx:55-68)
   - Purpose: Lead capture for "Talk to a Recruiter"
3. **Google Fonts**: Source Sans Pro
4. **Tailwind CDN**: https://cdn.tailwindcss.com

### External Links

- Logo image: HubSpot CDN
- GSA per diem rates: https://www.gsa.gov/travel/plan-book/per-diem-rates
- HubSpot CTA: Tracking redirect for recruiter contact

## AI Assistant Guidelines

### When Making Changes

1. **Understand the domain**: This is financial/healthcare domain. Accuracy matters.
2. **Preserve calculations**: The math in `calculateResults` is precise. Test any changes.
3. **Maintain brand consistency**: Always use the brand color palette.
4. **Mobile responsiveness**: Test changes on mobile (grid layouts, sticky headers).
5. **Type safety**: Maintain strict TypeScript typing.

### Common Tasks

#### Adding a New Input Field

1. Add property to `PayPackage` interface in types.ts
2. Update `defaultPackage` in App.tsx:8-20
3. Add input field to InputSection.tsx
4. Update `calculateResults` logic if needed
5. Display result in ResultsSection.tsx

#### Modifying Calculations

1. Locate `calculateResults` function (ResultsSection.tsx:12-43)
2. Update formula (ensure weekly normalization)
3. Update `CalculatedResults` interface if adding new metrics
4. Add display logic to ResultsSection
5. Consider adding educational content to EducationalSection

#### Styling Changes

1. Reference brand colors from Tailwind config
2. Use existing patterns (rounded-xl, shadow-sm, etc.)
3. Test responsive behavior (sm:, md:, lg:)
4. Ensure accessibility (contrast ratios, focus states)

#### Adding New Components

1. Create in `/components` directory
2. Use functional component pattern
3. Define props interface
4. Import and use in App.tsx
5. Follow existing naming conventions

### Testing Considerations

**No automated tests** are currently configured. When making changes:

1. **Manual testing**:
   - Test default values render correctly
   - Test input validation (negative numbers, decimals)
   - Test comparison mode toggle
   - Test reset button
   - Test responsive layouts

2. **Calculation verification**:
   - Use known inputs with hand-calculated expected outputs
   - Verify overtime rate = base × 1.5
   - Verify weekly/daily stipend normalization
   - Check edge cases (0 hours, 0 weeks, etc.)

3. **Browser testing**:
   - Chrome/Edge (primary)
   - Safari (Webkit differences)
   - Mobile browsers (iOS Safari, Chrome Mobile)

### Performance Considerations

1. **Build size**: Charts library (Recharts) is largest dependency
2. **Import maps**: Using ESM from CDN (esm.sh) - no bundling overhead
3. **Images**: Logo loaded from external CDN
4. **Analytics**: Scripts loaded async/defer
5. **No large state**: Simple object state, no optimization needed

### Accessibility Notes

**Current state**: Basic accessibility (could be improved)

**Present**:
- Semantic HTML structure
- Label associations for inputs
- Alt text on images
- Keyboard navigation (native inputs)

**Missing**:
- ARIA labels on charts
- Screen reader announcements for dynamic updates
- Focus management in comparison mode toggle
- Keyboard shortcuts

### Security Considerations

1. **No sensitive data**: All calculations client-side
2. **No authentication**: Public tool
3. **No API calls**: Pure frontend application
4. **XSS prevention**: React's built-in escaping
5. **Third-party scripts**: Google Analytics, HubSpot (standard marketing tools)

## Maintenance Notes

### Dependencies

**Last updated**: February 2026

**Update strategy**:
- React 18.2.0 (stable, long-term support)
- Vite 6.x (keep minor versions current)
- Recharts 2.x (stable API)
- TypeScript 5.8.x (latest stable)

**Breaking change risks**:
- Low: React 18 is stable
- Medium: Vite major version updates
- Low: Recharts API is mature
- Low: Tailwind via CDN (no build dependency)

### Known Issues

1. **Gemini API Key**: Referenced in vite.config.ts but not used (legacy from template)
2. **HubSpot CTA**: Has inline error handling for image load failures
3. **Import maps**: Browser compatibility (works in modern browsers, IE not supported)

### Future Enhancement Ideas

1. **Save/share functionality**: URL parameters for sharing configurations
2. **PDF export**: Generate printable pay package comparison
3. **Historical comparisons**: Save multiple offers for tracking
4. **GSA rate integration**: Auto-populate stipend limits by location
5. **Tax calculator**: More sophisticated tax estimation
6. **Mobile app**: React Native version
7. **Automated tests**: Jest + React Testing Library
8. **Accessibility improvements**: WCAG 2.1 AA compliance

## Quick Reference

### File Locations
- Main app: `App.tsx`
- Types: `types.ts`
- Input form: `components/InputSection.tsx`
- Results/charts: `components/ResultsSection.tsx`
- Education: `components/EducationalSection.tsx`
- Config: `vite.config.ts`, `tsconfig.json`
- Entry: `index.tsx`, `index.html`

### Key Functions
- Calculate results: `ResultsSection.tsx:12` (calculateResults)
- Format currency: `ResultsSection.tsx:45` (formatCurrency)
- Handle input changes: `InputSection.tsx:24` (handleChange)

### State Flow
```
User Input → InputSection
    ↓
App.tsx (setState)
    ↓
ResultsSection (calculate & display)
```

### Color Quick Reference
```css
Teal:       #00AAA1  (brand-teal)
Dark Teal:  #137D79  (brand-darkTeal)
Ocean:      #3E4E56  (brand-ocean)
Yellow:     #FFC700  (brand-yellow)
```

---

**Last Updated**: February 13, 2026
**Maintainer**: Advantage Medical Professionals
**AI Assistant Version**: This documentation is optimized for Claude Code and other AI assistants.
