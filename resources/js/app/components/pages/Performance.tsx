import { useState } from 'react';
import { Star, Trophy, ChevronUp, ChevronDown, Users, BarChart2 } from 'lucide-react';
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Cell,
} from 'recharts';
import { generatePerformance, PerformanceScore, OutletName } from '../../data/mockData';

type Period = 'March 2026' | 'February 2026' | 'January 2026';

const OUTLET_SHORT: Record<OutletName, string> = {
  'Maria Clara Restaurant & Resort': 'Maria Clara R&R',
  'Café Buenaventura': 'Café Buenaventura',
  'Payag Grill': 'Payag Grill',
};

const OUTLET_COLORS: Record<OutletName, string> = {
  'Maria Clara Restaurant & Resort': '#359A6F',
  'Café Buenaventura': '#5BB8A0',
  'Payag Grill': '#A8D5C2',
};

const PERIOD_KEY: Record<Period, string> = {
  'March 2026': '2026-03',
  'February 2026': '2026-02',
  'January 2026': '2026-01',
};

const CRITERIA = [
  { key: 'attendance', label: 'Attendance', max: 25, color: '#359A6F' },
  { key: 'performance', label: 'Performance', max: 30, color: '#5BB8A0' },
  { key: 'teamwork', label: 'Teamwork', max: 20, color: '#3B82F6' },
  { key: 'customer', label: 'Customer Svc', max: 15, color: '#F59E0B' },
  { key: 'compliance', label: 'Compliance', max: 10, color: '#8B5CF6' },
];

function ScoreBar({ value, max, color }: { value: number; max: number; color: string }) {
  return (
    <div className="flex items-center gap-2">
      <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
        <div className="h-full rounded-full transition-all duration-500" style={{ width: `${(value / max) * 100}%`, background: color }} />
      </div>
      <span className="text-[11px] font-semibold text-gray-700 w-8 text-right">{value}/{max}</span>
    </div>
  );
}

function StarRating({ score }: { score: number }) {
  const stars = Math.round((score / 100) * 5);
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={`star-${i}`} className={`w-3 h-3 ${i < stars ? 'fill-amber-400 text-amber-400' : 'text-gray-200'}`} />
      ))}
    </div>
  );
}

const ChartTip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-gray-100 rounded-xl shadow-lg p-3 text-xs">
      {label && <p className="font-semibold text-gray-700 mb-1.5">{label}</p>}
      {payload.map((p: any, i: number) => (
        <div key={p.name || p.dataKey || `tip-${i}`} className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full" style={{ background: p.fill || p.color }} />
          <span className="text-gray-500">{p.name || p.dataKey}:</span>
          <span className="font-semibold text-gray-800">{p.value}</span>
        </div>
      ))}
    </div>
  );
};

const PAGE_SIZE = 12;
const PERIODS: Period[] = ['March 2026', 'February 2026', 'January 2026'];
const PERIOD_SHORT: Record<Period, string> = {
  'March 2026': 'Mar 2026',
  'February 2026': 'Feb 2026',
  'January 2026': 'Jan 2026',
};

