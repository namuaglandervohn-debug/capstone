import { useState } from 'react';
import {
  Calendar, Clock, TrendingDown, Send, CheckCircle2,
  ArrowLeft, AlertTriangle, MessageSquare, User,
} from 'lucide-react';
import { useNavigate } from 'react-router';
import { JUAN } from '../../data/juanData';

const PRIMARY = '#359A6F';
type Tab = 'Leave' | 'Overtime' | 'Undertime';

// ─── Leave Request Form ───────────────────────────────────────────────────────
function LeaveForm() {
  const [form, setForm] = useState({ type: 'Vacation Leave', from: '', to: '', reason: '' });
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="py-10 flex flex-col items-center text-center">
        <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4" style={{ background: '#EBF5F0' }}>
          <CheckCircle2 className="w-8 h-8" style={{ color: PRIMARY }} />
        </div>
        <h3 className="text-gray-900" style={{ fontSize: '16px', fontWeight: 700 }}>Leave Request Submitted</h3>
        <p className="text-gray-500 mt-2" style={{ fontSize: '13px' }}>
          Your request has been forwarded to <strong>Cynthia Reyes</strong> for approval.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="mt-5 px-5 py-2.5 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
          style={{ fontSize: '13px' }}
        >
          Submit Another
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-start gap-2.5 p-3 rounded-xl bg-blue-50 border border-blue-100">
        <AlertTriangle className="w-3.5 h-3.5 text-blue-500 shrink-0 mt-0.5" />
        <p className="text-blue-700" style={{ fontSize: '11px' }}>
          Leave requests must be filed <strong>at least 3 working days in advance</strong>. Emergency leave may be filed same-day with supervisor approval.
        </p>
      </div>
      <div>
        <label className="block text-gray-600 mb-1.5" style={{ fontSize: '12px', fontWeight: 500 }}>Leave Type</label>
        <select
          value={form.type}
          onChange={e => setForm(p => ({ ...p, type: e.target.value }))}
          className="w-full px-3 py-2.5 border border-gray-200 rounded-xl bg-gray-50 text-gray-700 focus:outline-none focus:border-[#359A6F]"
          style={{ fontSize: '13px' }}
        >
          {['Vacation Leave', 'Sick Leave', 'Emergency Leave', 'Maternity/Paternity Leave', 'Solo Parent Leave'].map(t => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-gray-600 mb-1.5" style={{ fontSize: '12px', fontWeight: 500 }}>From Date</label>
          <input
            type="date"
            value={form.from}
            onChange={e => setForm(p => ({ ...p, from: e.target.value }))}
            className="w-full px-3 py-2.5 border border-gray-200 rounded-xl bg-gray-50 text-gray-700 focus:outline-none focus:border-[#359A6F]"
            style={{ fontSize: '13px' }}
          />
        </div>
        <div>
          <label className="block text-gray-600 mb-1.5" style={{ fontSize: '12px', fontWeight: 500 }}>To Date</label>
          <input
            type="date"
            value={form.to}
            onChange={e => setForm(p => ({ ...p, to: e.target.value }))}
            className="w-full px-3 py-2.5 border border-gray-200 rounded-xl bg-gray-50 text-gray-700 focus:outline-none focus:border-[#359A6F]"
            style={{ fontSize: '13px' }}
          />
        </div>
      </div>
      <div>
        <label className="block text-gray-600 mb-1.5" style={{ fontSize: '12px', fontWeight: 500 }}>Reason</label>
        <textarea
          rows={3}
          value={form.reason}
          onChange={e => setForm(p => ({ ...p, reason: e.target.value }))}
          placeholder="Briefly describe the reason for your leave..."
          className="w-full px-3 py-2.5 border border-gray-200 rounded-xl bg-gray-50 text-gray-700 resize-none focus:outline-none focus:border-[#359A6F]"
          style={{ fontSize: '13px' }}
        />
      </div>
      <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 border border-gray-100">
        <div className="w-8 h-8 rounded-full flex items-center justify-center text-white shrink-0" style={{ background: PRIMARY, fontSize: '11px', fontWeight: 700 }}>CR</div>
        <div>
          <p className="text-gray-700 font-medium" style={{ fontSize: '12px' }}>Cynthia Reyes — Café Manager</p>
          <p className="text-gray-400" style={{ fontSize: '10px' }}>Will be notified for approval</p>
        </div>
      </div>
      <button
        onClick={() => setSubmitted(true)}
        disabled={!form.from || !form.to || !form.reason}
        className="w-full py-3 rounded-xl text-white flex items-center justify-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-50"
        style={{ background: PRIMARY, fontSize: '13px', fontWeight: 500 }}
      >
        <Send className="w-4 h-4" /> Submit Leave Request
      </button>
    </div>
  );
}

// ─── Overtime Request Form ────────────────────────────────────────────────────
function OvertimeForm() {
  const [form, setForm] = useState({ date: '', type: 'Regular OT', hours: '2', startTime: '17:00', endTime: '19:00', reason: '' });
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="py-10 flex flex-col items-center text-center">
        <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4" style={{ background: '#F5F3FF' }}>
          <CheckCircle2 className="w-8 h-8 text-purple-600" />
        </div>
        <h3 className="text-gray-900" style={{ fontSize: '16px', fontWeight: 700 }}>OT Request Submitted</h3>
        <p className="text-gray-500 mt-2" style={{ fontSize: '13px' }}>
          Your overtime request has been sent to <strong>Cynthia Reyes</strong>.
        </p>
        <button onClick={() => setSubmitted(false)} className="mt-5 px-5 py-2.5 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50" style={{ fontSize: '13px' }}>
          Submit Another
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-start gap-2.5 p-3 rounded-xl bg-amber-50 border border-amber-100">
        <AlertTriangle className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
        <p className="text-amber-700" style={{ fontSize: '11px' }}>
          OT requests must be filed <strong>before</strong> the overtime period begins. Same-day filing requires supervisor verbal pre-approval.
        </p>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-gray-600 mb-1.5" style={{ fontSize: '12px', fontWeight: 500 }}>OT Date</label>
          <input type="date" value={form.date} onChange={e => setForm(p => ({ ...p, date: e.target.value }))}
            className="w-full px-3 py-2.5 border border-gray-200 rounded-xl bg-gray-50 text-gray-700 focus:outline-none focus:border-[#359A6F]" style={{ fontSize: '13px' }} />
        </div>
        <div>
          <label className="block text-gray-600 mb-1.5" style={{ fontSize: '12px', fontWeight: 500 }}>OT Type</label>
          <select value={form.type} onChange={e => setForm(p => ({ ...p, type: e.target.value }))}
            className="w-full px-3 py-2.5 border border-gray-200 rounded-xl bg-gray-50 text-gray-700 focus:outline-none focus:border-[#359A6F]" style={{ fontSize: '13px' }}>
            {['Regular OT', 'Holiday OT', 'Rest Day OT', 'Special Event OT'].map(t => <option key={t}>{t}</option>)}
          </select>
        </div>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-gray-600 mb-1.5" style={{ fontSize: '12px', fontWeight: 500 }}>Start Time</label>
          <input type="time" value={form.startTime} onChange={e => setForm(p => ({ ...p, startTime: e.target.value }))}
            className="w-full px-3 py-2.5 border border-gray-200 rounded-xl bg-gray-50 text-gray-700 focus:outline-none focus:border-[#359A6F]" style={{ fontSize: '13px' }} />
        </div>
        <div>
          <label className="block text-gray-600 mb-1.5" style={{ fontSize: '12px', fontWeight: 500 }}>End Time</label>
          <input type="time" value={form.endTime} onChange={e => setForm(p => ({ ...p, endTime: e.target.value }))}
            className="w-full px-3 py-2.5 border border-gray-200 rounded-xl bg-gray-50 text-gray-700 focus:outline-none focus:border-[#359A6F]" style={{ fontSize: '13px' }} />
        </div>
      </div>
      <div>
        <label className="block text-gray-600 mb-1.5" style={{ fontSize: '12px', fontWeight: 500 }}>Reason for Overtime</label>
        <textarea rows={3} value={form.reason} onChange={e => setForm(p => ({ ...p, reason: e.target.value }))}
          placeholder="Describe why overtime is needed..."
          className="w-full px-3 py-2.5 border border-gray-200 rounded-xl bg-gray-50 text-gray-700 resize-none focus:outline-none focus:border-[#359A6F]" style={{ fontSize: '13px' }} />
      </div>
      <button
        onClick={() => setSubmitted(true)}
        disabled={!form.date || !form.reason}
        className="w-full py-3 rounded-xl text-white flex items-center justify-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-50"
        style={{ background: '#8B5CF6', fontSize: '13px', fontWeight: 500 }}
      >
        <Send className="w-4 h-4" /> Submit OT Request
      </button>
    </div>
  );
}

