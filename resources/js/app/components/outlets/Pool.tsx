import { useState } from 'react';
import {
  Waves, Users, ShieldAlert, CalendarDays, Thermometer,
  ChevronLeft, ChevronRight, AlertTriangle, CheckCircle2,
} from 'lucide-react';
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, LineChart, Line, PieChart, Pie, Cell,
} from 'recharts';
import {
  poolEmployees, poolBookingsByHour, poolCapacityTrend,
  poolDutyRotation, poolSessionTypes,
} from '../../data/outletData';

const BLUE = '#3B82F6';
const PAGE_SIZE = 8;

const statusStyle: Record<string, string> = {
  Present:   'bg-emerald-50 text-emerald-700 border border-emerald-100',
  Late:      'bg-amber-50  text-amber-700  border border-amber-100',
  Absent:    'bg-red-50    text-red-700    border border-red-100',
  'On Leave':'bg-blue-50   text-blue-700   border border-blue-100',
};
const dutyStyle: Record<string, string> = {
  'On Duty':  'bg-emerald-50 text-emerald-700 border border-emerald-100',
  'Incoming': 'bg-amber-50   text-amber-700   border border-amber-100',
  'Off':      'bg-gray-50    text-gray-500    border border-gray-100',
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

// Capacity ring component
function CapacityRing({ pct }: { pct: number }) {
  const r = 40; const circ = 2 * Math.PI * r;
  const offset = circ - (pct / 100) * circ;
  return (
    <div className="flex flex-col items-center">
      <svg width="100" height="100" viewBox="0 0 100 100">
        <circle cx="50" cy="50" r={r} fill="none" stroke="#E0F2FE" strokeWidth="10" />
        <circle cx="50" cy="50" r={r} fill="none" stroke={BLUE} strokeWidth="10"
          strokeDasharray={circ} strokeDashoffset={offset}
          strokeLinecap="round" transform="rotate(-90 50 50)" />
        <text x="50" y="46" textAnchor="middle" style={{ fontSize:'16px', fontWeight:700, fill:BLUE }}>{pct}%</text>
        <text x="50" y="60" textAnchor="middle" style={{ fontSize:'9px', fill:'#94A3B8' }}>Capacity</text>
      </svg>
    </div>
  );
}

const KPIS = [
  { label:'Pool Capacity',     value:'78%',       sub:'93 / 120 guests',    icon:Waves,       iconBg:'#EFF6FF', iconColor:BLUE        },
  { label:'Bookings Today',    value:'64',         sub:'45 completed',        icon:CalendarDays,iconBg:'#EFF6FF', iconColor:BLUE        },
  { label:'Lifeguards On Duty',value:'4',          sub:'2 in afternoon shift',icon:ShieldAlert, iconBg:'#FEF9C3', iconColor:'#EAB308'  },
  { label:'Water Temp.',       value:'28°C',       sub:'Optimal range',       icon:Thermometer, iconBg:'#EFF6FF', iconColor:BLUE        },
];

export function Pool() {
  const [page, setPage] = useState(1);
  const totalPages = Math.ceil(poolEmployees.length / PAGE_SIZE);
  const paged = poolEmployees.slice((page-1)*PAGE_SIZE, page*PAGE_SIZE);

  const present = poolEmployees.filter(e => e.status === 'Present').length;
  const absent  = poolEmployees.filter(e => e.status === 'Absent').length;
  const late    = poolEmployees.filter(e => e.status === 'Late').length;

  return (
    <div className="space-y-4">
      {/* ── Outlet Hero ── */}
      <div className="flex items-center gap-3 px-1">
        <div className="w-10 h-10 rounded-2xl flex items-center justify-center shrink-0" style={{ background:'#EFF6FF' }}>
          <Waves className="w-5 h-5" style={{ color:BLUE }} />
        </div>
        <div>
          <h1 className="text-gray-900" style={{ fontSize:'18px', fontWeight:700 }}>The Pool</h1>
          <p className="text-gray-400" style={{ fontSize:'12px' }}>Buenaventura Estate · Aquatics & Recreation · {new Date().toLocaleDateString('en-PH',{weekday:'long',month:'long',day:'numeric',year:'numeric'})}</p>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <span className="px-2.5 py-1 rounded-full text-blue-700 bg-blue-50 border border-blue-100" style={{ fontSize:'11px', fontWeight:600 }}>● Open</span>
          <div className="hidden sm:flex items-center gap-3 text-gray-500 bg-white border border-gray-100 rounded-xl px-3 py-2" style={{ fontSize:'12px' }}>
            <span className="text-emerald-600 font-semibold">{present} On Duty</span>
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
        {/* Bookings by Hour */}
        <div className="xl:col-span-2 bg-white rounded-xl border border-gray-100 shadow-sm p-4 sm:p-5">
          <h3 className="text-gray-800 mb-1" style={{ fontSize:'14px', fontWeight:600 }}>Poolside Bookings by Hour</h3>
          <p className="text-gray-400 mb-4" style={{ fontSize:'11px' }}>Number of active guests per hour slot — today</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={poolBookingsByHour} margin={{ top:0, right:5, bottom:0, left:-25 }} barSize={12}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis dataKey="hour" tick={{ fontSize:10, fill:'#94A3B8' }} />
              <YAxis tick={{ fontSize:10, fill:'#94A3B8' }} domain={[0,60]} />
              <Tooltip content={<ChartTip />} />
              <Bar dataKey="bookings" name="Guests" fill={BLUE} radius={[4,4,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Session types pie + capacity ring */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 sm:p-5">
          <h3 className="text-gray-800 mb-1" style={{ fontSize:'14px', fontWeight:600 }}>Session Types</h3>
          <p className="text-gray-400 mb-2" style={{ fontSize:'11px' }}>Booking breakdown by activity</p>
          <div className="flex items-center justify-center mb-3">
            <CapacityRing pct={78} />
          </div>
          <div className="space-y-1.5">
            {poolSessionTypes.map(d => (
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

      {/* ── Capacity Trend + Duty Rotation ── */}
      <div className="grid grid-cols-1 xl:grid-cols-5 gap-4">
        {/* Capacity Trend */}
        <div className="xl:col-span-2 bg-white rounded-xl border border-gray-100 shadow-sm p-4 sm:p-5">
          <h3 className="text-gray-800 mb-1" style={{ fontSize:'14px', fontWeight:600 }}>Weekly Capacity Trend</h3>
          <p className="text-gray-400 mb-4" style={{ fontSize:'11px' }}>Pool occupancy % by day this week</p>
          <ResponsiveContainer width="100%" height={190}>
            <LineChart data={poolCapacityTrend} margin={{ top:5, right:5, bottom:0, left:-25 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
              <XAxis dataKey="day" tick={{ fontSize:10, fill:'#94A3B8' }} />
              <YAxis tick={{ fontSize:10, fill:'#94A3B8' }} domain={[0,100]} />
              <Tooltip content={<ChartTip />} />
              <Line type="monotone" dataKey="pct" stroke={BLUE} strokeWidth={2.5} dot={{ r:4, fill:BLUE }} name="Occupancy %" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Lifeguard Duty Rotation */}
        <div className="xl:col-span-3 bg-white rounded-xl border border-gray-100 shadow-sm p-4 sm:p-5">
          <div className="flex items-center justify-between mb-3">
            <div>
              <h3 className="text-gray-800" style={{ fontSize:'14px', fontWeight:600 }}>Lifeguard Duty Rotation</h3>
              <p className="text-gray-400 mt-0.5" style={{ fontSize:'11px' }}>Current assignment & zone coverage</p>
            </div>
            <span className="flex items-center gap-1 text-blue-700 bg-blue-50 border border-blue-100 rounded-full px-2.5 py-1" style={{ fontSize:'10px', fontWeight:600 }}>
              <ShieldAlert className="w-3 h-3" /> Safety Active
            </span>
          </div>
          <div className="space-y-2">
            {poolDutyRotation.map((d,i) => (
              <div key={i} className="flex items-center gap-3 p-2.5 rounded-xl" style={{ background:'#F8FAFB' }}>
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-white shrink-0" style={{ background:BLUE, fontSize:'10px', fontWeight:600 }}>
                  {d.name.split(' ').map(n=>n[0]).join('').slice(0,2)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-gray-800 font-medium" style={{ fontSize:'12px' }}>{d.name}</p>
                  <p className="text-gray-400" style={{ fontSize:'10px' }}>{d.position} · {d.zone}</p>
                </div>
                <span className="text-gray-500 hidden sm:block" style={{ fontSize:'11px' }}>{d.shift}</span>
                <span className={`px-2 py-0.5 rounded-full shrink-0 ${dutyStyle[d.status]}`} style={{ fontSize:'10px', fontWeight:600 }}>{d.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Staff Table ── */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
        <div className="px-4 sm:px-5 py-4 border-b border-gray-50 flex items-center justify-between">
          <div>
            <h3 className="text-gray-800" style={{ fontSize:'14px', fontWeight:600 }}>Pool Staff</h3>
            <p className="text-gray-400 mt-0.5" style={{ fontSize:'11px' }}>The Pool · {poolEmployees.length} staff members</p>
          </div>
          <button className="flex items-center gap-1.5 text-white rounded-lg px-3 py-2" style={{ background:BLUE, fontSize:'12px', fontWeight:500 }}>
            <Users className="w-3.5 h-3.5" /> Duty Schedule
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
                <tr key={e.id} className="hover:bg-blue-50/20 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-full flex items-center justify-center text-white shrink-0" style={{ background:BLUE, fontSize:'10px', fontWeight:600 }}>{e.initials}</div>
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
