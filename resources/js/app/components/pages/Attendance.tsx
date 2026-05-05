import { useState } from 'react';
import { Download, Upload, ChevronLeft, ChevronRight, Clock, UserCheck, UserX, AlertTriangle, TrendingUp, BarChart2, TableIcon, Search, RefreshCw, CheckCircle } from 'lucide-react';
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, LineChart, Line,
} from 'recharts';
import { generateAttendance, AttendanceRecord, OutletName, attendanceTrends } from '../../data/mockData';

const DATES = ['2026-04-07','2026-04-08','2026-04-09','2026-04-10','2026-04-11'];
const DATE_LABELS: Record<string, string> = {
  '2026-04-07': 'Mon, Apr 7',
  '2026-04-08': 'Tue, Apr 8',
  '2026-04-09': 'Wed, Apr 9',
  '2026-04-10': 'Thu, Apr 10',
  '2026-04-11': 'Fri, Apr 11',
};

const OUTLET_SHORT: Record<OutletName, string> = {
  'Maria Clara Restaurant & Resort': 'Maria Clara R&R',
  'Café Buenaventura': 'Café Buenaventura',
  'Payag Grill': 'Payag Grill',
};

const statusStyle: Record<string, string> = {
  Present: 'bg-emerald-50 text-emerald-700 border border-emerald-100',
  Late: 'bg-amber-50 text-amber-700 border border-amber-100',
  Absent: 'bg-red-50 text-red-700 border border-red-100',
  'On Leave': 'bg-blue-50 text-blue-700 border border-blue-100',
};

const ChartTip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-gray-100 rounded-xl shadow-lg p-3 text-xs">
      <p className="font-semibold text-gray-700 mb-1.5">{label}</p>
      {payload.map((p: any, i: number) => (
        <div key={p.name || p.dataKey || `tip-${i}`} className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
          <span className="text-gray-500">{p.name}:</span>
          <span className="font-semibold text-gray-800">{p.value}</span>
        </div>
      ))}
    </div>
  );
};

// Weekly tardiness data
const tardinessData = DATES.map((d, i) => {
  const recs = generateAttendance(d);
  return {
    day: ['Mon','Tue','Wed','Thu','Fri'][i],
    late: recs.filter(r => r.status === 'Late').length,
    absent: recs.filter(r => r.status === 'Absent').length,
    present: recs.filter(r => r.status === 'Present').length,
    ot: recs.reduce((s, r) => s + r.overtimeHours, 0),
  };
});

const PAGE_SIZE = 15;