// ─── Undertime Request Form ───────────────────────────────────────────────────
function UndertimeForm() {
  const [form, setForm] = useState({ date: '', departureTime: '', reason: '' });
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="py-10 flex flex-col items-center text-center">
        <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4" style={{ background: '#FFF7ED' }}>
          <CheckCircle2 className="w-8 h-8 text-orange-500" />
        </div>
        <h3 className="text-gray-900" style={{ fontSize: '16px', fontWeight: 700 }}>Undertime Request Submitted</h3>
        <p className="text-gray-500 mt-2" style={{ fontSize: '13px' }}>Your request has been forwarded for approval.</p>
        <button onClick={() => setSubmitted(false)} className="mt-5 px-5 py-2.5 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50" style={{ fontSize: '13px' }}>Submit Another</button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-start gap-2.5 p-3 rounded-xl bg-orange-50 border border-orange-100">
        <AlertTriangle className="w-3.5 h-3.5 text-orange-500 shrink-0 mt-0.5" />
        <p className="text-orange-700" style={{ fontSize: '11px' }}>
          Undertime is subject to a <strong>pro-rated salary deduction</strong>. Approval is required before early departure.
        </p>
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-gray-600 mb-1.5" style={{ fontSize: '12px', fontWeight: 500 }}>Date</label>
          <input type="date" value={form.date} onChange={e => setForm(p => ({ ...p, date: e.target.value }))}
            className="w-full px-3 py-2.5 border border-gray-200 rounded-xl bg-gray-50 text-gray-700 focus:outline-none focus:border-[#359A6F]" style={{ fontSize: '13px' }} />
        </div>
        <div>
          <label className="block text-gray-600 mb-1.5" style={{ fontSize: '12px', fontWeight: 500 }}>Planned Departure</label>
          <input type="time" value={form.departureTime} onChange={e => setForm(p => ({ ...p, departureTime: e.target.value }))}
            className="w-full px-3 py-2.5 border border-gray-200 rounded-xl bg-gray-50 text-gray-700 focus:outline-none focus:border-[#359A6F]" style={{ fontSize: '13px' }} />
        </div>
      </div>
      <div>
        <label className="block text-gray-600 mb-1.5" style={{ fontSize: '12px', fontWeight: 500 }}>Reason</label>
        <textarea rows={3} value={form.reason} onChange={e => setForm(p => ({ ...p, reason: e.target.value }))}
          placeholder="Reason for early departure..."
          className="w-full px-3 py-2.5 border border-gray-200 rounded-xl bg-gray-50 text-gray-700 resize-none focus:outline-none focus:border-[#359A6F]" style={{ fontSize: '13px' }} />
      </div>
      <button
        onClick={() => setSubmitted(true)}
        disabled={!form.date || !form.departureTime || !form.reason}
        className="w-full py-3 rounded-xl text-white flex items-center justify-center gap-2 hover:opacity-90 transition-opacity disabled:opacity-50"
        style={{ background: '#F97316', fontSize: '13px', fontWeight: 500 }}
      >
        <Send className="w-4 h-4" /> Submit Undertime Request
      </button>
    </div>
  );
}