export function Performance() {
  const [period, setPeriod] = useState<Period>('March 2026');
  const [outletFilter, setOutletFilter] = useState('');
  const [sortBy, setSortBy] = useState<keyof PerformanceScore>('total');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  const [page, setPage] = useState(1);
  const [viewMode, setViewMode] = useState<'table' | 'charts'>('table');

  const allScores = generatePerformance(PERIOD_KEY[period]);

  const filtered = allScores.filter(s => !outletFilter || s.outlet === outletFilter);
  const sorted = [...filtered].sort((a, b) => {
    const av = a[sortBy] as number;
    const bv = b[sortBy] as number;
    return sortDir === 'desc' ? bv - av : av - bv;
  });

  const paged = sorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const totalPages = Math.ceil(sorted.length / PAGE_SIZE);

  const eom = allScores[0];

  const toggleSort = (col: keyof PerformanceScore) => {
    if (sortBy === col) setSortDir(d => d === 'desc' ? 'asc' : 'desc');
    else { setSortBy(col); setSortDir('desc'); }
  };

  const SortIcon = ({ col }: { col: keyof PerformanceScore }) => (
    sortBy === col
      ? sortDir === 'desc' ? <ChevronDown className="w-3 h-3 text-gray-500" /> : <ChevronUp className="w-3 h-3 text-gray-500" />
      : <ChevronDown className="w-3 h-3 text-gray-200" />
  );

  const avgCriteria = CRITERIA.map(c => ({
    name: c.label,
    avg: Math.round(allScores.reduce((s, sc) => s + (sc[c.key as keyof PerformanceScore] as number), 0) / allScores.length),
    max: c.max,
    pct: Math.round((allScores.reduce((s, sc) => s + (sc[c.key as keyof PerformanceScore] as number), 0) / allScores.length / c.max) * 100),
  }));

  const outletAvg = ['Maria Clara Restaurant & Resort','Café Buenaventura','Payag Grill'].map(o => {
    const group = allScores.filter(s => s.outlet === o);
    return {
      name: OUTLET_SHORT[o as OutletName],
      avg: Math.round(group.reduce((s, sc) => s + sc.total, 0) / group.length),
    };
  });

  const radarData = CRITERIA.map(c => ({
    subject: c.label,
    score: eom ? (eom[c.key as keyof PerformanceScore] as number) : 0,
    max: c.max,
    pct: eom ? Math.round(((eom[c.key as keyof PerformanceScore] as number) / c.max) * 100) : 0,
  }));

  return (
    <div className="space-y-4">
      {/* Controls */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-3 sm:p-4">
        <div className="flex flex-wrap items-start sm:items-center gap-3">
          <div className="flex-1 min-w-0">
            <label className="text-[10px] font-medium text-gray-400 uppercase tracking-wider block mb-1.5">Evaluation Period</label>
            <div className="flex flex-wrap border border-gray-100 rounded-xl overflow-hidden w-fit">
              {PERIODS.map(p => (
                <button key={p} onClick={() => { setPeriod(p); setPage(1); }} className={`px-3 py-2 text-xs font-medium transition-colors ${period === p ? 'text-white' : 'text-gray-500 hover:bg-gray-50'}`} style={period === p ? { background: '#359A6F' } : {}}>
                  <span className="hidden sm:inline">{p}</span>
                  <span className="sm:hidden">{PERIOD_SHORT[p]}</span>
                </button>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <select value={outletFilter} onChange={e => { setOutletFilter(e.target.value); setPage(1); }} className="text-xs bg-gray-50 border border-gray-100 rounded-lg px-2 py-2 focus:outline-none focus:border-[#359A6F]">
              <option value="">All Outlets</option>
              <option value="Maria Clara Restaurant & Resort">Maria Clara R&R</option>
              <option value="Café Buenaventura">Café Buenaventura</option>
              <option value="Payag Grill">Payag Grill</option>
            </select>
            <div className="flex border border-gray-100 rounded-xl overflow-hidden">
              <button onClick={() => setViewMode('table')} className={`px-3 py-2 text-xs flex items-center gap-1 transition-colors ${viewMode === 'table' ? 'text-white' : 'text-gray-500 hover:bg-gray-50'}`} style={viewMode === 'table' ? { background: '#359A6F' } : {}}>
                <Users className="w-3 h-3" /> Ranking
              </button>
              <button onClick={() => setViewMode('charts')} className={`px-3 py-2 text-xs flex items-center gap-1 transition-colors ${viewMode === 'charts' ? 'text-white' : 'text-gray-500 hover:bg-gray-50'}`} style={viewMode === 'charts' ? { background: '#359A6F' } : {}}>
                <BarChart2 className="w-3 h-3" /> Analytics
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Employee of the Month Banner */}
      {eom && (
        <div className="rounded-xl overflow-hidden" style={{ background: 'linear-gradient(135deg, #0D1A12 0%, #1a3526 50%, #0D1A12 100%)' }}>
          <div className="p-4 sm:p-6 flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6">
            {/* Avatar + stars */}
            <div className="shrink-0 text-center">
              <div className="relative inline-block">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl flex items-center justify-center text-xl sm:text-2xl font-bold" style={{ background: '#359A6F', color: 'white' }}>
                  {eom.employeeName.split(' ').map(n => n[0]).join('').slice(0, 2)}
                </div>
                <div className="absolute -top-2 -right-2 w-7 h-7 sm:w-8 sm:h-8 bg-amber-400 rounded-full flex items-center justify-center shadow-lg">
                  <Trophy className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-white" />
                </div>
              </div>
              <div className="mt-2">
                <StarRating score={eom.total} />
              </div>
            </div>

            {/* Info */}
            <div className="flex-1 text-center sm:text-left min-w-0">
              <div className="flex items-center gap-2 justify-center sm:justify-start mb-1">
                <span className="text-[10px] font-medium uppercase tracking-widest px-2.5 py-1 rounded-full" style={{ background: '#359A6F22', color: '#5BB8A0' }}>
                  🏆 Employee of the Month – {period}
                </span>
              </div>
              <h2 className="text-white text-lg sm:text-xl font-bold mt-1">{eom.employeeName}</h2>
              <p className="text-gray-400 text-xs sm:text-sm">{eom.position} · {OUTLET_SHORT[eom.outlet]}</p>

              {/* Criteria scores — responsive grid */}
              <div className="mt-3 sm:mt-4 grid grid-cols-3 sm:grid-cols-5 gap-2">
                {CRITERIA.map(c => (
                  <div key={c.key} className="text-center">
                    <p className="text-white font-bold text-base sm:text-lg">{eom[c.key as keyof PerformanceScore]}</p>
                    <p className="text-[9px] text-gray-500 mt-0.5 leading-tight">{c.label}</p>
                    <p className="text-[9px]" style={{ color: '#5BB8A0' }}>/{c.max}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Score circle */}
            <div className="shrink-0 text-center">
              <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full flex items-center justify-center" style={{ background: 'rgba(53,154,111,0.15)', border: '3px solid #359A6F' }}>
                <div className="text-center">
                  <p className="text-2xl sm:text-3xl font-black" style={{ color: '#359A6F' }}>{eom.total}</p>
                  <p className="text-[9px] text-gray-400">/ 100</p>
                </div>
              </div>
              <p className="text-amber-400 text-xs font-semibold mt-1.5">Rank #1</p>
            </div>
          </div>
        </div>
      )}

      {viewMode === 'table' ? (
        /* ── Ranking Table ── */
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-4 sm:px-5 py-3.5 border-b border-gray-50 flex items-center justify-between">
            <p className="text-xs font-medium text-gray-700">Performance Rankings · {period}</p>
            <p className="text-[11px] text-gray-400">{sorted.length} employees</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs min-w-[700px]">
              <thead>
                <tr className="border-b border-gray-50">
                  <th className="px-4 py-3 text-left text-[10px] font-medium text-gray-400 uppercase tracking-wide w-10">#</th>
                  <th className="px-4 py-3 text-left text-[10px] font-medium text-gray-400 uppercase tracking-wide">Employee</th>
                  <th className="px-4 py-3 text-left text-[10px] font-medium text-gray-400 uppercase tracking-wide">Outlet</th>
                  {CRITERIA.map(c => (
                    <th key={c.key} className="px-4 py-3 text-[10px] font-medium text-gray-400 uppercase tracking-wide cursor-pointer whitespace-nowrap" onClick={() => toggleSort(c.key as keyof PerformanceScore)}>
                      <div className="flex items-center gap-1">
                        {c.label} <span className="text-gray-300">/{c.max}</span> <SortIcon col={c.key as keyof PerformanceScore} />
                      </div>
                    </th>
                  ))}
                  <th className="px-4 py-3 text-[10px] font-medium text-gray-400 uppercase tracking-wide cursor-pointer" onClick={() => toggleSort('total')}>
                    <div className="flex items-center gap-1">Total <SortIcon col="total" /></div>
                  </th>
                  <th className="px-4 py-3 text-[10px] font-medium text-gray-400 uppercase tracking-wide">Rating</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {paged.map((s, idx) => {
                  const globalRank = (page - 1) * PAGE_SIZE + idx + 1;
                  const isTop = globalRank <= 3;
                  return (
                    <tr key={s.employeeId} className={`transition-colors ${globalRank === 1 ? 'bg-[#EBF5F0]/50' : 'hover:bg-gray-50/50'}`}>
                      <td className="px-4 py-3">
                        {isTop ? (
                          <span className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold ${globalRank === 1 ? 'bg-amber-400 text-white' : globalRank === 2 ? 'bg-gray-300 text-white' : 'bg-amber-700/60 text-white'}`}>
                            {globalRank}
                          </span>
                        ) : (
                          <span className="text-gray-400 font-medium">{globalRank}</span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-2.5">
                          <div className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-semibold shrink-0" style={{ background: '#EBF5F0', color: '#359A6F' }}>
                            {s.employeeName.split(' ').map(n => n[0]).join('').slice(0,2)}
                          </div>
                          <div>
                            <p className="font-semibold text-gray-800">{s.employeeName}</p>
                            <p className="text-gray-400 text-[10px]">{s.position}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-[11px] px-2 py-0.5 rounded-full text-white font-medium" style={{ background: OUTLET_COLORS[s.outlet] }}>
                          {OUTLET_SHORT[s.outlet].split(' ')[0]}
                        </span>
                      </td>
                      {CRITERIA.map(c => {
                        const val = s[c.key as keyof PerformanceScore] as number;
                        const pct = (val / c.max) * 100;
                        return (
                          <td key={c.key} className="px-4 py-3">
                            <div className="flex items-center gap-1.5">
                              <div className="w-10 h-1 bg-gray-100 rounded-full overflow-hidden">
                                <div className="h-full rounded-full" style={{ width: `${pct}%`, background: c.color }} />
                              </div>
                              <span className={`font-semibold ${pct >= 80 ? 'text-emerald-600' : pct >= 60 ? 'text-amber-600' : 'text-red-500'}`}>{val}</span>
                            </div>
                          </td>
                        );
                      })}
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-1.5">
                          <div className="w-12 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                            <div className="h-full rounded-full" style={{ width: `${s.total}%`, background: '#359A6F' }} />
                          </div>
                          <span className={`font-bold ${s.total >= 85 ? 'text-emerald-600' : s.total >= 70 ? 'text-amber-600' : 'text-red-500'}`}>{s.total}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <StarRating score={s.total} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          {/* Pagination */}
          <div className="px-4 sm:px-5 py-3 border-t border-gray-50 flex items-center justify-between">
            <p className="text-[11px] text-gray-400">Page {page} of {totalPages} · {sorted.length} employees</p>
            <div className="flex gap-1">
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                const pg = page <= 3 ? i + 1 : page + i - 2;
                if (pg < 1 || pg > totalPages) return null;
                return (
                  <button key={pg} onClick={() => setPage(pg)} className={`w-7 h-7 text-xs rounded-lg transition-colors ${pg === page ? 'text-white font-semibold' : 'text-gray-500 hover:bg-gray-50 border border-gray-100'}`} style={pg === page ? { background: '#359A6F' } : {}}>
                    {pg}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        /* ── Analytics View ── */
        <div className="space-y-4">
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 sm:p-5">
              <h3 className="text-sm font-semibold text-gray-800 mb-1">Average Score by Criteria</h3>
              <p className="text-[11px] text-gray-400 mb-4">Company-wide averages for {period}</p>
              <div className="space-y-3">
                {avgCriteria.map(c => (
                  <div key={c.name}>
                    <div className="flex justify-between mb-1">
                      <span className="text-xs text-gray-600">{c.name}</span>
                      <span className="text-xs font-semibold text-gray-800">{c.avg}/{c.max} <span className="text-gray-400 font-normal">({c.pct}%)</span></span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div className="h-full rounded-full" style={{ width: `${c.pct}%`, background: CRITERIA.find(cr => cr.label === c.name)?.color || '#359A6F' }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 sm:p-5">
              <h3 className="text-sm font-semibold text-gray-800 mb-1">EOM Performance Radar</h3>
              <p className="text-[11px] text-gray-400 mb-2">{eom?.employeeName} – Score breakdown (%)</p>
              <ResponsiveContainer width="100%" height={220}>
                <RadarChart data={radarData} margin={{ top: 5, right: 20, bottom: 5, left: 20 }}>
                  <PolarGrid key="radar-grid" stroke="#F1F5F9" />
                  <PolarAngleAxis key="radar-angle" dataKey="subject" tick={{ fontSize: 10, fill: '#94A3B8' }} />
                  <PolarRadiusAxis key="radar-radius" domain={[0, 100]} tick={{ fontSize: 9, fill: '#CBD5E1' }} />
                  <Radar key="radar-score" name="Score" dataKey="pct" stroke="#359A6F" fill="#359A6F" fillOpacity={0.25} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 sm:p-5">
            <h3 className="text-sm font-semibold text-gray-800 mb-1">Average Score by Outlet</h3>
            <p className="text-[11px] text-gray-400 mb-4">Comparative performance across Buenaventura Estate outlets</p>
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={outletAvg} margin={{ top: 0, right: 10, bottom: 0, left: -20 }} barSize={40}>
                <CartesianGrid key="perf-grid" strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis key="perf-x" dataKey="name" tick={{ fontSize: 10, fill: '#94A3B8' }} />
                <YAxis key="perf-y" domain={[0, 100]} tick={{ fontSize: 10, fill: '#94A3B8' }} />
                <Tooltip key="perf-tip" content={<ChartTip />} />
                <Bar key="perf-bar" dataKey="avg" name="Avg Score" radius={[6, 6, 0, 0]}>
                  {outletAvg.map((_, i) => (
                    <Cell key={`outlet-avg-cell-${i}`} fill={['#359A6F','#5BB8A0','#A8D5C2'][i]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 sm:p-5">
            <h3 className="text-sm font-semibold text-gray-800 mb-4">Top 5 Performers – {period}</h3>
            <div className="space-y-2 sm:space-y-3">
              {allScores.slice(0, 5).map((s, i) => (
                <div key={s.employeeId} className="flex items-center gap-3 sm:gap-4 p-2.5 sm:p-3 rounded-xl" style={i === 0 ? { background: '#EBF5F0' } : { background: '#F8FAFB' }}>
                  <span className={`w-6 h-6 sm:w-7 sm:h-7 rounded-full flex items-center justify-center text-xs font-bold shrink-0 ${i === 0 ? 'bg-amber-400 text-white' : i === 1 ? 'bg-gray-300 text-white' : i === 2 ? 'bg-amber-700/60 text-white' : 'bg-gray-100 text-gray-500'}`}>
                    {i + 1}
                  </span>
                  <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-[11px] font-semibold shrink-0" style={{ background: '#EBF5F0', color: '#359A6F' }}>
                    {s.employeeName.split(' ').map(n => n[0]).join('').slice(0, 2)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs sm:text-sm font-semibold text-gray-800 truncate">{s.employeeName}</p>
                    <p className="text-[10px] sm:text-[11px] text-gray-500 truncate">{s.position} · {OUTLET_SHORT[s.outlet]}</p>
                  </div>
                  <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
                    <StarRating score={s.total} />
                    <span className="text-base sm:text-lg font-bold" style={{ color: '#359A6F' }}>{s.total}</span>
                    <span className="text-xs text-gray-400 hidden sm:inline">/ 100</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
