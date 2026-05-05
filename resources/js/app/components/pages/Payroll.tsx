import React from 'react';
import {
  RefreshCw, Clock, TrendingUp, TrendingDown, AlertTriangle,
  CheckCircle2, Download, CreditCard, ChevronDown, ChevronRight,
  Users, Calendar,
} from 'lucide-react';
import { employees, generateAttendance } from '../../data/mockData';

const PRIMARY = '#359A6F';

// ─── Compute aggregate biometric data from mock records ───────────────────────
const ALL_RECORDS = [
  ...generateAttendance('2026-04-07'),
  ...generateAttendance('2026-04-08'),
  ...generateAttendance('2026-04-09'),
  ...generateAttendance('2026-04-10'),
  ...generateAttendance('2026-04-11'),
];

const PERIOD = 'April 7 – 11, 2026';

function computeForEmployee(empId: string) {
  const recs = ALL_RECORDS.filter(r => r.employeeId === empId);
  const totalReg    = recs.reduce((s, r) => s + r.regularHours, 0);
  const totalOT     = recs.reduce((s, r) => s + r.overtimeHours, 0);
  const totalUT     = recs.reduce((s, r) => s + r.undertimeHours, 0);
  const totalTard   = recs.reduce((s, r) => s + r.tardiness, 0);
  const daysPresent = recs.filter(r => r.status === 'Present' || r.status === 'Late').length;
  return { totalReg, totalOT, totalUT, totalTard, daysPresent };
}

// Summary across all employees
const TOTAL_REG  = ALL_RECORDS.reduce((s, r) => s + r.regularHours,  0);
const TOTAL_OT   = ALL_RECORDS.reduce((s, r) => s + r.overtimeHours, 0);
const TOTAL_UT   = ALL_RECORDS.reduce((s, r) => s + r.undertimeHours,0);
const TOTAL_TARD = ALL_RECORDS.reduce((s, r) => s + r.tardiness,     0);

// ─── Mock payroll records ─────────────────────────────────────────────────────
const PAYROLL_RECORDS = employees.slice(0, 12).map(emp => {
  const c = computeForEmployee(emp.id);
  const grossPay  = +(emp.id.replace('EMP-', '') ? (c.totalReg * (emp as any).dailyRate / 8 || c.totalReg * 102.5) : 0).toFixed(2);
  const daily     = 820 + (parseInt(emp.id.replace('EMP-', '')) % 5) * 80;
  const gross     = +(c.totalReg * daily / 8).toFixed(2);
  const dedTard   = +(c.totalTard * (daily / 480)).toFixed(2);
  const dedUT     = +(c.totalUT * (daily / 8)).toFixed(2);
  const otPay     = +(c.totalOT * (daily / 8) * 1.25).toFixed(2);
  const sss       = +(gross * 0.045).toFixed(2);
  const phic      = +(gross * 0.04).toFixed(2);
  const hdmf      = 200;
  const net       = +(gross + otPay - dedTard - dedUT - sss - phic - hdmf).toFixed(2);
  return {
    ...emp,
    ...c,
    dailyRate: daily,
    grossPay: gross,
    otPay,
    dedTard,
    dedUT,
    sss,
    phic,
    hdmf,
    netPay: net,
  };
});

