import { useState } from 'react';
import {
  Flame, Users, CalendarDays, TrendingUp, Layers,
  ChevronLeft, ChevronRight, CheckCircle2, Clock, AlertCircle,
} from 'lucide-react';
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, LineChart, Line, Cell,
} from 'recharts';
import {
  payagEmployees, payagOrdersByHour, payagStationOutput,
  payagEventSchedule, payagRevenue,
} from '../../data/outletData';

const ORANGE = '#F97316';
const PAGE_SIZE = 8;

const statusStyle: Record<string, string> = {
  Present:   'bg-emerald-50 text-emerald-700 border border-emerald-100',
  Late:      'bg-amber-50   text-amber-700   border border-amber-100',
  Absent:    'bg-red-50     text-red-700     border border-red-100',
  'On Leave':'bg-blue-50    text-blue-700    border border-blue-100',
};
const eventStyle: Record<string, string> = {
  Active:    'bg-emerald-50 text-emerald-700 border border-emerald-100',
  Incoming:  'bg-amber-50   text-amber-700   border border-amber-100',
  Confirmed: 'bg-blue-50    text-blue-700    border border-blue-100',
};

const ChartTip = ({ active, payload, label }: any) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border border-gray-100 rounded-xl shadow-lg p-3 text-xs">
      {label && <p className="font-semibold text-gray-700 mb-1">{label}</p>}
      {payload.map((p: any, i: number) => (
        <div key={i} className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full" style={{ background:p.color || p.fill }} />
          <span className="text-gray-500">{p.name || p.dataKey}:</span>
          <span className="font-semibold text-gray-800">{p.value}</span>
        </div>
      ))}
    </div>
  );
};

const KPIS = [
  { label:'Active Stations',  value:'5 / 5',  sub:'All stations running',   icon:Flame,       iconBg:'#FFF7ED', iconColor:ORANGE      },
  { label:'Events Today',     value:'3',       sub:'180 pax total expected', icon:CalendarDays,iconBg:'#FFF7ED', iconColor:ORANGE      },
  { label:'Food Orders',      value:'283',     sub:'Avg wait: 14 min',       icon:Layers,      iconBg:'#FFF7ED', iconColor:ORANGE      },
  { label:"Today's Revenue", value:'₱38,200', sub:'+8% vs last Sat',        icon:TrendingUp,  iconBg:'#FFF7ED', iconColor:ORANGE      },
];

