import { useState } from 'react';
import { useNavigate } from 'react-router';
import {
  Calendar, Clock, CreditCard,
  ChevronRight, Plus, Bell, User, CheckCheck, Briefcase,
  TrendingDown, Send,
} from 'lucide-react';
import {
  JUAN, juanLeaveBalance, juanRequests, juanAttendanceLogs,
  juanPayslips,
} from '../../data/juanData';
import { OTRequestModal } from './MyRequests';

const PRIMARY = '#359A6F';

// ─── Styles ───────────────────────────────────────────────────────────────────
const statusBadge: Record<string, string> = {
  Approved: 'bg-emerald-50 text-emerald-700 border border-emerald-100',
  Pending:  'bg-amber-50   text-amber-700   border border-amber-100',
  Rejected: 'bg-red-50     text-red-700     border border-red-100',
};
const reqTypeBadge: Record<string, string> = {
  Leave:     'bg-blue-50   text-blue-700',
  Overtime:  'bg-purple-50 text-purple-700',
  Undertime: 'bg-orange-50 text-orange-700',
};
const scheduleType: Record<string, string> = {
  Meeting: 'bg-purple-50 text-purple-600',
  Shift:   'bg-emerald-50 text-emerald-600',
  Break:   'bg-gray-100   text-gray-500',
  Admin:   'bg-blue-50    text-blue-600',
};
const attendFlagColor: Record<string, string> = {
  'Present': 'bg-emerald-400',
  'Late':    'bg-amber-400',
  'On Leave':'bg-blue-400',
  'Rest Day':'bg-gray-200',
};

// ─── Weekly Schedule Data ─────────────────────────────────────────────────────
const WEEKLY_SCHEDULE = [
  { day: 'Monday',    date: 'Apr 13', shift: '08:00 AM – 05:00 PM', type: 'Regular Shift', isToday: false, isOff: false },
  { day: 'Tuesday',   date: 'Apr 14', shift: '08:00 AM – 05:00 PM', type: 'Regular Shift', isToday: true,  isOff: false },
  { day: 'Wednesday', date: 'Apr 15', shift: '08:00 AM – 05:00 PM', type: 'Regular Shift', isToday: false, isOff: false },
  { day: 'Thursday',  date: 'Apr 16', shift: '08:00 AM – 05:00 PM', type: 'Regular Shift', isToday: false, isOff: false },
  { day: 'Friday',    date: 'Apr 17', shift: '08:00 AM – 05:00 PM', type: 'Regular Shift', isToday: false, isOff: false },
];

