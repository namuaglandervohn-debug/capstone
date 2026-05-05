import React, { useState, useRef } from 'react';
import {
  ArrowLeft, ClipboardList, Scale, Award, FileText,
  Plus, Trash2, Printer, Send, ChevronRight, ChevronLeft,
  CheckCircle2, Upload, Eye, Download, X, Calendar,
  GraduationCap, Briefcase, User, BookOpen, Star,
} from 'lucide-react';
import { useNavigate } from 'react-router';
import { JUAN } from '../../data/juanData';

const PRIMARY = '#359A6F';

// ─── Shared Page Header ────────────────────────────────────────────────────────
function PageHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  const navigate = useNavigate();
  return (
    <div className="flex items-center gap-3">
      <button
        onClick={() => navigate('/employee')}
        className="p-2 rounded-xl border border-gray-200 text-gray-500 hover:bg-gray-50 hover:text-gray-700 transition-colors dark-btn-back"
      >
        <ArrowLeft className="w-4 h-4" />
      </button>
      <div>
        <h1 className="text-gray-900" style={{ fontSize: '18px', fontWeight: 700 }}>{title}</h1>
        <p className="text-gray-400 mt-0.5" style={{ fontSize: '12px' }}>
          {subtitle ?? `${JUAN.name} · ${JUAN.id} · `}
          {!subtitle && <span className="font-medium text-gray-600">{JUAN.outlet} - {JUAN.position}</span>}
        </p>
      </div>
    </div>
  );
}

// ─── Section Card ─────────────────────────────────────────────────────────────
function SectionCard({ title, children, icon: Icon, iconColor = PRIMARY }: {
  title: string; children: React.ReactNode;
  icon?: React.ElementType; iconColor?: string;
}) {
  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden dark-card">
      <div className="flex items-center gap-3 px-5 py-4 border-b border-gray-50">
        {Icon && (
          <div className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0" style={{ background: `${iconColor}18` }}>
            <Icon className="w-4 h-4" style={{ color: iconColor }} />
          </div>
        )}
        <h2 className="text-gray-800 font-semibold" style={{ fontSize: '14px' }}>{title}</h2>
      </div>
      <div className="p-5">{children}</div>
    </div>
  );
}

function FieldRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-4 items-start">
      <label className="text-gray-500 pt-2.5 shrink-0" style={{ fontSize: '12px', fontWeight: 500 }}>{label}</label>
      <div className="sm:col-span-2">{children}</div>
    </div>
  );
}

const inputCls = "w-full px-3 py-2.5 border border-gray-200 rounded-xl bg-gray-50 text-gray-700 focus:outline-none focus:border-[#359A6F] focus:ring-2 focus:ring-[#359A6F]/10 transition-all";

// ═══════════════════════════════════════════════════════════════════════════════
// DTR FORM
// ═══════════════════════════════════════════════════════════════════════════════
const DTR_PERIOD = 'April 7 – 11, 2026';
const DTR_DATA = [
  { date: 'Apr 7, Mon',  amIn: '08:01', amOut: '12:00', pmIn: '13:00', pmOut: '17:02', reg: 8.0, ot: 0,   tard: 1,  ut: 0, status: 'Present' },
  { date: 'Apr 8, Tue',  amIn: '07:58', amOut: '12:00', pmIn: '13:00', pmOut: '17:00', reg: 8.0, ot: 0,   tard: 0,  ut: 0, status: 'Present' },
  { date: 'Apr 9, Wed',  amIn: '08:15', amOut: '12:00', pmIn: '13:00', pmOut: '19:00', reg: 8.0, ot: 2.0, tard: 15, ut: 0, status: 'Late'    },
  { date: 'Apr 10, Thu', amIn: '—',     amOut: '—',     pmIn: '—',     pmOut: '—',     reg: 0,   ot: 0,   tard: 0,  ut: 8, status: 'On Leave' },
  { date: 'Apr 11, Fri', amIn: '07:55', amOut: '12:00', pmIn: '13:00', pmOut: '17:00', reg: 8.0, ot: 0,   tard: 0,  ut: 0, status: 'Present' },
];
const statusClr: Record<string, string> = {
  Present:  'bg-emerald-50 text-emerald-700 border border-emerald-100',
  Late:     'bg-amber-50 text-amber-700 border border-amber-100',
  Absent:   'bg-red-50 text-red-700 border border-red-100',
  'On Leave':'bg-blue-50 text-blue-700 border border-blue-100',
};

