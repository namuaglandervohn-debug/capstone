import { useState } from 'react';
import {
  Clock, CheckCircle2, AlertTriangle, Calendar, TrendingUp,
  ChevronDown, Filter, ArrowLeft, XCircle, Coffee,
} from 'lucide-react';
import { useNavigate } from 'react-router';
import { juanAttendanceLogs, juanMonthlySummary, JUAN, JuanAttendance } from '../../data/juanData';

const PRIMARY = '#359A6F';

const flagStyle: Record<string, { bg: string; text: string; border: string }> = {
  'On Time':  { bg:'#EBF5F0', text:'#065F46', border:'#A7F3D0' },
  'Late':     { bg:'#FFF8EB', text:'#92400E', border:'#FCD34D' },
  'Overtime': { bg:'#F5F3FF', text:'#4C1D95', border:'#C4B5FD' },
  'Late + OT':{ bg:'#FEF2F2', text:'#991B1B', border:'#FECACA' },
  'On Leave': { bg:'#EFF6FF', text:'#1E40AF', border:'#BFDBFE' },
  'Rest Day': { bg:'#F9FAFB', text:'#6B7280', border:'#E5E7EB' },
};

function FlagBadge({ flag }: { flag: string }) {
  const s = flagStyle[flag] ?? flagStyle['On Time'];
  return (
    <span className="px-2.5 py-0.5 rounded-full border" style={{ fontSize:'10px', fontWeight:600, background:s.bg, color:s.text, borderColor:s.border }}>
      {flag}
    </span>
  );
}

function calcTotalHours(a: JuanAttendance) {
  return +(a.regularHours + a.overtimeHours).toFixed(1);
}