export function Payroll() {
  const [syncing, setSyncing]         = React.useState(false);
  const [lastSynced, setLastSynced]   = React.useState('April 14, 2026 · 08:02 AM');
  const [expanded, setExpanded]       = React.useState<string | null>(null);
  const [search, setSearch]           = React.useState('');
  const [outletFilter, setOutletFilter] = React.useState('');

  const handleSync = () => {
    setSyncing(true);
    setTimeout(() => {
      setSyncing(false);
      setLastSynced('April 14, 2026 · ' + new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }));
    }, 1800);
  };

  const filtered = PAYROLL_RECORDS.filter(r => {
    const q = search.toLowerCase();
    return (
      (!q || r.name.toLowerCase().includes(q) || r.id.toLowerCase().includes(q)) &&
      (!outletFilter || r.outlet === outletFilter)
    );
  });

  return (
    <div className="space-y-5">

      {/* ── Biometric Sync Bar ── */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 flex flex-wrap items-center gap-4">
        <div className="flex-1 min-w-0">
          <h2 className="text-gray-800" style={{ fontSize: '14px', fontWeight: 600 }}>
            Biometric Data Sync
          </h2>
          <p className="text-gray-400 mt-0.5 flex items-center gap-1.5" style={{ fontSize: '11px' }}>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
            Last synced: <span className="font-medium text-gray-600">{lastSynced}</span>
          </p>
        </div>
        <button
          onClick={handleSync}
          disabled={syncing}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-white font-semibold disabled:opacity-70 hover:opacity-90 transition-all"
          style={{ background: PRIMARY, fontSize: '13px' }}
        >
          <RefreshCw className={`w-4 h-4 ${syncing ? 'animate-spin' : ''}`} />
          {syncing ? 'Syncing…' : 'Biometric Data Sync'}
        </button>
        <button className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors" style={{ fontSize: '13px' }}>
          <Download className="w-4 h-4" /> Export Payroll
        </button>
      </div>

      {/* ── Automated Timekeeping Computation ── */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
        <div className="flex items-center justify-between mb-5 flex-wrap gap-2">
          <div>
            <h2 className="text-gray-800" style={{ fontSize: '15px', fontWeight: 700 }}>
              Automated Timekeeping Computation
            </h2>
            <p className="text-gray-400 mt-0.5" style={{ fontSize: '11px' }}>
              Parsed from biometric sync · Payroll Period: {PERIOD} · {ALL_RECORDS.length} records
            </p>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-100">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            <span className="text-emerald-700" style={{ fontSize: '11px', fontWeight: 600 }}>Computation Complete</span>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {/* Total Working Hours */}
          <div className="bg-gray-50 rounded-2xl p-4 border border-gray-100">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{ background: '#EBF5F0' }}>
              <Clock className="w-5 h-5" style={{ color: PRIMARY }} />
            </div>
            <p className="font-black text-gray-900" style={{ fontSize: '28px', lineHeight: 1 }}>
              {TOTAL_REG.toFixed(0)}h
            </p>
            <p className="text-gray-500 mt-1" style={{ fontSize: '11px' }}>Total Regular Hours</p>
            <p className="mt-2" style={{ fontSize: '10px', color: PRIMARY }}>
              ↑ Across {employees.length} employees
            </p>
          </div>

          {/* Overtime */}
          <div className="bg-purple-50 rounded-2xl p-4 border border-purple-100">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3 bg-purple-100">
              <TrendingUp className="w-5 h-5 text-purple-600" />
            </div>
            <p className="font-black text-purple-700" style={{ fontSize: '28px', lineHeight: 1 }}>
              +{TOTAL_OT.toFixed(1)}h
            </p>
            <p className="text-purple-600 mt-1" style={{ fontSize: '11px' }}>Overtime (OT)</p>
            <p className="text-purple-400 mt-2" style={{ fontSize: '10px' }}>
              25% premium applied
            </p>
          </div>

          {/* Undertime */}
          <div className="rounded-2xl p-4 border" style={{ background: '#FEF2F2', borderColor: '#FECACA' }}>
            <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3 bg-red-100">
              <TrendingDown className="w-5 h-5 text-red-500" />
            </div>
            <p className="font-black text-red-600" style={{ fontSize: '28px', lineHeight: 1 }}>
              -{TOTAL_UT.toFixed(1)}h
            </p>
            <p className="text-red-500 mt-1" style={{ fontSize: '11px' }}>Undertime (UT)</p>
            <p className="text-red-400 mt-2" style={{ fontSize: '10px' }}>
              ⚠ Deducted from gross pay
            </p>
          </div>

          {/* Tardiness */}
          <div className="rounded-2xl p-4 border" style={{ background: '#FFF7ED', borderColor: '#FED7AA' }}>
            <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3 bg-orange-100">
              <AlertTriangle className="w-5 h-5 text-orange-500" />
            </div>
            <p className="font-black text-orange-600" style={{ fontSize: '28px', lineHeight: 1 }}>
              {TOTAL_TARD}m
            </p>
            <p className="text-orange-500 mt-1" style={{ fontSize: '11px' }}>Tardiness (Total)</p>
            <p className="text-orange-400 mt-2" style={{ fontSize: '10px' }}>
              ⚠ Pro-rated deduction
            </p>
          </div>
        </div>
      </div>

      {/* ── Employee Payroll Records ── */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-50 flex flex-wrap items-center gap-3">
          <div className="flex-1 min-w-0">
            <h2 className="text-gray-800" style={{ fontSize: '14px', fontWeight: 600 }}>
              Employee Payroll Records
            </h2>
            <p className="text-gray-400 mt-0.5" style={{ fontSize: '11px' }}>
              {PERIOD} · {filtered.length} employees
            </p>
          </div>
          <input
            type="text"
            placeholder="Search employee…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="px-3 py-2 border border-gray-200 rounded-xl bg-gray-50 text-gray-700 focus:outline-none focus:border-[#359A6F]"
            style={{ fontSize: '12px', width: '180px' }}
          />
          <select
            value={outletFilter}
            onChange={e => setOutletFilter(e.target.value)}
            className="px-3 py-2 border border-gray-200 rounded-xl bg-gray-50 text-gray-700 focus:outline-none focus:border-[#359A6F]"
            style={{ fontSize: '12px' }}
          >
            <option value="">All Outlets</option>
            <option value="Maria Clara Restaurant & Resort">Maria Clara R&R</option>
            <option value="Café Buenaventura">Café Buenaventura</option>
            <option value="Payag Grill">Payag Grill</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px]" style={{ fontSize: '12px' }}>
            <thead>
              <tr className="border-b border-gray-50 bg-gray-50/50">
                {['Employee', 'Reg Hrs', 'OT', 'UT', 'Tardiness', 'Gross Pay', 'Deductions', 'Net Pay', ''].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-gray-400 uppercase tracking-wide whitespace-nowrap" style={{ fontSize: '9px', fontWeight: 700 }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map(r => (
                <React.Fragment key={r.id}>
                  <tr
                    className="hover:bg-gray-50/60 transition-colors cursor-pointer"
                    onClick={() => setExpanded(expanded === r.id ? null : r.id)}
                  >
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-2.5">
                        <div
                          className="w-8 h-8 rounded-full flex items-center justify-center text-white shrink-0"
                          style={{ background: PRIMARY, fontSize: '10px', fontWeight: 700 }}
                        >
                          {r.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                        </div>
                        <div>
                          <p className="text-gray-800 font-medium" style={{ fontSize: '12px' }}>{r.name}</p>
                          <p className="text-gray-400 font-mono" style={{ fontSize: '10px' }}>{r.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3.5 text-gray-700 font-medium">{r.totalReg}h</td>
                    <td className="px-4 py-3.5">
                      {r.totalOT > 0
                        ? <span className="text-purple-600 font-semibold">+{r.totalOT}h</span>
                        : <span className="text-gray-300">—</span>
                      }
                    </td>
                    <td className="px-4 py-3.5">
                      {r.totalUT > 0
                        ? <span className="text-red-500 font-semibold">-{r.totalUT}h</span>
                        : <span className="text-gray-300">—</span>
                      }
                    </td>
                    <td className="px-4 py-3.5">
                      {r.totalTard > 0
                        ? <span className="text-orange-500 font-semibold">{r.totalTard}m</span>
                        : <span className="text-gray-300">—</span>
                      }
                    </td>
                    <td className="px-4 py-3.5 text-gray-800 font-semibold">
                      ₱{r.grossPay.toLocaleString('en-PH', { minimumFractionDigits: 2 })}
                    </td>
                    <td className="px-4 py-3.5 text-red-500 font-medium">
                      -₱{(r.dedTard + r.dedUT + r.sss + r.phic + r.hdmf).toLocaleString('en-PH', { minimumFractionDigits: 2 })}
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="font-bold" style={{ color: PRIMARY, fontSize: '13px' }}>
                        ₱{r.netPay.toLocaleString('en-PH', { minimumFractionDigits: 2 })}
                      </span>
                    </td>
                    <td className="px-4 py-3.5">
                      <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${expanded === r.id ? 'rotate-180' : ''}`} />
                    </td>
                  </tr>

                  {expanded === r.id && (
                    <tr>
                      <td colSpan={9} className="px-6 py-4">
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                          {[
                            { label: 'Daily Rate',   value: `₱${r.dailyRate}`, color: 'text-gray-700' },
                            { label: 'OT Pay (+25%)',value: `+₱${r.otPay.toFixed(2)}`, color: 'text-purple-600' },
                            { label: 'UT Deduction', value: `-₱${r.dedUT.toFixed(2)}`, color: 'text-red-500' },
                            { label: 'Tardiness Ded.',value:`-₱${r.dedTard.toFixed(2)}`, color: 'text-orange-500' },
                            { label: 'SSS',           value: `-₱${r.sss.toFixed(2)}`,  color: 'text-gray-600' },
                            { label: 'PhilHealth',    value: `-₱${r.phic.toFixed(2)}`, color: 'text-gray-600' },
                            { label: 'Pag-IBIG',      value: `-₱${r.hdmf.toFixed(2)}`, color: 'text-gray-600' },
                            { label: 'Net Pay',       value: `₱${r.netPay.toFixed(2)}`, color: 'font-bold text-[#359A6F]' },
                          ].map(d => (
                            <div key={d.label}>
                              <p className="text-gray-400 uppercase tracking-wide" style={{ fontSize: '9px', fontWeight: 600 }}>{d.label}</p>
                              <p className={`font-semibold mt-0.5 ${d.color}`} style={{ fontSize: '13px' }}>{d.value}</p>
                            </div>
                          ))}
                        </div>
                      </td>
                    </tr>
                  )}
                </React.Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}