// ─── Digital Requests Page ────────────────────────────────────────────────────
export function DigitalRequests() {
  const navigate = useNavigate();
  const [tab, setTab] = useState<Tab>('Leave');

  const TAB_CONFIG: Record<Tab, { icon: React.ElementType; color: string; bg: string; activeBg: string }> = {
    Leave:     { icon: Calendar,     color: '#065F46', bg: '#EBF5F0', activeBg: PRIMARY    },
    Overtime:  { icon: Clock,        color: '#6D28D9', bg: '#F5F3FF', activeBg: '#8B5CF6'  },
    Undertime: { icon: TrendingDown, color: '#C2410C', bg: '#FFF7ED', activeBg: '#F97316'  },
  };

  return (
    <div className="space-y-4 max-w-3xl mx-auto">
      {/* Back + Title */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate('/employee')}
          className="p-2 rounded-xl border border-gray-200 text-gray-500 hover:bg-gray-50 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h1 className="text-gray-900" style={{ fontSize: '18px', fontWeight: 700 }}>Digital Requests</h1>
          <p className="text-gray-400 mt-0.5" style={{ fontSize: '12px' }}>
            {JUAN.name} · {JUAN.id} ·{' '}
            <span className="font-medium text-gray-600">{JUAN.outlet} - {JUAN.position}</span>
          </p>
        </div>
      </div>

      {/* Hub Card */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        {/* Tab Bar */}
        <div className="flex border-b border-gray-100">
          {(Object.keys(TAB_CONFIG) as Tab[]).map(t => {
            const cfg = TAB_CONFIG[t];
            const isActive = tab === t;
            return (
              <button
                key={t}
                onClick={() => setTab(t)}
                className="flex-1 flex items-center justify-center gap-2 py-4 transition-all"
                style={
                  isActive
                    ? { background: cfg.activeBg, color: '#fff' }
                    : { color: '#9CA3AF' }
                }
              >
                <cfg.icon className="w-4 h-4" />
                <span style={{ fontSize: '13px', fontWeight: isActive ? 600 : 400 }}>{t}</span>
              </button>
            );
          })}
        </div>

        {/* Form Body */}
        <div className="p-6">
          {tab === 'Leave'     && <LeaveForm />}
          {tab === 'Overtime'  && <OvertimeForm />}
          {tab === 'Undertime' && <UndertimeForm />}
        </div>
      </div>
    </div>
  );
}