export function Attendance() {
  const [selectedDate, setSelectedDate] = useState('2026-04-11');
  const [syncing, setSyncing]           = useState(false);
  const [lastSynced, setLastSynced]     = useState('April 14, 2026 · 08:02 AM');
  const [searchQ, setSearchQ]           = useState('');
  const [outletFilter, setOutletFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [page, setPage]                 = useState(1);
  const [view, setView]                 = useState<'table' | 'chart'>('table');

  const handleSync = () => {
    setSyncing(true);
    setTimeout(() => {
      setSyncing(false);
      const now = new Date();
      setLastSynced(`April ${now.getDate()}, 2026 · ${now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}`);
    }, 1800);
  };

  const records = generateAttendance(selectedDate);

  const filtered = records.filter(r => {
    const q = searchQ.toLowerCase();
    const mSearch = !q || r.employeeName.toLowerCase().includes(q) || r.employeeId.toLowerCase().includes(q);
    const mOutlet = !outletFilter || r.outlet === outletFilter;
    const mStatus = !statusFilter || r.status === statusFilter;
    return mSearch && mOutlet && mStatus;
  });

  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);

  const present = records.filter(r => r.status === 'Present').length;
  const late = records.filter(r => r.status === 'Late').length;
  const absent = records.filter(r => r.status === 'Absent').length;
  const onLeave = records.filter(r => r.status === 'On Leave').length;
  const totalOT = records.reduce((s, r) => s + r.overtimeHours, 0);
  const totalTard = records.reduce((s, r) => s + r.tardiness, 0);

  const STATS = [
    { label: 'Present', value: present, icon: UserCheck, color: '#359A6F', bg: '#EBF5F0' },
    { label: 'Late', value: late, icon: AlertTriangle, color: '#F59E0B', bg: '#FFF8EB' },
    { label: 'Absent', value: absent, icon: UserX, color: '#EF4444', bg: '#FEF2F2' },
    { label: 'On Leave', value: onLeave, icon: Clock, color: '#3B82F6', bg: '#EFF6FF' },
    { label: 'Total OT', value: `${totalOT}h`, icon: TrendingUp, color: '#8B5CF6', bg: '#F5F3FF' },
    { label: 'Tardiness', value: `${totalTard}m`, icon: Clock, color: '#EC4899', bg: '#FDF2F8' },
  ];

  return (
    <div className="space-y-4">
      {/* Header controls */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-3 sm:p-4">
        {/* Row 1: date, search, filters */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-3">
          {/* Date selector */}
          <div className="flex items-center gap-1 shrink-0">
            <button onClick={() => { const i = DATES.indexOf(selectedDate); if (i > 0) setSelectedDate(DATES[i-1]); }} className="p-1.5 rounded-lg border border-gray-100 hover:bg-gray-50">
              <ChevronLeft className="w-3.5 h-3.5 text-gray-500" />
            </button>
            <select value={selectedDate} onChange={e => { setSelectedDate(e.target.value); setPage(1); }} className="text-xs border border-gray-100 rounded-lg px-2 py-2 bg-white focus:outline-none focus:border-[#359A6F]">
              {DATES.map(d => <option key={d} value={d}>{DATE_LABELS[d]}</option>)}
            </select>
            <button onClick={() => { const i = DATES.indexOf(selectedDate); if (i < DATES.length-1) setSelectedDate(DATES[i+1]); }} className="p-1.5 rounded-lg border border-gray-100 hover:bg-gray-50">
              <ChevronRight className="w-3.5 h-3.5 text-gray-500" />
            </button>
          </div>

          <div className="relative flex-1 min-w-32">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input value={searchQ} onChange={e => { setSearchQ(e.target.value); setPage(1); }} placeholder="Search employee..." className="w-full pl-8 pr-3 py-2 text-xs border border-gray-100 rounded-lg bg-gray-50 focus:outline-none focus:border-[#359A6F]" />
          </div>

          <select value={outletFilter} onChange={e => { setOutletFilter(e.target.value); setPage(1); }} className="text-xs bg-gray-50 border border-gray-100 rounded-lg px-2 py-2 focus:outline-none focus:border-[#359A6F]">
            <option value="">All Outlets</option>
            <option value="Maria Clara Restaurant & Resort">Maria Clara R&R</option>
            <option value="Café Buenaventura">Café Buenaventura</option>
            <option value="Payag Grill">Payag Grill</option>
          </select>

          <select value={statusFilter} onChange={e => { setStatusFilter(e.target.value); setPage(1); }} className="text-xs bg-gray-50 border border-gray-100 rounded-lg px-2 py-2 focus:outline-none focus:border-[#359A6F]">
            <option value="">All Status</option>
            <option value="Present">Present</option>
            <option value="Late">Late</option>
            <option value="Absent">Absent</option>
            <option value="On Leave">On Leave</option>
          </select>
        </div>

        {/* Row 2: action buttons */}
        <div className="flex flex-wrap items-center gap-2 mt-2 sm:mt-3 pt-2 sm:pt-3 border-t border-gray-50">
          {/* View toggle */}
          <div className="flex border border-gray-100 rounded-lg overflow-hidden">
            <button onClick={() => setView('table')} className={`px-3 py-1.5 text-xs flex items-center gap-1 transition-colors ${view === 'table' ? 'text-white' : 'text-gray-500 hover:bg-gray-50'}`} style={view === 'table' ? { background: '#359A6F' } : {}}>
              <TableIcon className="w-3 h-3" /> Table
            </button>
            <button onClick={() => setView('charts')} className={`px-3 py-1.5 text-xs flex items-center gap-1 transition-colors ${view === 'charts' ? 'text-white' : 'text-gray-500 hover:bg-gray-50'}`} style={view === 'charts' ? { background: '#359A6F' } : {}}>
              <BarChart2 className="w-3 h-3" /> Charts
            </button>
          </div>
          <button className="flex items-center gap-1 text-xs text-white px-3 py-2 rounded-lg font-medium shrink-0" style={{ background: '#359A6F' }}>
            <Upload className="w-3.5 h-3.5" /> <span className="hidden sm:inline">Import Biometric</span><span className="sm:hidden">Import</span>
          </button>
          <button className="flex items-center gap-1 text-xs text-gray-600 border border-gray-100 px-3 py-2 rounded-lg hover:bg-gray-50 shrink-0">
            <Download className="w-3.5 h-3.5" /> Export
          </button>
          <button className="flex items-center gap-1 text-xs text-gray-600 border border-gray-100 px-3 py-2 rounded-lg hover:bg-gray-50 shrink-0" onClick={handleSync}>
            {syncing ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <RefreshCw className="w-3.5 h-3.5" />} Sync
          </button>
          <p className="text-[11px] text-gray-400">{lastSynced}</p>
        </div>
      </div>

      {/* KPI Stats */}
      <div className="grid grid-cols-3 md:grid-cols-6 gap-2 sm:gap-3">
        {STATS.map(s => (
          <div key={s.label} className="bg-white rounded-xl border border-gray-100 shadow-sm p-3 text-center">
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg mx-auto mb-1.5 sm:mb-2 flex items-center justify-center" style={{ background: s.bg }}>
              <s.icon className="w-3.5 h-3.5 sm:w-4 sm:h-4" style={{ color: s.color }} />
            </div>
            <p className="text-base sm:text-lg font-bold text-gray-800">{s.value}</p>
            <p className="text-[9px] sm:text-[10px] text-gray-400 mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {view === 'table' ? (
        /* ── Table View ── */
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-4 sm:px-5 py-3.5 border-b border-gray-50 flex items-center justify-between">
            <p className="text-xs font-medium text-gray-700">Attendance Log · {DATE_LABELS[selectedDate]}</p>
            <p className="text-[11px] text-gray-400">{filtered.length} records</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs min-w-[640px]">
              <thead>
                <tr className="border-b border-gray-50">
                  {['Employee','Outlet','Time In','Time Out','Reg Hrs','OT Hrs','Tardiness','Status'].map(h => (
                    <th key={h} className="px-3 sm:px-4 py-3 text-left font-medium text-gray-400 uppercase tracking-wide text-[10px] whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {paged.map(r => (
                  <tr key={r.id} className="hover:bg-[#EBF5F0]/20 transition-colors">
                    <td className="px-3 sm:px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-semibold shrink-0" style={{ background: '#EBF5F0', color: '#359A6F' }}>
                          {r.employeeName.split(' ').map(n => n[0]).join('').slice(0,2)}
                        </div>
                        <div>
                          <p className="font-medium text-gray-800">{r.employeeName}</p>
                          <p className="text-gray-400">{r.employeeId}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 sm:px-4 py-3 text-gray-500 whitespace-nowrap">{OUTLET_SHORT[r.outlet]}</td>
                    <td className="px-3 sm:px-4 py-3">
                      {r.timeIn ? <span className="font-mono text-gray-700">{r.timeIn}</span> : <span className="text-gray-300">—</span>}
                      {r.tardiness > 0 && <span className="ml-1 text-[10px] text-amber-600 bg-amber-50 px-1 py-0.5 rounded">+{r.tardiness}m</span>}
                    </td>
                    <td className="px-3 sm:px-4 py-3">
                      {r.timeOut ? <span className="font-mono text-gray-700">{r.timeOut}</span> : <span className="text-gray-300">—</span>}
                      {r.overtimeHours > 0 && <span className="ml-1 text-[10px] text-purple-600 bg-purple-50 px-1 py-0.5 rounded">+{r.overtimeHours}h</span>}
                    </td>
                    <td className="px-3 sm:px-4 py-3 text-center">
                      <span className={r.regularHours > 0 ? 'text-gray-700 font-medium' : 'text-gray-300'}>{r.regularHours > 0 ? `${r.regularHours}h` : '—'}</span>
                    </td>
                    <td className="px-3 sm:px-4 py-3 text-center">
                      {r.overtimeHours > 0 ? <span className="text-purple-600 font-semibold">{r.overtimeHours}h</span> : <span className="text-gray-300">—</span>}
                    </td>
                    <td className="px-3 sm:px-4 py-3 text-center">
                      {r.tardiness > 0 ? <span className="text-amber-600 font-medium">{r.tardiness}m</span> : <span className="text-gray-300">—</span>}
                    </td>
                    <td className="px-3 sm:px-4 py-3">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${statusStyle[r.status]}`}>{r.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* Pagination */}
          <div className="px-4 sm:px-5 py-3 border-t border-gray-50 flex items-center justify-between">
            <p className="text-[11px] text-gray-400">Page {page} of {totalPages} · {filtered.length} records</p>
            <div className="flex gap-1">
              <button onClick={() => setPage(p => Math.max(1, p-1))} disabled={page===1} className="p-1.5 rounded-lg border border-gray-100 disabled:opacity-40 hover:bg-gray-50">
                <ChevronLeft className="w-3.5 h-3.5 text-gray-500" />
              </button>
              <button onClick={() => setPage(p => Math.min(totalPages, p+1))} disabled={page===totalPages} className="p-1.5 rounded-lg border border-gray-100 disabled:opacity-40 hover:bg-gray-50">
                <ChevronRight className="w-3.5 h-3.5 text-gray-500" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* ── Charts View ── */
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 sm:p-5">
            <h3 className="text-sm font-semibold text-gray-800 mb-1">Weekly Attendance Summary</h3>
            <p className="text-[11px] text-gray-400 mb-4">April 7–11, 2026</p>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={tardinessData} margin={{ top: 0, right: 5, bottom: 0, left: -20 }} barSize={10}>
                <CartesianGrid key="wk-grid" strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis key="wk-x" dataKey="day" tick={{ fontSize: 10, fill: '#94A3B8' }} />
                <YAxis key="wk-y" tick={{ fontSize: 10, fill: '#94A3B8' }} />
                <Tooltip key="wk-tip" content={<ChartTip />} />
                <Legend key="wk-leg" wrapperStyle={{ fontSize: 10 }} />
                <Bar key="wk-present" dataKey="present" fill="#359A6F" radius={[4,4,0,0]} name="Present" />
                <Bar key="wk-late" dataKey="late" fill="#F59E0B" radius={[4,4,0,0]} name="Late" />
                <Bar key="wk-absent" dataKey="absent" fill="#EF4444" radius={[4,4,0,0]} name="Absent" />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 sm:p-5">
            <h3 className="text-sm font-semibold text-gray-800 mb-1">Weekly OT Hours Trend</h3>
            <p className="text-[11px] text-gray-400 mb-4">Daily overtime accumulation</p>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={tardinessData} margin={{ top: 0, right: 5, bottom: 0, left: -20 }}>
                <CartesianGrid key="ot-grid" strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis key="ot-x" dataKey="day" tick={{ fontSize: 10, fill: '#94A3B8' }} />
                <YAxis key="ot-y" tick={{ fontSize: 10, fill: '#94A3B8' }} />
                <Tooltip key="ot-tip" content={<ChartTip />} />
                <Line key="ot-line" type="monotone" dataKey="ot" stroke="#359A6F" strokeWidth={2.5} dot={{ r: 4, fill: '#359A6F' }} name="OT Hours" />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 sm:p-5 xl:col-span-2">
            <h3 className="text-sm font-semibold text-gray-800 mb-1">Monthly Attendance Rate Trend</h3>
            <p className="text-[11px] text-gray-400 mb-4">6-month rolling average</p>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={attendanceTrends} margin={{ top: 0, right: 10, bottom: 0, left: -20 }}>
                <CartesianGrid key="mo-grid" strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis key="mo-x" dataKey="month" tick={{ fontSize: 10, fill: '#94A3B8' }} />
                <YAxis key="mo-y" tick={{ fontSize: 10, fill: '#94A3B8' }} domain={[0, 100]} />
                <Tooltip key="mo-tip" content={<ChartTip />} />
                <Legend key="mo-leg" wrapperStyle={{ fontSize: 10 }} />
                <Line key="mo-present" type="monotone" dataKey="present" stroke="#359A6F" strokeWidth={2.5} dot={{ r: 3 }} name="Present %" />
                <Line key="mo-late" type="monotone" dataKey="late" stroke="#F59E0B" strokeWidth={2} strokeDasharray="4 2" dot={{ r: 3 }} name="Late %" />
                <Line key="mo-absent" type="monotone" dataKey="absent" stroke="#EF4444" strokeWidth={2} strokeDasharray="4 2" dot={{ r: 3 }} name="Absent %" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </div>
  );
}