export function DTRForm() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <div className="space-y-5 max-w-4xl mx-auto">
      <PageHeader title="Daily Time Record (DTR)" />

      {submitted && (
        <div className="flex items-center gap-3 p-4 rounded-2xl border" style={{ background: '#EBF5F0', borderColor: '#A7F3D0' }}>
          <CheckCircle2 className="w-5 h-5 shrink-0" style={{ color: PRIMARY }} />
          <div>
            <p className="font-semibold" style={{ fontSize: '13px', color: '#065F46' }}>DTR Submitted Successfully</p>
            <p style={{ fontSize: '11px', color: '#047857' }}>Your DTR for {DTR_PERIOD} has been forwarded to HR Officer Ana Reyes for verification.</p>
          </div>
        </div>
      )}

      {/* Period selector */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 dark-card">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Calendar className="w-5 h-5" style={{ color: PRIMARY }} />
            <div>
              <p className="text-gray-800 font-semibold" style={{ fontSize: '14px' }}>Payroll Period</p>
              <p className="text-gray-400" style={{ fontSize: '11px' }}>{DTR_PERIOD}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <select className="px-3 py-2 border border-gray-200 rounded-xl bg-gray-50 text-gray-700 focus:outline-none focus:border-[#359A6F]" style={{ fontSize: '12px' }}>
              <option>April 7 – 11, 2026</option>
              <option>March 31 – April 4, 2026</option>
              <option>March 24 – 28, 2026</option>
            </select>
            <div className="flex gap-1">
              <button className="p-2 rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors"><ChevronLeft className="w-4 h-4 text-gray-400" /></button>
              <button className="p-2 rounded-xl border border-gray-200 hover:bg-gray-50 transition-colors"><ChevronRight className="w-4 h-4 text-gray-400" /></button>
            </div>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: 'Reg. Hours', value: DTR_DATA.reduce((s, r) => s + r.reg, 0) + 'h', color: PRIMARY,    bg: '#EBF5F0' },
          { label: 'Overtime',   value: DTR_DATA.reduce((s, r) => s + r.ot, 0) + 'h',  color: '#8B5CF6',  bg: '#F5F3FF' },
          { label: 'Tardiness',  value: DTR_DATA.reduce((s, r) => s + r.tard, 0) + 'm',color: '#F59E0B',  bg: '#FFF8EB' },
          { label: 'Undertime',  value: DTR_DATA.reduce((s, r) => s + r.ut, 0) + 'h',  color: '#EF4444',  bg: '#FEF2F2' },
        ].map(s => (
          <div key={s.label} className="bg-white rounded-xl border border-gray-100 p-3.5 dark-card">
            <p className="font-black" style={{ fontSize: '22px', color: s.color }}>{s.value}</p>
            <p className="text-gray-500 mt-0.5" style={{ fontSize: '11px' }}>{s.label}</p>
          </div>
        ))}
      </div>

      {/* DTR Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden dark-card">
        <div className="px-5 py-4 border-b border-gray-50">
          <h2 className="text-gray-800 font-semibold" style={{ fontSize: '14px' }}>
            Clock-In / Clock-Out Log
          </h2>
          <p className="text-gray-400 mt-0.5" style={{ fontSize: '11px' }}>Synced from biometric device · {JUAN.outlet}</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px]" style={{ fontSize: '12px' }}>
            <thead>
              <tr className="bg-gray-50/50 border-b border-gray-100">
                {['Date', 'AM In', 'AM Out', 'PM In', 'PM Out', 'Reg Hrs', 'OT', 'Tardiness', 'UT', 'Status'].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-gray-400 uppercase tracking-wide" style={{ fontSize: '9px', fontWeight: 700 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {DTR_DATA.map((row) => (
                <tr key={row.date} className="hover:bg-gray-50/50 transition-colors">
                  <td className="px-4 py-3.5 text-gray-800 font-medium" style={{ fontSize: '12px' }}>{row.date}</td>
                  <td className="px-4 py-3.5 font-mono text-gray-600">{row.amIn}</td>
                  <td className="px-4 py-3.5 font-mono text-gray-600">{row.amOut}</td>
                  <td className="px-4 py-3.5 font-mono text-gray-600">{row.pmIn}</td>
                  <td className="px-4 py-3.5 font-mono text-gray-600">{row.pmOut}</td>
                  <td className="px-4 py-3.5 text-gray-700 font-semibold">{row.reg > 0 ? `${row.reg}h` : '—'}</td>
                  <td className="px-4 py-3.5">
                    {row.ot > 0 ? <span className="text-purple-600 font-semibold">+{row.ot}h</span> : <span className="text-gray-300">—</span>}
                  </td>
                  <td className="px-4 py-3.5">
                    {row.tard > 0 ? <span className="text-amber-500 font-semibold">{row.tard}m</span> : <span className="text-gray-300">—</span>}
                  </td>
                  <td className="px-4 py-3.5">
                    {row.ut > 0 ? <span className="text-red-500 font-semibold">{row.ut}h</span> : <span className="text-gray-300">—</span>}
                  </td>
                  <td className="px-4 py-3.5">
                    <span className={`px-2 py-0.5 rounded-full text-[9px] font-semibold ${statusClr[row.status]}`}>{row.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between flex-wrap gap-3 px-5 py-4 border-t border-gray-50 bg-gray-50/50">
          <p className="text-gray-400" style={{ fontSize: '11px' }}>
            Attested by employee: <span className="font-semibold text-gray-600">{JUAN.name}</span> · I certify that this DTR is true and correct.
          </p>
          <div className="flex items-center gap-2">
            <button className="flex items-center gap-2 px-4 py-2 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors" style={{ fontSize: '12px' }}>
              <Printer className="w-4 h-4" /> Print DTR
            </button>
            <button
              onClick={() => setSubmitted(true)}
              className="flex items-center gap-2 px-5 py-2 rounded-xl text-white hover:opacity-90 transition-opacity"
              style={{ background: PRIMARY, fontSize: '12px', fontWeight: 500 }}
            >
              <Send className="w-4 h-4" /> Submit DTR
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// SALN FORM (Multi-Step)
// ═══════════════════════════════════════════════════════════════════════════════
interface RealProperty  { desc: string; location: string; area: string; year: string; mv: string; av: string }
interface PersonalProp  { desc: string; year: string; mv: string }
interface Liability     { nature: string; creditor: string; balance: string }

const STEP_LABELS = ['Declarant', 'Real Properties', 'Personal Properties', 'Liabilities', 'Review & Submit'];

export function SALNPage() {
  const [step, setStep]                   = useState(0);
  const [submitted, setSubmitted]         = useState(false);
  const [realProps, setRealProps]         = useState<RealProperty[]>([{ desc: '', location: '', area: '', year: '', mv: '', av: '' }]);
  const [personalProps, setPersonalProps] = useState<PersonalProp[]>([{ desc: '', year: '', mv: '' }]);
  const [liabilities, setLiabilities]    = useState<Liability[]>([{ nature: '', creditor: '', balance: '' }]);
  const [declarant, setDeclarant]         = useState({ name: JUAN.name, position: JUAN.position, outlet: JUAN.outlet, asOf: '2026-04-30', spouse: '', spouseOcc: '' });

  const addRow = <T extends object>(setter: React.Dispatch<React.SetStateAction<T[]>>, blank: T) =>
    setter(p => [...p, { ...blank }]);

  const rmRow = <T,>(setter: React.Dispatch<React.SetStateAction<T[]>>, i: number) =>
    setter(p => p.filter((_, idx) => idx !== i));

  const updateRow = <T,>(setter: React.Dispatch<React.SetStateAction<T[]>>, i: number, field: keyof T, val: string) =>
    setter(p => p.map((row, idx) => idx === i ? { ...row, [field]: val } : row));

  if (submitted) {
    return (
      <div className="max-w-4xl mx-auto space-y-5">
        <PageHeader title="SALN" />
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-12 flex flex-col items-center text-center dark-card">
          <div className="w-20 h-20 rounded-full flex items-center justify-center mb-5" style={{ background: '#EBF5F0' }}>
            <CheckCircle2 className="w-10 h-10" style={{ color: PRIMARY }} />
          </div>
          <h2 className="text-gray-900" style={{ fontSize: '18px', fontWeight: 700 }}>SALN Submitted</h2>
          <p className="text-gray-500 mt-2 max-w-sm" style={{ fontSize: '13px' }}>
            Your Statement of Assets, Liabilities, and Net Worth for FY 2026 has been filed and forwarded to HR Compliance.
          </p>
          <button onClick={() => { setSubmitted(false); setStep(0); }}
            className="mt-6 px-6 py-2.5 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
            style={{ fontSize: '13px' }}>
            File Another
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      <PageHeader title="SALN — Statement of Assets, Liabilities & Net Worth" />

      {/* Progress Steps */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm px-5 py-4 dark-card">
        <div className="flex items-center gap-0">
          {STEP_LABELS.map((label, i) => (
            <React.Fragment key={label}>
              <button
                onClick={() => setStep(i)}
                className="flex flex-col items-center gap-1.5 flex-1"
              >
                <div
                  className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold transition-all"
                  style={{
                    background: i < step ? PRIMARY : i === step ? PRIMARY : '#E5E7EB',
                    fontSize: '12px',
                    color: i <= step ? '#fff' : '#9CA3AF',
                  }}
                >
                  {i < step ? <CheckCircle2 className="w-4 h-4" /> : i + 1}
                </div>
                <span
                  className="hidden sm:block text-center leading-tight"
                  style={{ fontSize: '9px', color: i === step ? PRIMARY : '#9CA3AF', fontWeight: i === step ? 600 : 400 }}
                >
                  {label}
                </span>
              </button>
              {i < STEP_LABELS.length - 1 && (
                <div className="flex-1 h-0.5 mb-5" style={{ background: i < step ? PRIMARY : '#E5E7EB' }} />
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Step 0: Declarant Info */}
      {step === 0 && (
        <SectionCard title="Declarant Information" icon={User} iconColor={PRIMARY}>
          <div className="space-y-4">
            <FieldRow label="Full Name">
              <input className={inputCls} value={declarant.name} onChange={e => setDeclarant(p => ({ ...p, name: e.target.value }))} />
            </FieldRow>
            <FieldRow label="Position / Title">
              <input className={inputCls} value={declarant.position} onChange={e => setDeclarant(p => ({ ...p, position: e.target.value }))} />
            </FieldRow>
            <FieldRow label="Department / Outlet">
              <input className={inputCls} value={declarant.outlet} onChange={e => setDeclarant(p => ({ ...p, outlet: e.target.value }))} />
            </FieldRow>
            <FieldRow label="As of (Date)">
              <input type="date" className={inputCls} value={declarant.asOf} onChange={e => setDeclarant(p => ({ ...p, asOf: e.target.value }))} />
            </FieldRow>
            <div className="border-t border-gray-100 pt-4">
              <p className="text-gray-500 mb-3" style={{ fontSize: '12px', fontWeight: 600 }}>Spouse Information (if applicable)</p>
              <div className="space-y-3">
                <FieldRow label="Spouse Name">
                  <input className={inputCls} value={declarant.spouse} onChange={e => setDeclarant(p => ({ ...p, spouse: e.target.value }))} placeholder="Leave blank if N/A" />
                </FieldRow>
                <FieldRow label="Spouse Occupation">
                  <input className={inputCls} value={declarant.spouseOcc} onChange={e => setDeclarant(p => ({ ...p, spouseOcc: e.target.value }))} placeholder="Leave blank if N/A" />
                </FieldRow>
              </div>
            </div>
          </div>
        </SectionCard>
      )}

      {/* Step 1: Real Properties */}
      {step === 1 && (
        <SectionCard title="Schedule of Real Properties" icon={FileText} iconColor="#3B82F6">
          <p className="text-gray-400 mb-4" style={{ fontSize: '11px' }}>
            List all real properties owned (land, house, building, condominium, etc.)
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px]" style={{ fontSize: '12px' }}>
              <thead>
                <tr className="border-b border-gray-100">
                  {['Description', 'Location', 'Area (sqm)', 'Year Acquired', 'Market Value', 'Assessed Value', ''].map(h => (
                    <th key={h} className="px-2 py-2 text-left text-gray-400 uppercase" style={{ fontSize: '9px', fontWeight: 600 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {realProps.map((row, i) => (
                  <tr key={i}>
                    {(['desc', 'location', 'area', 'year', 'mv', 'av'] as (keyof RealProperty)[]).map(field => (
                      <td key={field} className="px-2 py-2">
                        <input
                          className="w-full px-2 py-1.5 border border-gray-200 rounded-lg bg-gray-50 text-gray-700 focus:outline-none focus:border-[#359A6F]"
                          style={{ fontSize: '11px' }}
                          value={row[field]}
                          onChange={e => updateRow(setRealProps, i, field, e.target.value)}
                          placeholder={field === 'mv' || field === 'av' ? '₱0.00' : ''}
                        />
                      </td>
                    ))}
                    <td className="px-2 py-2">
                      <button onClick={() => rmRow(setRealProps, i)} className="p-1 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <button
            onClick={() => addRow(setRealProps, { desc: '', location: '', area: '', year: '', mv: '', av: '' })}
            className="mt-3 flex items-center gap-2 px-3 py-2 rounded-xl border border-dashed border-gray-300 text-gray-500 hover:bg-gray-50 transition-colors"
            style={{ fontSize: '12px' }}
          >
            <Plus className="w-3.5 h-3.5" /> Add Property
          </button>
        </SectionCard>
      )}

      {/* Step 2: Personal Properties */}
      {step === 2 && (
        <SectionCard title="Schedule of Personal Properties" icon={Star} iconColor="#8B5CF6">
          <p className="text-gray-400 mb-4" style={{ fontSize: '11px' }}>
            Motor vehicles, jewelry, appliances, and other items with significant value.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[400px]" style={{ fontSize: '12px' }}>
              <thead>
                <tr className="border-b border-gray-100">
                  {['Description', 'Year Acquired', 'Market Value', ''].map(h => (
                    <th key={h} className="px-2 py-2 text-left text-gray-400 uppercase" style={{ fontSize: '9px', fontWeight: 600 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {personalProps.map((row, i) => (
                  <tr key={i}>
                    {(['desc', 'year', 'mv'] as (keyof PersonalProp)[]).map(field => (
                      <td key={field} className="px-2 py-2">
                        <input
                          className="w-full px-2 py-1.5 border border-gray-200 rounded-lg bg-gray-50 text-gray-700 focus:outline-none focus:border-[#359A6F]"
                          style={{ fontSize: '11px' }}
                          value={row[field]}
                          onChange={e => updateRow(setPersonalProps, i, field, e.target.value)}
                          placeholder={field === 'mv' ? '₱0.00' : ''}
                        />
                      </td>
                    ))}
                    <td className="px-2 py-2">
                      <button onClick={() => rmRow(setPersonalProps, i)} className="p-1 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <button
            onClick={() => addRow(setPersonalProps, { desc: '', year: '', mv: '' })}
            className="mt-3 flex items-center gap-2 px-3 py-2 rounded-xl border border-dashed border-gray-300 text-gray-500 hover:bg-gray-50"
            style={{ fontSize: '12px' }}
          >
            <Plus className="w-3.5 h-3.5" /> Add Item
          </button>
        </SectionCard>
      )}

      {/* Step 3: Liabilities */}
      {step === 3 && (
        <SectionCard title="Schedule of Liabilities" icon={Scale} iconColor="#EF4444">
          <p className="text-gray-400 mb-4" style={{ fontSize: '11px' }}>
            All outstanding loans, mortgages, and financial obligations.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[400px]" style={{ fontSize: '12px' }}>
              <thead>
                <tr className="border-b border-gray-100">
                  {['Nature of Liability', 'Creditor / Institution', 'Outstanding Balance', ''].map(h => (
                    <th key={h} className="px-2 py-2 text-left text-gray-400 uppercase" style={{ fontSize: '9px', fontWeight: 600 }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {liabilities.map((row, i) => (
                  <tr key={i}>
                    {(['nature', 'creditor', 'balance'] as (keyof Liability)[]).map(field => (
                      <td key={field} className="px-2 py-2">
                        <input
                          className="w-full px-2 py-1.5 border border-gray-200 rounded-lg bg-gray-50 text-gray-700 focus:outline-none focus:border-[#359A6F]"
                          style={{ fontSize: '11px' }}
                          value={row[field]}
                          onChange={e => updateRow(setLiabilities, i, field, e.target.value)}
                          placeholder={field === 'balance' ? '₱0.00' : ''}
                        />
                      </td>
                    ))}
                    <td className="px-2 py-2">
                      <button onClick={() => rmRow(setLiabilities, i)} className="p-1 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <button
            onClick={() => addRow(setLiabilities, { nature: '', creditor: '', balance: '' })}
            className="mt-3 flex items-center gap-2 px-3 py-2 rounded-xl border border-dashed border-gray-300 text-gray-500 hover:bg-gray-50"
            style={{ fontSize: '12px' }}
          >
            <Plus className="w-3.5 h-3.5" /> Add Liability
          </button>
        </SectionCard>
      )}

      {/* Step 4: Review */}
      {step === 4 && (
        <SectionCard title="Review & Submit" icon={CheckCircle2} iconColor={PRIMARY}>
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { label: 'Real Properties',    val: realProps.length,    color: '#3B82F6' },
                { label: 'Personal Properties',val: personalProps.length, color: '#8B5CF6' },
                { label: 'Liabilities',         val: liabilities.length,  color: '#EF4444' },
              ].map(s => (
                <div key={s.label} className="rounded-xl p-4 border border-gray-100 text-center">
                  <p className="font-black" style={{ fontSize: '28px', color: s.color }}>{s.val}</p>
                  <p className="text-gray-500 mt-0.5" style={{ fontSize: '11px' }}>{s.label} declared</p>
                </div>
              ))}
            </div>
            <div className="p-4 rounded-xl bg-amber-50 border border-amber-100 text-amber-700" style={{ fontSize: '11px' }}>
              <strong>Certification:</strong> I hereby certify on my honor that the above statements are true, correct, and complete to the best of my knowledge and belief. Any false entry herein will be ground for administrative and/or criminal action under applicable Philippine laws and regulations.
            </div>
            <p className="text-gray-500" style={{ fontSize: '11px' }}>
              Declarant: <strong>{declarant.name}</strong> · {declarant.position} · {declarant.asOf}
            </p>
          </div>
        </SectionCard>
      )}

      {/* Navigation Buttons */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => setStep(s => Math.max(0, s - 1))}
          disabled={step === 0}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-40 transition-all"
          style={{ fontSize: '13px' }}
        >
          <ChevronLeft className="w-4 h-4" /> Previous
        </button>
        {step < STEP_LABELS.length - 1 ? (
          <button
            onClick={() => setStep(s => s + 1)}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-white hover:opacity-90"
            style={{ background: PRIMARY, fontSize: '13px', fontWeight: 500 }}
          >
            Next Step <ChevronRight className="w-4 h-4" />
          </button>
        ) : (
          <button
            onClick={() => setSubmitted(true)}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-white hover:opacity-90"
            style={{ background: PRIMARY, fontSize: '13px', fontWeight: 500 }}
          >
            <Send className="w-4 h-4" /> Submit SALN
          </button>
        )}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// CERTIFICATES PAGE
// ═══════════════════════════════════════════════════════════════════════════════
const CERT_COLORS = ['#359A6F', '#3B82F6', '#8B5CF6', '#F59E0B', '#EC4899', '#10B981'];
const INITIAL_CERTS = [
  { id: '1', title: 'Barista Certification',           issuer: 'TESDA',              date: 'Mar 2025', type: 'Professional',  color: CERT_COLORS[0], file: 'BaristaCert_2025.pdf'    },
  { id: '2', title: 'Food Safety Training',            issuer: 'DOH Accredited',     date: 'Jan 2025', type: 'Compliance',    color: CERT_COLORS[1], file: 'FoodSafety_2025.pdf'     },
  { id: '3', title: 'Service Excellence Award',        issuer: 'Buenaventura Estate',date: 'Dec 2024', type: 'Award',         color: CERT_COLORS[2], file: 'ServiceExcellence.pdf'   },
  { id: '4', title: 'First Aid & CPR',                 issuer: 'Philippine Red Cross',date:'Oct 2024', type: 'Training',      color: CERT_COLORS[3], file: 'FirstAid_2024.pdf'       },
  { id: '5', title: 'Certificate of Employment',       issuer: 'Buenaventura Estate',date: 'Sep 2024', type: 'HR Document',   color: CERT_COLORS[4], file: 'COE_Sept2024.pdf'        },
  { id: '6', title: 'Coffee Specialist — Latte Art',   issuer: 'SCA Philippines',    date: 'Jun 2024', type: 'Professional',  color: CERT_COLORS[5], file: 'LatteArt_SCA.pdf'        },
];

type CertType = typeof INITIAL_CERTS[0];
const TYPE_COLOR: Record<string, string> = {
  Professional: 'bg-emerald-50 text-emerald-700',
  Compliance:   'bg-blue-50 text-blue-700',
  Award:        'bg-purple-50 text-purple-700',
  Training:     'bg-amber-50 text-amber-700',
  'HR Document':'bg-pink-50 text-pink-700',
};

export function CertificatesPage() {
  const [certs, setCerts] = useState<CertType[]>(INITIAL_CERTS);
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState<CertType | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setTimeout(() => {
      const newCert: CertType = {
        id: String(certs.length + 1),
        title: file.name.replace(/\.[^/.]+$/, '').replace(/_/g, ' '),
        issuer: 'Uploaded by Employee',
        date: 'Apr 2026',
        type: 'Training',
        color: CERT_COLORS[certs.length % CERT_COLORS.length],
        file: file.name,
      };
      setCerts(p => [...p, newCert]);
      setUploading(false);
    }, 1200);
    e.target.value = '';
  };

  return (
    <div className="space-y-5 max-w-5xl mx-auto">
      <PageHeader title="My Certificates" />

      {/* Upload Banner */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 dark-card">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="text-gray-800 font-semibold" style={{ fontSize: '14px' }}>Certificate Gallery</h2>
            <p className="text-gray-400 mt-0.5" style={{ fontSize: '11px' }}>
              {certs.length} certificates on file · Click any card to preview
            </p>
          </div>
          <div className="flex items-center gap-2">
            <input ref={fileRef} type="file" accept=".pdf,.jpg,.png" className="hidden" onChange={handleUpload} />
            <button
              onClick={() => fileRef.current?.click()}
              disabled={uploading}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-white hover:opacity-90 disabled:opacity-60 transition-all"
              style={{ background: PRIMARY, fontSize: '13px', fontWeight: 500 }}
            >
              {uploading ? (
                <><span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Uploading…</>
              ) : (
                <><Upload className="w-4 h-4" /> Upload New Certificate</>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Certificate Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {certs.map(cert => (
          <div
            key={cert.id}
            className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-150 overflow-hidden cursor-pointer group dark-card"
            onClick={() => setPreview(cert)}
          >
            {/* Thumbnail */}
            <div
              className="h-32 flex flex-col items-center justify-center relative"
              style={{ background: `linear-gradient(135deg, ${cert.color}22, ${cert.color}44)` }}
            >
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-md"
                style={{ background: cert.color }}
              >
                <Award className="w-8 h-8 text-white" />
              </div>
              <div className="absolute top-3 right-3 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="p-1.5 bg-white rounded-lg shadow-sm text-gray-600 hover:text-blue-600 transition-colors" onClick={e => { e.stopPropagation(); }}>
                  <Download className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
            {/* Details */}
            <div className="p-4">
              <p className="text-gray-800 font-semibold leading-snug" style={{ fontSize: '13px' }}>{cert.title}</p>
              <p className="text-gray-400 mt-0.5" style={{ fontSize: '11px' }}>{cert.issuer}</p>
              <div className="flex items-center justify-between mt-3">
                <span className={`px-2 py-0.5 rounded-full text-[9px] font-semibold ${TYPE_COLOR[cert.type] ?? 'bg-gray-50 text-gray-500'}`}>{cert.type}</span>
                <span className="text-gray-400" style={{ fontSize: '10px' }}>{cert.date}</span>
              </div>
            </div>
          </div>
        ))}

        {/* Upload Placeholder */}
        <button
          onClick={() => fileRef.current?.click()}
          className="bg-white rounded-2xl border-2 border-dashed border-gray-200 hover:border-[#359A6F]/40 hover:bg-[#EBF5F0]/20 transition-all flex flex-col items-center justify-center gap-3 p-8 text-gray-400 hover:text-[#359A6F] min-h-[180px]"
        >
          <Plus className="w-8 h-8" />
          <span style={{ fontSize: '12px', fontWeight: 500 }}>Upload Certificate</span>
        </button>
      </div>

      {/* Preview Modal */}
      {preview && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: 'rgba(0,0,0,0.55)' }}
          onClick={() => setPreview(null)}
        >
          <div
            className="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden"
            onClick={e => e.stopPropagation()}
          >
            <div className="h-40 flex items-center justify-center" style={{ background: `linear-gradient(135deg, ${preview.color}22, ${preview.color}44)` }}>
              <div className="w-20 h-20 rounded-2xl flex items-center justify-center shadow-lg" style={{ background: preview.color }}>
                <Award className="w-10 h-10 text-white" />
              </div>
            </div>
            <div className="p-6">
              <h2 className="text-gray-900 font-bold" style={{ fontSize: '16px' }}>{preview.title}</h2>
              <p className="text-gray-500 mt-1" style={{ fontSize: '13px' }}>{preview.issuer}</p>
              <div className="flex items-center gap-2 mt-3">
                <span className={`px-2.5 py-1 rounded-full text-[10px] font-semibold ${TYPE_COLOR[preview.type] ?? 'bg-gray-50 text-gray-500'}`}>{preview.type}</span>
                <span className="text-gray-400" style={{ fontSize: '11px' }}>Issued: {preview.date}</span>
              </div>
              <p className="text-gray-400 mt-2 font-mono" style={{ fontSize: '10px' }}>{preview.file}</p>
              <div className="flex gap-2 mt-5">
                <button
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-white hover:opacity-90"
                  style={{ background: PRIMARY, fontSize: '12px', fontWeight: 500 }}
                >
                  <Download className="w-4 h-4" /> Download
                </button>
                <button onClick={() => setPreview(null)} className="px-4 py-2.5 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors" style={{ fontSize: '12px' }}>
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════════
// PDS MODULE — Personal Data Sheet
// ═══════════════════════════════════════════════════════════════════════════════
const PDS_SECTIONS = [
  { key: 'personal',   label: 'Personal Information',   icon: User,          color: PRIMARY    },
  { key: 'family',     label: 'Family Background',       icon: User,          color: '#3B82F6'  },
  { key: 'education',  label: 'Educational Background',  icon: GraduationCap, color: '#8B5CF6'  },
  { key: 'experience', label: 'Work Experience',         icon: Briefcase,     color: '#F59E0B'  },
  { key: 'skills',     label: 'Civil Service Eligibility & Skills', icon: Star, color: '#EC4899'},
];

interface EduRow  { level: string; school: string; degree: string; from: string; to: string; units: string; graduated: string }
interface WorkRow { position: string; employer: string; from: string; to: string; sg: string; govt: boolean }

export function PDSPage() {
  const [openSections, setOpenSections] = useState<Set<string>>(new Set(['personal']));
  const [saved, setSaved]               = useState(false);

  const [personal, setPersonal] = useState({
    surname: 'Dela Cruz', firstName: 'Juan', midName: 'Santos', extName: '',
    dob: '1998-06-15', pob: 'Batangas City', sex: 'Male', civil: 'Single',
    height: '5\'7"', weight: '65 kg', bloodType: 'O+',
    citizenship: 'Filipino', tel: '(02) 8123-4567', mobile: '09171234567',
    email: JUAN.email, tin: '123-456-789-000', sss: '12-3456789-0', gsis: '', pagibig: '1234-5678-9012', philhealth: '123456789',
    zipCode: '4200', province: 'Batangas', city: 'Batangas City', barangay: 'Poblacion',
  });

  const [education, setEducation] = useState<EduRow[]>([
    { level: 'Elementary', school: 'Batangas City Central School',    degree: '',                         from: '2004', to: '2010', units: '', graduated: '2010' },
    { level: 'Secondary',  school: 'Batangas National High School',   degree: '',                         from: '2010', to: '2014', units: '', graduated: '2014' },
    { level: 'Vocational', school: 'TESDA Batangas',                  degree: 'Bread & Pastry Production', from: '2014', to: '2015', units: '850', graduated: '2015' },
    { level: "Bachelor's", school: 'Lyceum of the Philippines – Bat.',degree: 'Hotel & Restaurant Mgmt',   from: '2015', to: '2019', units: '172', graduated: '2019' },
  ]);

  const [workExp, setWorkExp] = useState<WorkRow[]>([
    { position: 'Barista',           employer: 'Starbucks Philippines',    from: '2019-06', to: '2021-03', sg: 'N/A', govt: false },
    { position: 'Senior Barista',    employer: 'Café Buenaventura',        from: '2021-04', to: 'Present', sg: 'SG-7', govt: false },
  ]);

  const toggle = (key: string) => setOpenSections(prev => {
    const next = new Set(prev);
    next.has(key) ? next.delete(key) : next.add(key);
    return next;
  });

  return (
    <div className="space-y-4 max-w-4xl mx-auto">
      <PageHeader title="Personal Data Sheet (PDS)" subtitle="Civil Service Commission Form 212 · Revised 2017" />

      {saved && (
        <div className="flex items-center gap-3 p-4 rounded-2xl border" style={{ background: '#EBF5F0', borderColor: '#A7F3D0' }}>
          <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: PRIMARY }} />
          <p style={{ fontSize: '12px', color: '#065F46', fontWeight: 500 }}>PDS saved successfully. Submitted to HR for review.</p>
        </div>
      )}

      {PDS_SECTIONS.map(sec => (
        <div key={sec.key} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden dark-card">
          <button
            className="w-full flex items-center justify-between px-5 py-4 hover:bg-gray-50/50 transition-colors"
            onClick={() => toggle(sec.key)}
          >
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0" style={{ background: `${sec.color}18` }}>
                <sec.icon className="w-4 h-4" style={{ color: sec.color }} />
              </div>
              <span className="text-gray-800 font-semibold" style={{ fontSize: '14px' }}>{sec.label}</span>
            </div>
            <ChevronRight className={`w-4 h-4 text-gray-400 transition-transform ${openSections.has(sec.key) ? 'rotate-90' : ''}`} />
          </button>

          {openSections.has(sec.key) && (
            <div className="px-5 pb-5 border-t border-gray-50">

              {/* Personal Information */}
              {sec.key === 'personal' && (
                <div className="pt-4 space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {[
                      { label:'Surname',    field:'surname'    },
                      { label:'First Name', field:'firstName'  },
                      { label:'Middle Name',field:'midName'    },
                    ].map(f => (
                      <div key={f.field}>
                        <label className="block text-gray-500 mb-1.5" style={{ fontSize: '10px', fontWeight: 600, textTransform: 'uppercase' }}>{f.label}</label>
                        <input className={inputCls} value={(personal as any)[f.field]} onChange={e => setPersonal(p => ({ ...p, [f.field]: e.target.value }))} />
                      </div>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {[
                      { label:'Date of Birth', field:'dob',      type:'date' },
                      { label:'Place of Birth',field:'pob',      type:'text' },
                      { label:'Sex',           field:'sex',      type:'text' },
                      { label:'Civil Status',  field:'civil',    type:'text' },
                    ].map(f => (
                      <div key={f.field}>
                        <label className="block text-gray-500 mb-1.5" style={{ fontSize: '10px', fontWeight: 600, textTransform: 'uppercase' }}>{f.label}</label>
                        <input type={f.type} className={inputCls} value={(personal as any)[f.field]} onChange={e => setPersonal(p => ({ ...p, [f.field]: e.target.value }))} />
                      </div>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {[
                      { label:'Height',      field:'height'     },
                      { label:'Weight',      field:'weight'     },
                      { label:'Blood Type',  field:'bloodType'  },
                      { label:'Citizenship', field:'citizenship'},
                    ].map(f => (
                      <div key={f.field}>
                        <label className="block text-gray-500 mb-1.5" style={{ fontSize: '10px', fontWeight: 600, textTransform: 'uppercase' }}>{f.label}</label>
                        <input className={inputCls} value={(personal as any)[f.field]} onChange={e => setPersonal(p => ({ ...p, [f.field]: e.target.value }))} />
                      </div>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {[
                      { label:'TIN',        field:'tin'       },
                      { label:'SSS No.',    field:'sss'       },
                      { label:'Pag-IBIG',   field:'pagibig'   },
                      { label:'PhilHealth', field:'philhealth'},
                      { label:'Mobile',     field:'mobile'    },
                      { label:'Email',      field:'email'     },
                    ].map(f => (
                      <div key={f.field}>
                        <label className="block text-gray-500 mb-1.5" style={{ fontSize: '10px', fontWeight: 600, textTransform: 'uppercase' }}>{f.label}</label>
                        <input className={inputCls} value={(personal as any)[f.field]} onChange={e => setPersonal(p => ({ ...p, [f.field]: e.target.value }))} />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Family Background */}
              {sec.key === 'family' && (
                <div className="pt-4 space-y-3">
                  {[
                    { label:"Father's Surname", placeholder: 'dela Cruz' },
                    { label:"Father's First Name", placeholder: 'Roberto' },
                    { label:"Mother's Maiden Name", placeholder: 'Santos' },
                    { label:"Spouse's Name (if married)", placeholder: 'N/A' },
                  ].map(f => (
                    <FieldRow key={f.label} label={f.label}>
                      <input className={inputCls} defaultValue="" placeholder={f.placeholder} />
                    </FieldRow>
                  ))}
                </div>
              )}

              {/* Educational Background */}
              {sec.key === 'education' && (
                <div className="pt-4 overflow-x-auto">
                  <table className="w-full min-w-[600px]" style={{ fontSize: '11px' }}>
                    <thead>
                      <tr className="border-b border-gray-100">
                        {['Level', 'School / University', 'Degree / Course', 'From', 'To', 'Units Earned', 'Year Graduated'].map(h => (
                          <th key={h} className="px-2 py-2 text-left text-gray-400 uppercase" style={{ fontSize: '9px', fontWeight: 600 }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {education.map((row, i) => (
                        <tr key={i}>
                          {(['level','school','degree','from','to','units','graduated'] as (keyof EduRow)[]).map(field => (
                            <td key={field} className="px-2 py-2">
                              <input
                                className="w-full px-2 py-1 border border-gray-200 rounded-lg bg-gray-50 text-gray-700 focus:outline-none focus:border-[#359A6F]"
                                style={{ fontSize: '11px' }}
                                value={row[field]}
                                onChange={e => setEducation(prev => prev.map((r, idx) => idx === i ? { ...r, [field]: e.target.value } : r))}
                              />
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <button
                    onClick={() => setEducation(p => [...p, { level: '', school: '', degree: '', from: '', to: '', units: '', graduated: '' }])}
                    className="mt-3 flex items-center gap-2 px-3 py-2 rounded-xl border border-dashed border-gray-300 text-gray-500 hover:bg-gray-50 transition-colors"
                    style={{ fontSize: '12px' }}
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Row
                  </button>
                </div>
              )}

              {/* Work Experience */}
              {sec.key === 'experience' && (
                <div className="pt-4 overflow-x-auto">
                  <table className="w-full min-w-[600px]" style={{ fontSize: '11px' }}>
                    <thead>
                      <tr className="border-b border-gray-100">
                        {['Position', 'Employer / Company', 'From (mm/yyyy)', 'To', 'Salary Grade', 'Gov\'t Service'].map(h => (
                          <th key={h} className="px-2 py-2 text-left text-gray-400 uppercase" style={{ fontSize: '9px', fontWeight: 600 }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {workExp.map((row, i) => (
                        <tr key={i}>
                          {(['position','employer','from','to','sg'] as (keyof Omit<WorkRow,'govt'>)[]).map(field => (
                            <td key={field} className="px-2 py-2">
                              <input
                                className="w-full px-2 py-1 border border-gray-200 rounded-lg bg-gray-50 text-gray-700 focus:outline-none focus:border-[#359A6F]"
                                style={{ fontSize: '11px' }}
                                value={row[field]}
                                onChange={e => setWorkExp(prev => prev.map((r, idx) => idx === i ? { ...r, [field]: e.target.value } : r))}
                              />
                            </td>
                          ))}
                          <td className="px-2 py-2 text-center">
                            <input
                              type="checkbox"
                              checked={row.govt}
                              onChange={e => setWorkExp(prev => prev.map((r, idx) => idx === i ? { ...r, govt: e.target.checked } : r))}
                            />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <button
                    onClick={() => setWorkExp(p => [...p, { position: '', employer: '', from: '', to: '', sg: '', govt: false }])}
                    className="mt-3 flex items-center gap-2 px-3 py-2 rounded-xl border border-dashed border-gray-300 text-gray-500 hover:bg-gray-50"
                    style={{ fontSize: '12px' }}
                  >
                    <Plus className="w-3.5 h-3.5" /> Add Row
                  </button>
                </div>
              )}

              {/* Skills */}
              {sec.key === 'skills' && (
                <div className="pt-4 space-y-3">
                  {['Barista Level III (TESDA)', 'Food Safety & Hygiene', 'Customer Service Excellence', 'Latte Art — SCA Certified'].map((s, i) => (
                    <div key={i} className="flex items-center justify-between p-3 rounded-xl border border-gray-100">
                      <span className="text-gray-700" style={{ fontSize: '13px' }}>{s}</span>
                      <button className="p-1 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg"><Trash2 className="w-3.5 h-3.5" /></button>
                    </div>
                  ))}
                  <button className="flex items-center gap-2 px-3 py-2 rounded-xl border border-dashed border-gray-300 text-gray-500 hover:bg-gray-50" style={{ fontSize: '12px' }}>
                    <Plus className="w-3.5 h-3.5" /> Add Eligibility / Skill
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      ))}

      {/* Submit */}
      <div className="flex items-center justify-between flex-wrap gap-3 pt-2">
        <p className="text-gray-400" style={{ fontSize: '11px' }}>
          All information is treated as confidential per RA 10173 (Data Privacy Act).
        </p>
        <div className="flex gap-2">
          <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50" style={{ fontSize: '13px' }}>
            <Download className="w-4 h-4" /> Export PDF
          </button>
          <button
            onClick={() => setSaved(true)}
            className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-white hover:opacity-90"
            style={{ background: PRIMARY, fontSize: '13px', fontWeight: 500 }}
          >
            <Send className="w-4 h-4" /> Save & Submit PDS
          </button>
        </div>
      </div>
    </div>
  );
}