export function MyAttendance() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<string>('All');
  const [expanded, setExpanded] = useState<string | null>(null);

  const filters = ['All', 'On Time', 'Late', 'Overtime', 'On Leave', 'Rest Day'];
  const logs = filter === 'All' ? juanAttendanceLogs : juanAttendanceLogs.filter(a => a.flag === filter || (filter === 'Overtime' && a.flag === 'Late + OT'));

  const s = juanMonthlySummary;

  return (
    <div className="space-y-4 max-w-4xl mx-auto">
      {/* ── Back + Title ── */}
      <div className="flex items-center gap-3">
        <button onClick={() => navigate('/employee')} className="p-2 rounded-xl border border-gray-200 text-gray-500 hover:bg-gray-50 transition-colors">
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h1 className="text-gray-900" style={{ fontSize:'18px', fontWeight:700 }}>My Attendance Log</h1>
          <p className="text-gray-400" style={{ fontSize:'12px' }}>
            {JUAN.name} · {JUAN.id} ·{' '}
            <span className="font-medium text-gray-600">{JUAN.outlet} - {JUAN.position}</span>
          </p>
        </div>
      </div>

      {/* ── Monthly Summary Cards ── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label:'Days Present',  value:s.daysPresent,        icon:CheckCircle2, color:PRIMARY,    bg:'#EBF5F0' },
          { label:'Late Arrivals', value:s.daysLate,           icon:AlertTriangle,color:'#F59E0B',  bg:'#FFF8EB' },
          { label:'Leaves Taken',  value:s.daysOnLeave,        icon:Coffee,       color:'#3B82F6',  bg:'#EFF6FF' },
          { label:'OT Hours (MTD)',value:s.totalOTHours+'h',   icon:TrendingUp,   color:'#8B5CF6',  bg:'#F5F3FF' },
        ].map(c => (
          <div key={c.label} className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
            <div className="w-9 h-9 rounded-xl flex items-center justify-center mb-2" style={{ background:c.bg }}>
              <c.icon className="w-4 h-4" style={{ color:c.color }} />
            </div>
            <p className="font-bold" style={{ fontSize:'22px', color:c.color }}>{c.value}</p>
            <p className="text-gray-500 mt-0.5" style={{ fontSize:'11px' }}>{c.label}</p>
          </div>
        ))}
      </div>

      {/* ── Tardiness Notice ── */}
      {s.totalTardiness > 0 && (
        <div className="bg-amber-50 border border-amber-100 rounded-xl px-4 py-3 flex items-start gap-3">
          <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
          <p className="text-amber-800" style={{ fontSize:'12px' }}>
            Total tardiness this month: <span className="font-bold">{s.totalTardiness} minutes</span> across {s.daysLate} late arrival{s.daysLate !== 1 ? 's' : ''}. Consistent punctuality is tracked in your performance evaluation.
          </p>
        </div>
      )}

      {/* ── Filter Tabs ── */}
      <div className="flex items-center gap-2 flex-wrap">
        <Filter className="w-3.5 h-3.5 text-gray-400 shrink-0" />
        {filters.map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-3 py-1.5 rounded-lg border transition-all text-xs font-medium ${
              filter === f
                ? 'border-[#359A6F] bg-[#EBF5F0] text-[#359A6F]'
                : 'border-gray-200 text-gray-500 hover:bg-gray-50'
            }`}
          >
            {f}
            <span className="ml-1.5 opacity-60">
              {f === 'All' ? juanAttendanceLogs.length : juanAttendanceLogs.filter(a => a.flag === f).length}
            </span>
          </button>
        ))}
      </div>

      {/* ── Attendance Log Table ── */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-50">
          <h2 className="text-gray-800" style={{ fontSize:'14px', fontWeight:600 }}>Attendance Records</h2>
          <p className="text-gray-400 mt-0.5" style={{ fontSize:'11px' }}>
            Showing {logs.length} record{logs.length !== 1 ? 's' : ''} · Employee ID: {JUAN.id} · Strictly filtered
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px]" style={{ fontSize:'12px' }}>
            <thead>
              <tr className="border-b border-gray-50">
                {['Date','Clock In','Clock Out','Regular Hrs','OT Hrs','Tardiness','Flag','Remarks',''].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-gray-400 uppercase tracking-wide" style={{ fontSize:'9px', fontWeight:600 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {logs.map(a => (
                <>
                  <tr
                    key={a.date}
                    className="hover:bg-gray-50/60 transition-colors cursor-pointer"
                    onClick={() => setExpanded(expanded === a.date ? null : a.date)}
                  >
                    <td className="px-4 py-3.5">
                      <p className="text-gray-800 font-medium" style={{ fontSize:'12px' }}>{a.dayLabel}</p>
                    </td>
                    <td className="px-4 py-3.5">
                      {a.timeIn
                        ? <span className="flex items-center gap-1 text-gray-700"><Clock className="w-3 h-3 text-gray-400" />{a.timeIn}</span>
                        : <span className="text-gray-300">—</span>
                      }
                    </td>
                    <td className="px-4 py-3.5">
                      {a.timeOut
                        ? <span className="text-gray-700">{a.timeOut}</span>
                        : <span className="text-amber-500 font-medium" style={{ fontSize:'11px' }}>{a.date === '2026-04-14' ? 'On Shift' : '—'}</span>
                      }
                    </td>
                    <td className="px-4 py-3.5">
                      {a.regularHours > 0
                        ? <span className="text-gray-700 font-medium">{a.regularHours}h</span>
                        : <span className="text-gray-300">—</span>
                      }
                    </td>
                    <td className="px-4 py-3.5">
                      {a.overtimeHours > 0
                        ? <span className="text-purple-600 font-semibold">+{a.overtimeHours}h</span>
                        : <span className="text-gray-300">—</span>
                      }
                    </td>
                    <td className="px-4 py-3.5">
                      {a.tardiness > 0
                        ? <span className="text-amber-600 font-medium">{a.tardiness} min</span>
                        : <span className="text-gray-300">—</span>
                      }
                    </td>
                    <td className="px-4 py-3.5"><FlagBadge flag={a.flag} /></td>
                    <td className="px-4 py-3.5 text-gray-400 max-w-[140px] truncate" style={{ fontSize:'10px' }}>{a.remarks || '—'}</td>
                    <td className="px-4 py-3.5">
                      <ChevronDown className={`w-3.5 h-3.5 text-gray-400 transition-transform ${expanded === a.date ? 'rotate-180' : ''}`} />
                    </td>
                  </tr>
                  {expanded === a.date && (
                    <tr key={a.date+'-exp'} className="bg-[#F8FAFB]">
                      <td colSpan={9} className="px-6 py-3">
                        <div className="grid grid-cols-3 sm:grid-cols-6 gap-4">
                          {[
                            { label:'Employee ID', value:JUAN.id },
                            { label:'Total Hours',  value:calcTotalHours(a)+'h' },
                            { label:'Regular',      value:a.regularHours+'h' },
                            { label:'Overtime',     value:a.overtimeHours > 0 ? '+'+a.overtimeHours+'h' : '—' },
                            { label:'Tardiness',    value:a.tardiness > 0 ? a.tardiness+'min' : 'None' },
                            { label:'Remarks',      value:a.remarks || 'No remarks' },
                          ].map(d => (
                            <div key={d.label}>
                              <p className="text-gray-400" style={{ fontSize:'9px', fontWeight:600, textTransform:'uppercase', letterSpacing:'0.05em' }}>{d.label}</p>
                              <p className="text-gray-700 font-medium mt-0.5" style={{ fontSize:'12px' }}>{d.value}</p>
                            </div>
                          ))}
                        </div>
                      </td>
                    </tr>
                  )}
                </>
              ))}
            </tbody>
          </table>
        </div>

        {logs.length === 0 && (
          <div className="py-12 text-center">
            <XCircle className="w-10 h-10 text-gray-200 mx-auto mb-3" />
            <p className="text-gray-400" style={{ fontSize:'13px' }}>No records match the filter "{filter}"</p>
          </div>
        )}

        <div className="px-5 py-3 border-t border-gray-50 bg-gray-50/50">
          <p className="text-gray-400" style={{ fontSize:'11px' }}>
            Total regular hours (MTD): <span className="font-semibold text-gray-700">{s.totalRegHours}h</span>
            &nbsp;·&nbsp;Total OT: <span className="font-semibold text-purple-600">{s.totalOTHours}h</span>
            &nbsp;·&nbsp;Cumulative tardiness: <span className="font-semibold text-amber-600">{s.totalTardiness} min</span>
          </p>
        </div>
      </div>
    </div>
  );
}