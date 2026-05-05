import { useState } from 'react';
import {
  Utensils, Users, TrendingUp, ClipboardList, Coffee,
  CheckCircle2, Clock, AlertCircle, ChevronLeft, ChevronRight,
} from 'lucide-react';
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, LineChart, Line, PieChart, Pie, Cell, Legend,
} from 'recharts';
import {
  mariaClaraEmployees, mariaClaraTableTurnover, mariaClaraRevenue,
  mariaClaraReservations, mariaClaraKitchenQueue, OutletEmployee,
} from '../../data/outletData';

const PRIMARY = '#359A6F';
const PAGE_SIZE = 8;

const statusStyle: Record<string, string> = {
  Present:  'bg-emerald-50 text-emerald-700 border border-emerald-100',
  Late:     'bg-amber-50  text-amber-700  border border-amber-100',
  Absent:   'bg-red-50    text-red-700    border border-red-100',
  'On Leave': 'bg-blue-50 text-blue-700   border border-blue-100',
};
const queueStyle: Record<string, string> = {
  Ready:   'bg-emerald-50 text-emerald-700',
  Cooking: 'bg-amber-50   text-amber-700',
  Queued:  'bg-gray-50    text-gray-600',
};

const ChartTip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-gray-100 rounded-xl shadow-lg p-3 text-xs">
      {label && <p className="font-semibold text-gray-700 mb-1">{label}</p>}
      {payload.map((p: any, i: number) => (
        <div key={i} className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full" style={{ background: p.color || p.fill }} />
          <span className="text-gray-500">{p.name || p.dataKey}:</span>
          <span className="font-semibold text-gray-800">{p.value}</span>
        </div>
      ))}
    </div>
  );
};

const KPIS = [
  { label:'Tables Active',     value:'8 / 12',   sub:'67% occupancy',        icon:Utensils,     iconBg:'#EBF5F0', iconColor:PRIMARY    },
  { label:"Today's Covers",   value:'97',        sub:'37 still expected',     icon:Users,        iconBg:'#EBF5F0', iconColor:PRIMARY    },
  { label:'Kitchen Queue',     value:'5 orders',  sub:'Avg wait: 11 min',     icon:ClipboardList,iconBg:'#FFF8EB', iconColor:'#F59E0B' },
  { label:"Today's Revenue",  value:'₱45,800',   sub:'+14% vs last Sat',      icon:TrendingUp,   iconBg:'#EBF5F0', iconColor:PRIMARY    },
];