export function Payag() {
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(payagEmployees.length / PAGE_SIZE);
  const paged = payagEmployees.slice((page-1)*PAGE_SIZE, page*PAGE_SIZE);

  const present = payagEmployees.filter(e => e.status === 'Present').length;
  const absent  = payagEmployees.filter(e => e.status === 'Absent').length;
  const late    = payagEmployees.filter(e => e.status === 'Late').length;

  return (
    <div className="space-y-4">
      {/* ── Outlet Hero ── */}
      <div className="flex items-center gap-3 px-1">
        <div className="w-10 h-10 rounded-2xl flex items-center justify-center shrink-0" style={{ background:'#FFF7ED' }}>
          <Flame className="w-5 h-5" style={{ color:ORANGE }} />
        </div>
        <div>
          <h1 className="text-gray-900" style={{ fontSize:'18px', fontWeight:700 }}>Payag Grill</h1>
          <p className="text-gray-400" style={{ fontSize:'12px' }}>Buenaventura Estate · Outdoor Grill & Events · {new Date().toLocaleDateString('en-PH',{weekday:'long',month:'long',day:'numeric',year:'numeric'})}</p>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <span className="px-2.5 py-1 rounded-full text-orange-700 bg-orange-50 border border-orange-100" style={{ fontSize:'11px', fontWeight:600 }}>🔥 Firing</span>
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
        {/* Order Volume by Hour */}
        <div className="xl:col-span-2 bg-white rounded-xl border border-gray-100 shadow-sm p-4 sm:p-5">
          <h3 className="text-gray-800 mb-1" style={{ fontSize:'14px', fontWeight:600 }}>Order Volume by Hour</h3>
          <p className="text-gray-400 mb-4" style={{ fontSize:'11px' }}>Total grill orders per hour — today</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={payagOrdersByHour} margin={{ top:0, right:5, bottom:0, left:-25 }} barSize={12}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis dataKey="hour" tick={{ fontSize:10, fill:'#94A3B8' }} />
              <YAxis tick={{ fontSize:10, fill:'#94A3B8' }} />
              <Tooltip content={<ChartTip />} />
              <Bar dataKey="orders" name="Orders" fill={ORANGE} radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Grill Station Output */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 sm:p-5">
          <h3 className="text-gray-800 mb-1" style={{ fontSize:'14px', fontWeight:600 }}>Station Output</h3>
          <p className="text-gray-400 mb-3" style={{ fontSize:'11px' }}>Orders completed per grill station</p>
          <div className="space-y-2.5">
            {payagStationOutput.map(s => (
              <div key={s.station}>
                <div className="flex justify-between mb-1">
                  <span className="text-gray-700" style={{ fontSize:'12px', fontWeight:500 }}>{s.station}</span>
                  <span className="text-gray-800 font-bold" style={{ fontSize:'12px' }}>{s.orders}</span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full rounded-full transition-all" style={{ width:`${(s.orders/70)*100}%`, background:ORANGE }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Revenue Trend + Event Schedule ── */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-4">
        {/* Revenue Trend */}
        <div className="xl:col-span-2 bg-white rounded-xl border border-gray-100 shadow-sm p-4 sm:p-5">
          <h3 className="text-gray-800 mb-1" style={{ fontSize:'14px', fontWeight:600 }}>Weekly Revenue</h3>
          <p className="text-gray-400 mb-4" style={{ fontSize:'11px' }}>Payag Grill revenue — current week (PHP)</p>
          <ResponsiveContainer width="100%" height={190}>
            <LineChart data={payagRevenue} margin={{ top:5, right:5, bottom:0, left:0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis dataKey="day" tick={{ fontSize:10, fill:'#94A3B8' }} />
              <YAxis tick={{ fontSize:10, fill:'#94A3B8' }} tickFormatter={v=>`₱${(v/1000).toFixed(0)}k`} />
              <Tooltip content={<ChartTip />} formatter={(v:any) => [`₱${v.toLocaleString()}`, 'Revenue']} />
              <Line type="monotone" dataKey="revenue" stroke={ORANGE} strokeWidth={2.5} dot={{ r:4, fill:ORANGE }} name="Revenue" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Event Schedule */}
        <div className="xl:col-span-3 bg-white rounded-xl border border-gray-100 shadow-sm p-4 sm:p-5">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="text-gray-800" style={{ fontSize:'14px', fontWeight:600 }}>Today's Event Schedule</h3>
              <p className="text-gray-400 mt-0.5" style={{ fontSize:'11px' }}>Private events & corporate bookings</p>
            </div>
            <button className="flex items-center gap-1.5 text-white rounded-lg px-3 py-1.5" style={{ background:ORANGE, fontSize:'11px', fontWeight:500 }}>
              <CalendarDays className="w-3.5 h-3.5" /> Add Event
            </button>
          </div>
          <div className="space-y-3">
            {payagEventSchedule.map((ev,i) => (
              <div key={i} className="p-3.5 rounded-xl border border-gray-100" style={{ background:'#FFFAF5' }}>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <p className="text-gray-800 font-semibold truncate" style={{ fontSize:'13px' }}>{ev.event}</p>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="flex items-center gap-1 text-gray-500" style={{ fontSize:'11px' }}>
                        <Clock className="w-3 h-3" /> {ev.time}
                      </span>
                      <span className="flex items-center gap-1 text-gray-500" style={{ fontSize:'11px' }}>
                        <Users className="w-3 h-3" /> {ev.pax} pax
                      </span>
                    </div>
                  </div>
                  <span className={`px-2.5 py-1 rounded-full shrink-0 ${eventStyle[ev.status]}`} style={{ fontSize:'10px', fontWeight:600 }}>{ev.status}</span>
                </div>
                <div className="mt-2 h-1 rounded-full bg-gray-100 overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: ev.status==='Active'?'60%':ev.status==='Incoming'?'0%':'100%', background:ORANGE }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Staff Table ── */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
        <div className="px-4 sm:px-5 py-4 border-b border-gray-50 flex items-center justify-between">
          <div>
            <h3 className="text-gray-800" style={{ fontSize:'14px', fontWeight:600 }}>Payag Staff</h3>
            <p className="text-gray-400 mt-0.5" style={{ fontSize:'11px' }}>Payag Grill · {payagEmployees.length} staff members</p>
          </div>
          <button className="flex items-center gap-1.5 text-white rounded-lg px-3 py-2" style={{ background:ORANGE, fontSize:'12px', fontWeight:500 }}>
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
                <tr key={e.id} className="hover:bg-orange-50/30 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-full flex items-center justify-center text-white shrink-0" style={{ background:ORANGE, fontSize:'10px', fontWeight:600 }}>{e.initials}</div>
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