// ─── Employee Portal ───────────────────────────────────────────────────────────
export function EmployeePortal() {
  const navigate = useNavigate();
  const [showOT, setShowOT] = useState(false);

  const hour     = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

  // Scoped data — strictly Juan Dela Cruz (EMP-123)
  const recentRequests  = juanRequests.slice(0, 4);
  const recentAttendance = juanAttendanceLogs.filter(a => a.flag !== 'Rest Day').slice(0, 5);
  const recentPayslips  = juanPayslips.slice(0, 3);

  return (
    <div className="space-y-4 max-w-5xl mx-auto">

      {/* ── Welcome Hero ── */}
      <div className="relative rounded-2xl overflow-hidden" style={{ background:'linear-gradient(135deg, #0D1A12 0%, #1a3526 60%, #0D1A12 100%)' }}>
        <div className="absolute top-0 right-0 w-48 h-48 rounded-full opacity-10" style={{ background:PRIMARY, transform:'translate(40%,-40%)' }} />
        <div className="absolute bottom-0 left-0 w-32 h-32 rounded-full opacity-10" style={{ background:PRIMARY, transform:'translate(-30%,30%)' }} />

        <div className="relative p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4">
          {/* Avatar */}
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-white font-bold shadow-lg shrink-0" style={{ background:PRIMARY, fontSize:'18px' }}>
            {JUAN.initials}
          </div>

          {/* Info */}
          <div className="flex-1 min-w-0">
            <p className="text-gray-400" style={{ fontSize:'12px' }}>{greeting},</p>
            <h1 className="text-white mt-0.5" style={{ fontSize:'20px', fontWeight:700 }}>{JUAN.name}</h1>
            <div className="flex flex-wrap items-center gap-2 mt-1.5">
              <span className="flex items-center gap-1 text-gray-400" style={{ fontSize:'12px' }}>
                <Briefcase className="w-3.5 h-3.5" /> {JUAN.position} · {JUAN.outlet}
              </span>
              <span className="text-gray-600">·</span>
              <span className="flex items-center gap-1 text-gray-400" style={{ fontSize:'12px' }}>
                <Clock className="w-3.5 h-3.5" /> Shift: 8:00 AM – 5:00 PM
              </span>
              <span className="text-gray-600">·</span>
              <span className="text-gray-500 font-mono" style={{ fontSize:'11px' }}>{JUAN.id}</span>
            </div>
          </div>

          {/* Current date chip */}
          <div className="shrink-0 flex items-center gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span className="text-gray-400" style={{ fontSize:'11px' }}>Tue, April 14, 2026</span>
          </div>
        </div>
      </div>

      {/* ── Quick Actions ── */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { icon: Calendar,     label: 'Submit Leave',     color: '#359A6F', bg: '#EBF5F0', action: () => navigate('/employee/digital-requests') },
          { icon: CreditCard,   label: 'My Payslips',      color: '#3B82F6', bg: '#EFF6FF', action: () => navigate('/employee/payslips') },
          { icon: Clock,        label: 'Request OT',       color: '#8B5CF6', bg: '#F5F3FF', action: () => navigate('/employee/digital-requests') },
          { icon: User,         label: 'My Profile',       color: '#F59E0B', bg: '#FFFBEB', action: () => navigate('/employee/profile') },
        ].map(a => (
          <button
            key={a.label}
            onClick={a.action}
            className="flex flex-col items-center gap-2.5 p-4 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-150 group"
          >
            <div className="w-11 h-11 rounded-xl flex items-center justify-center transition-transform group-hover:scale-110" style={{ background:a.bg }}>
              <a.icon className="w-5 h-5" style={{ color:a.color }} />
            </div>
            <span className="text-gray-700" style={{ fontSize:'12px', fontWeight:500 }}>{a.label}</span>
          </button>
        ))}
      </div>

      {/* ── Digital Requests Hub ── */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 sm:p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-gray-900" style={{ fontSize:'14px', fontWeight:600 }}>Digital Requests</h2>
            <p className="text-gray-400 mt-0.5" style={{ fontSize:'11px' }}>Submit leave, overtime, or undertime requests</p>
          </div>
          <button
            onClick={() => navigate('/employee/digital-requests')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-white hover:opacity-90 transition-opacity"
            style={{ background: PRIMARY, fontSize:'12px', fontWeight:500 }}
          >
            <Plus className="w-3.5 h-3.5" /> New Request
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {[
            { label:'Leave Request',    icon:Calendar,     color:'#059669', bg:'#EBF5F0', sub:'Vacation, Sick, Emergency',  tab:'Leave'     },
            { label:'Overtime Request', icon:Clock,        color:'#8B5CF6', bg:'#F5F3FF', sub:'Regular, Holiday, Rest Day', tab:'Overtime'  },
            { label:'Undertime Request',icon:TrendingDown, color:'#F97316', bg:'#FFF7ED', sub:'Early departure approval',   tab:'Undertime' },
          ].map(item => (
            <button
              key={item.label}
              onClick={() => navigate('/employee/digital-requests')}
              className="flex items-start gap-3 p-3.5 rounded-xl border border-gray-100 hover:border-gray-200 hover:bg-gray-50/60 transition-all group text-left"
            >
              <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{ background:item.bg }}>
                <item.icon className="w-4 h-4" style={{ color:item.color }} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-gray-800 font-medium" style={{ fontSize:'12px' }}>{item.label}</p>
                <p className="text-gray-400 mt-0.5" style={{ fontSize:'10px' }}>{item.sub}</p>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-gray-500 transition-colors mt-0.5 shrink-0" />
            </button>
          ))}
        </div>
      </div>

      {/* ── Weekly Schedule + Leave Balance ── */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">

        {/* My Weekly Schedule */}
        <div className="lg:col-span-3 bg-white rounded-xl border border-gray-100 shadow-sm p-4 sm:p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-gray-900" style={{ fontSize:'14px', fontWeight:600 }}>My Weekly Schedule</h2>
              <p className="text-gray-400 mt-0.5" style={{ fontSize:'11px' }}>
                Week of Apr 13–17, 2026 · {JUAN.outlet}
              </p>
            </div>
            <button
              onClick={() => navigate('/employee/attendance')}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-gray-100 text-gray-600 hover:bg-gray-50 transition-colors"
              style={{ fontSize:'12px' }}
            >
              Full Log <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-2">
            {WEEKLY_SCHEDULE.map((s) => (
              <div
                key={s.day}
                className={`flex items-center gap-3 px-3 py-3 rounded-xl transition-colors ${
                  s.isToday
                    ? 'border-2'
                    : s.isOff
                    ? 'opacity-50 bg-gray-50'
                    : 'border border-gray-100 hover:bg-gray-50/60'
                }`}
                style={s.isToday ? { background:'#EBF5F0', borderColor: PRIMARY } : {}}
              >
                {/* Day indicator */}
                <div
                  className="w-10 text-center shrink-0"
                >
                  <p
                    className="font-semibold"
                    style={{ fontSize:'11px', color: s.isToday ? PRIMARY : '#6B7280' }}
                  >
                    {s.day.slice(0, 3).toUpperCase()}
                  </p>
                  <p
                    className="mt-0.5"
                    style={{ fontSize:'10px', color: s.isToday ? PRIMARY : '#9CA3AF' }}
                  >
                    {s.date}
                  </p>
                </div>

                {/* Divider */}
                <div className="w-px h-8 bg-gray-200 shrink-0" />

                {/* Shift time */}
                <div className="flex-1 min-w-0">
                  {s.isOff ? (
                    <p className="text-gray-400" style={{ fontSize:'12px', fontWeight:500 }}>Day Off</p>
                  ) : (
                    <>
                      <div className="flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5 shrink-0" style={{ color: s.isToday ? PRIMARY : '#9CA3AF' }} />
                        <p
                          className="font-semibold"
                          style={{ fontSize:'13px', color: s.isToday ? PRIMARY : '#374151' }}
                        >
                          {s.shift}
                        </p>
                      </div>
                      <p className="text-gray-400 mt-0.5" style={{ fontSize:'10px' }}>{s.type}</p>
                    </>
                  )}
                </div>

                {/* Today badge */}
                {s.isToday && (
                  <span
                    className="shrink-0 px-2 py-0.5 rounded-full text-white"
                    style={{ background: PRIMARY, fontSize:'9px', fontWeight:700, letterSpacing:'0.04em' }}
                  >
                    TODAY
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Leave Balance */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 shadow-sm p-4 sm:p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-gray-900" style={{ fontSize:'14px', fontWeight:600 }}>Leave Balance</h2>
            <button onClick={() => navigate('/employee/requests')} className="flex items-center gap-1 text-white rounded-lg px-3 py-1.5" style={{ background:PRIMARY, fontSize:'11px', fontWeight:500 }}>
              <Plus className="w-3 h-3" /> Apply
            </button>
          </div>
          <div className="space-y-4">
            {juanLeaveBalance.map(lb => (
              <div key={lb.type}>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-gray-700" style={{ fontSize:'12px', fontWeight:500 }}>{lb.type}</span>
                  <span className="text-gray-800 font-bold" style={{ fontSize:'12px' }}>
                    {lb.total - lb.used} <span className="text-gray-400 font-normal">/ {lb.total} days left</span>
                  </span>
                </div>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full rounded-full transition-all" style={{ width:`${((lb.total - lb.used)/lb.total)*100}%`, background:lb.color }} />
                </div>
                <div className="flex justify-between mt-1">
                  <span className="text-gray-400" style={{ fontSize:'10px' }}>{lb.used} days used</span>
                  <span className="text-gray-400" style={{ fontSize:'10px' }}>{lb.total - lb.used} remaining</span>
                </div>
              </div>
            ))}
          </div>

          {/* Holiday notice */}
          <div className="mt-4 p-3 rounded-xl" style={{ background:'#EBF5F0' }}>
            <div className="flex items-start gap-2">
              <Bell className="w-3.5 h-3.5 mt-0.5 shrink-0" style={{ color:PRIMARY }} />
              <div>
                <p className="font-medium" style={{ fontSize:'11px', color:PRIMARY }}>Upcoming Holiday</p>
                <p className="text-gray-600 mt-0.5" style={{ fontSize:'10px' }}>Labor Day — May 1, 2026 (Regular Holiday)</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── My Attendance + My Requests ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">

        {/* Attendance Snapshot — strictly EMP-123 */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 sm:p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-gray-900" style={{ fontSize:'14px', fontWeight:600 }}>My Recent Attendance</h2>
              <p className="text-gray-400 mt-0.5" style={{ fontSize:'10px' }}>Employee ID filter: <span className="font-mono font-semibold text-gray-600">{JUAN.id}</span></p>
            </div>
            <button onClick={() => navigate('/employee/attendance')} className="flex items-center gap-1.5 text-gray-500 hover:text-[#359A6F] border border-gray-100 rounded-lg px-2.5 py-1.5 hover:bg-[#EBF5F0]/40 transition-colors" style={{ fontSize:'11px' }}>
              View All <ChevronRight className="w-3 h-3" />
            </button>
          </div>
          <div className="space-y-2">
            {recentAttendance.map((a, i) => (
              <div key={i} className="flex items-center gap-3 p-2.5 rounded-xl" style={{ background:'#F8FAFB' }}>
                <div className={`w-1.5 h-9 rounded-full shrink-0 ${attendFlagColor[a.flag === 'On Time' || a.flag === 'Overtime' ? 'Present' : a.flag] ?? 'bg-gray-200'}`} />
                <div className="flex-1 min-w-0">
                  <p className="text-gray-700 font-medium" style={{ fontSize:'12px' }}>{a.dayLabel}</p>
                  <p className="text-gray-400" style={{ fontSize:'10px' }}>
                    {a.timeIn ? `${a.timeIn} → ${a.timeOut ?? 'On Shift'}` : a.flag}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {a.overtimeHours > 0 && (
                    <span className="bg-purple-50 text-purple-600 px-1.5 py-0.5 rounded" style={{ fontSize:'10px', fontWeight:500 }}>+{a.overtimeHours}h OT</span>
                  )}
                  {a.tardiness > 0 && (
                    <span className="bg-amber-50 text-amber-600 px-1.5 py-0.5 rounded" style={{ fontSize:'10px', fontWeight:500 }}>{a.tardiness}m late</span>
                  )}
                  <span className={`px-2 py-0.5 rounded-full ${
                    a.flag === 'On Time' || a.flag === 'Overtime' ? 'bg-emerald-50 text-emerald-700'
                    : a.flag === 'Late'   ? 'bg-amber-50  text-amber-700'
                    : a.flag === 'On Leave' ? 'bg-blue-50 text-blue-700'
                    : 'bg-gray-100 text-gray-500'
                  }`} style={{ fontSize:'10px', fontWeight:600 }}>{a.flag}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* My Requests — strictly EMP-123 */}
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 sm:p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-gray-900" style={{ fontSize:'14px', fontWeight:600 }}>My Recent Requests</h2>
              <p className="text-gray-400 mt-0.5" style={{ fontSize:'10px' }}>requester_id filter: <span className="font-mono font-semibold text-gray-600">{JUAN.id}</span></p>
            </div>
            <button onClick={() => navigate('/employee/requests')} className="flex items-center gap-1.5 border border-gray-100 text-gray-600 rounded-lg px-2.5 py-1.5 hover:bg-gray-50 transition-colors" style={{ fontSize:'11px' }}>
              <Plus className="w-3 h-3" /> New
            </button>
          </div>
          <div className="space-y-2">
            {recentRequests.map(r => (
              <div
                key={r.id}
                onClick={() => navigate('/employee/requests')}
                className="flex items-center gap-3 p-2.5 rounded-xl border border-gray-50 hover:bg-gray-50 transition-colors cursor-pointer"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`px-2 py-0.5 rounded-full ${reqTypeBadge[r.type]}`} style={{ fontSize:'10px', fontWeight:500 }}>{r.type}</span>
                    <span className="text-gray-600" style={{ fontSize:'12px', fontWeight:500 }}>{r.subType}</span>
                  </div>
                  <div className="flex items-center gap-2 mt-1">
                    <p className="text-gray-400" style={{ fontSize:'10px' }}>{r.period}</p>
                    <span className="text-gray-300">·</span>
                    <p className="text-gray-400" style={{ fontSize:'10px' }}>Filed {r.dateSubmitted}</p>
                    <span className="text-gray-300">·</span>
                    <p className="text-gray-400" style={{ fontSize:'10px' }}>{r.approverName}</p>
                  </div>
                </div>
                <span className={`px-2.5 py-0.5 rounded-full shrink-0 ${statusBadge[r.overallStatus]}`} style={{ fontSize:'10px', fontWeight:600 }}>{r.overallStatus}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Payslips (full width, performance removed) ── */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 sm:p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-gray-900" style={{ fontSize:'14px', fontWeight:600 }}>My Payslips</h2>
            <p className="text-gray-400 mt-0.5" style={{ fontSize:'11px' }}>Recent payroll releases · {JUAN.name}</p>
          </div>
          <button onClick={() => navigate('/employee/payslips')} className="flex items-center gap-1.5 border border-gray-100 text-gray-600 rounded-lg px-3 py-1.5 hover:bg-gray-50 transition-colors" style={{ fontSize:'11px' }}>
            View All <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {recentPayslips.map((ps, i) => (
            <div
              key={i}
              onClick={() => navigate('/employee/payslips')}
              className="flex items-center gap-3 p-3.5 rounded-xl border border-gray-100 hover:border-[#359A6F]/20 hover:bg-[#EBF5F0]/30 transition-all cursor-pointer group"
            >
              <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{ background:'#EBF5F0' }}>
                <CreditCard className="w-4 h-4" style={{ color:PRIMARY }} />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-gray-800 font-semibold truncate" style={{ fontSize:'12px' }}>{ps.period}</p>
                <p className="font-medium mt-0.5" style={{ fontSize:'11px', color:PRIMARY }}>
                  Net: ₱{ps.netPay.toLocaleString('en-PH',{minimumFractionDigits:2})}
                </p>
              </div>
              <span className="bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-full px-2 py-0.5 shrink-0" style={{ fontSize:'10px', fontWeight:600 }}>
                <CheckCheck className="w-3 h-3 inline mr-0.5" />{ps.status}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* ── OT Modal ── */}
      {showOT && <OTRequestModal onClose={() => setShowOT(false)} />}
    </div>
  );
}