export function MariaClara() {
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(mariaClaraEmployees.length / PAGE_SIZE);
  const paged = mariaClaraEmployees.slice((page-1)*PAGE_SIZE, page*PAGE_SIZE);

  const present = mariaClaraEmployees.filter(e => e.status === 'Present').length;
  const absent  = mariaClaraEmployees.filter(e => e.status === 'Absent').length;
  const late    = mariaClaraEmployees.filter(e => e.status === 'Late').length;

  return (
    <div className="space-y-4">
      {/* ── Outlet Hero ── */}
      <div className="flex items-center gap-3 px-1">
        <div className="w-10 h-10 rounded-2xl flex items-center justify-center shadow-sm shrink-0" style={{ background:'#EBF5F0' }}>
          <Utensils className="w-5 h-5" style={{ color:PRIMARY }} />
        </div>
        <div>
          <h1 className="text-gray-900" style={{ fontSize:'18px', fontWeight:700 }}>Maria Clara Restaurant</h1>
          <p className="text-gray-400" style={{ fontSize:'12px' }}>Buenaventura Estate · Fine Dining · {new Date().toLocaleDateString('en-PH',{weekday:'long',month:'long',day:'numeric',year:'numeric'})}</p>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <span className="px-2.5 py-1 rounded-full text-emerald-700 bg-emerald-50 border border-emerald-100" style={{ fontSize:'11px', fontWeight:600 }}>● Live</span>
          <div className="hidden sm:flex items-center gap-3 text-gray-500 bg-white border border-gray-100 rounded-xl px-3 py-2" style={{ fontSize:'12px' }}>
            <span className="text-emerald-600 font-semibold">{present} Present</span>
            <span>·</span><span className="text-amber-600">{late} Late</span>
            <span>·</span><span className="text-red-500">{absent} Absent</span>
          </div>
        </div>
      </div>

      {/* ── KPI Cards ── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {KPIS.map(k => (
          <div key={k.label} className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
            <div className="flex items-start justify-between mb-3">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background:k.iconBg }}>
                <k.icon className="w-4 h-4" style={{ color:k.iconColor }} />
              </div>
            </div>
            <p className="text-gray-900 font-bold" style={{ fontSize:'20px' }}>{k.value}</p>
            <p className="text-gray-500 mt-0.5" style={{ fontSize:'11px' }}>{k.label}</p>
            <p className="text-gray-400 mt-1" style={{ fontSize:'10px' }}>{k.sub}</p>
          </div>
        ))}
      </div>

      {/* ── Charts Row ── */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* Table Turnover */}
        <div className="xl:col-span-2 bg-white rounded-xl border border-gray-100 shadow-sm p-4 sm:p-5">
          <h3 className="text-gray-800 mb-1" style={{ fontSize:'14px', fontWeight:600 }}>Table Turnover Rate</h3>
          <p className="text-gray-400 mb-4" style={{ fontSize:'11px' }}>Average covers per table per hour — today</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={mariaClaraTableTurnover} margin={{ top:0, right:5, bottom:0, left:-25 }} barSize={12}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis dataKey="hour" tick={{ fontSize:10, fill:'#94A3B8' }} />
              <YAxis tick={{ fontSize:10, fill:'#94A3B8' }} domain={[0,4]} />
              <Tooltip content={<ChartTip />} />
              <Bar dataKey="turnover" name="Turnover" fill={PRIMARY} radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Reservation Status */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 sm:p-5">
          <h3 className="text-gray-800 mb-1" style={{ fontSize:'14px', fontWeight:600 }}>Reservation Status</h3>
          <p className="text-gray-400 mb-2" style={{ fontSize:'11px' }}>Today's booking breakdown</p>
          <ResponsiveContainer width="100%" height={150}>
            <PieChart>
              <Pie data={mariaClaraReservations} cx="50%" cy="50%" innerRadius={45} outerRadius={68} paddingAngle={2} dataKey="value">
                {mariaClaraReservations.map((d,i) => <Cell key={i} fill={d.color} />)}
              </Pie>
              <Tooltip content={<ChartTip />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-1.5 mt-1">
            {mariaClaraReservations.map(d => (
              <div key={d.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full shrink-0" style={{ background:d.color }} />
                  <span className="text-gray-600" style={{ fontSize:'11px' }}>{d.name}</span>
                </div>
                <span className="text-gray-800 font-semibold" style={{ fontSize:'11px' }}>{d.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Revenue Trend + Kitchen Queue ── */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-4">
        {/* Weekly Revenue */}
        <div className="xl:col-span-3 bg-white rounded-xl border border-gray-100 shadow-sm p-4 sm:p-5">
          <h3 className="text-gray-800 mb-1" style={{ fontSize:'14px', fontWeight:600 }}>Weekly Revenue Trend</h3>
          <p className="text-gray-400 mb-4" style={{ fontSize:'11px' }}>Restaurant revenue — current week (PHP)</p>
          <ResponsiveContainer width="100%" height={190}>
            <LineChart data={mariaClaraRevenue} margin={{ top:5, right:5, bottom:0, left:0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis dataKey="day" tick={{ fontSize:10, fill:'#94A3B8' }} />
              <YAxis tick={{ fontSize:10, fill:'#94A3B8' }} tickFormatter={v => `₱${(v/1000).toFixed(0)}k`} />
              <Tooltip content={<ChartTip />} formatter={(v:any) => [`₱${v.toLocaleString()}`, 'Revenue']} />
              <Line type="monotone" dataKey="revenue" stroke={PRIMARY} strokeWidth={2.5} dot={{ r:4, fill:PRIMARY }} name="Revenue (PHP)" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Kitchen Queue */}
        <div className="xl:col-span-2 bg-white rounded-xl border border-gray-100 shadow-sm p-4 sm:p-5">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-gray-800" style={{ fontSize:'14px', fontWeight:600 }}>Kitchen Order Queue</h3>
            <span className="text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full" style={{ fontSize:'10px', fontWeight:600 }}>Live</span>
          </div>
          <div className="space-y-2.5">
            {mariaClaraKitchenQueue.map((q, i) => (
              <div key={i} className="flex items-start gap-3 p-2.5 rounded-xl" style={{ background:'#F8FAFB' }}>
                <div className="w-8 h-8 rounded-lg bg-white border border-gray-100 flex items-center justify-center shrink-0">
                  <span className="text-gray-700 font-bold" style={{ fontSize:'10px' }}>{q.table}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-gray-800 truncate" style={{ fontSize:'11px', fontWeight:500 }}>{q.order}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <Clock className="w-3 h-3 text-gray-400" />
                    <span className="text-gray-400" style={{ fontSize:'10px' }}>{q.elapsed}</span>
                  </div>
                </div>
                <span className={`px-2 py-0.5 rounded-full shrink-0 ${queueStyle[q.status]}`} style={{ fontSize:'10px', fontWeight:600 }}>{q.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Staff Table ── */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
        <div className="px-4 sm:px-5 py-4 border-b border-gray-50 flex items-center justify-between">
          <div>
            <h3 className="text-gray-800" style={{ fontSize:'14px', fontWeight:600 }}>Restaurant Staff</h3>
            <p className="text-gray-400 mt-0.5" style={{ fontSize:'11px' }}>Maria Clara Restaurant — {mariaClaraEmployees.length} staff members</p>
          </div>
          <button className="flex items-center gap-1.5 text-white rounded-lg px-3 py-2" style={{ background:PRIMARY, fontSize:'12px', fontWeight:500 }}>
            <Users className="w-3.5 h-3.5" /> Assign Shift
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px]" style={{ fontSize:'12px' }}>
            <thead>
              <tr className="border-b border-gray-50">
                {['Staff Member','Position','Department','Shift','Status','Type'].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-gray-400 uppercase tracking-wide" style={{ fontSize:'10px', fontWeight:500 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {paged.map(e => (
                <tr key={e.id} className="hover:bg-[#EBF5F0]/20 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-full flex items-center justify-center text-white shrink-0" style={{ background:PRIMARY, fontSize:'10px', fontWeight:600 }}>{e.initials}</div>
                      <div><p className="text-gray-800 font-medium">{e.name}</p><p className="text-gray-400" style={{ fontSize:'10px' }}>{e.id}</p></div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-600">{e.position}</td>
                  <td className="px-4 py-3 text-gray-500">{e.department}</td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-0.5 rounded-lg text-gray-600 bg-gray-100" style={{ fontSize:'10px', fontWeight:500 }}>{e.shift}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full ${statusStyle[e.status]}`} style={{ fontSize:'10px', fontWeight:600 }}>{e.status}</span>
                  </td>
                  <td className="px-4 py-3 text-gray-500">{e.employmentType}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-5 py-3 border-t border-gray-50 flex items-center justify-between">
          <p className="text-gray-400" style={{ fontSize:'11px' }}>Page {page} of {totalPages}</p>
          <div className="flex gap-1">
            <button onClick={()=>setPage(p=>Math.max(1,p-1))} disabled={page===1} className="p-1.5 rounded-lg border border-gray-100 disabled:opacity-40 hover:bg-gray-50">
              <ChevronLeft className="w-3.5 h-3.5 text-gray-500" />
            </button>
            <button onClick={()=>setPage(p=>Math.min(totalPages,p+1))} disabled={page===totalPages} className="p-1.5 rounded-lg border border-gray-100 disabled:opacity-40 hover:bg-gray-50">
              <ChevronRight className="w-3.5 h-3.5 text-gray-500" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
