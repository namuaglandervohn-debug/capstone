import { useState } from 'react';
import {
  Search, Bell, CheckCircle2, Clock, MessageSquare,
  Building2, ChevronRight, User, Calendar, Star,
  FileText, AlertCircle, Info,
} from 'lucide-react';
import { StatusBadge, ApplicationStatus } from '../ats/StatusBadge';
import { Link } from 'react-router';

const PRIMARY = '#359A6F';

// ─── Mock application data (keyed by App ID) ─────────────────────────────────
const MOCK_APPLICATIONS: Record<string, {
  id: string; name: string; position: string; outlet: string;
  status: ApplicationStatus; submittedDate: string;
  timeline: { label: string; done: boolean; date?: string }[];
}> = {
  'APP-2026-906': {
    id: 'APP-2026-906',
    name: 'Maria Santos',
    position: 'Head Barista',
    outlet: 'Café Buenaventura',
    status: 'For Interview',
    submittedDate: 'April 10, 2026',
    timeline: [
      { label: 'Application Submitted', done: true,  date: 'Apr 10' },
      { label: 'Under Review',          done: true,  date: 'Apr 12' },
      { label: 'Requirements Verified', done: true,  date: 'Apr 13' },
      { label: 'For Interview',         done: true,  date: 'Apr 14' },
      { label: 'Final Decision',        done: false  },
    ],
  },
  'APP-2026-001': {
    id: 'APP-2026-001',
    name: 'Pedro Garcia',
    position: 'Server',
    outlet: 'Maria Clara Restaurant',
    status: 'Under Review',
    submittedDate: 'April 8, 2026',
    timeline: [
      { label: 'Application Submitted', done: true,  date: 'Apr 8'  },
      { label: 'Under Review',          done: true,  date: 'Apr 11' },
      { label: 'Requirements Verified', done: false },
      { label: 'For Interview',         done: false },
      { label: 'Final Decision',        done: false },
    ],
  },
};

// ─── Inbox Messages ───────────────────────────────────────────────────────────
const INBOX_MESSAGES = [
  {
    id: 1,
    from: 'System',
    fromColor: '#6B7280',
    fromBg: '#F9FAFB',
    icon: Bell,
    subject: 'Application ID Assigned',
    body: 'Your Applicant ID is APP-2026-906. Use this to track your application status at any time.',
    time: 'Apr 10, 2026 · 09:15 AM',
    read: false,
    tag: 'System',
    tagColor: '#6B7280',
    tagBg: '#F3F4F6',
  },
  {
    id: 2,
    from: 'HR Department',
    fromColor: '#059669',
    fromBg: '#ECFDF5',
    icon: Calendar,
    subject: 'Interview Schedule — Café Buenaventura',
    body: 'Congratulations! You have been shortlisted for an interview. Please report to Café Buenaventura on April 18, 2026 at 10:00 AM. Bring 2 valid IDs and your resume.',
    time: 'Apr 14, 2026 · 02:30 PM',
    read: false,
    tag: 'HR',
    tagColor: '#065F46',
    tagBg: '#ECFDF5',
  },
  {
    id: 3,
    from: 'Management',
    fromColor: '#7C3AED',
    fromBg: '#F5F3FF',
    icon: Star,
    subject: 'Interview Result — Final Decision Pending',
    body: 'Your interview has been completed. The General Manager is reviewing your evaluation. You will receive a final decision within 3–5 business days.',
    time: 'Apr 18, 2026 · 05:00 PM',
    read: true,
    tag: 'Management',
    tagColor: '#5B21B6',
    tagBg: '#EDE9FE',
  },
];

// ─── Status Timeline ──────────────────────────────────────────────────────────
function StatusTimeline({
  steps,
}: {
  steps: { label: string; done: boolean; date?: string }[];
}) {
  return (
    <div className="relative">
      {/* Vertical line */}
      <div className="absolute left-[15px] top-4 bottom-4 w-px bg-gray-100" />
      <div className="space-y-0">
        {steps.map((s, i) => {
          const isLast = i === steps.length - 1;
          const isCurrent = s.done && (!steps[i + 1]?.done);
          return (
            <div key={i} className="flex items-start gap-3 py-2.5">
              {/* Node */}
              <div
                className="w-[30px] h-[30px] rounded-full flex items-center justify-center shrink-0 border-2 z-10 transition-all"
                style={{
                  background: s.done ? PRIMARY : '#F9FAFB',
                  borderColor: s.done ? PRIMARY : '#E5E7EB',
                }}
              >
                {s.done ? (
                  <CheckCircle2 className="w-4 h-4 text-white" />
                ) : (
                  <div className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                )}
              </div>

              {/* Label */}
              <div className={`flex-1 pt-1 ${!s.done ? 'opacity-40' : ''}`}>
                <div className="flex items-center gap-2 flex-wrap">
                  <p
                    className={`${isCurrent ? 'font-bold' : 'font-medium'}`}
                    style={{
                      fontSize: '13px',
                      color: isCurrent ? PRIMARY : s.done ? '#111827' : '#9CA3AF',
                    }}
                  >
                    {s.label}
                  </p>
                  {isCurrent && (
                    <span
                      className="px-2 py-0.5 rounded-full text-white"
                      style={{ background: PRIMARY, fontSize: '9px', fontWeight: 700 }}
                    >
                      CURRENT
                    </span>
                  )}
                </div>
                {s.date && (
                  <p className="text-gray-400 mt-0.5" style={{ fontSize: '10px' }}>{s.date}</p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Applicant Portal Page ────────────────────────────────────────────────────
export function ApplicantPortal() {
  const [searchId, setSearchId] = useState('');
  const [trackedApp, setTrackedApp] = useState<typeof MOCK_APPLICATIONS[string] | null>(
    MOCK_APPLICATIONS['APP-2026-906']
  );
  const [notFound, setNotFound] = useState(false);
  const [inbox, setInbox] = useState(INBOX_MESSAGES);
  const [activeMsg, setActiveMsg] = useState<number | null>(1);

  const handleTrack = () => {
    const id = searchId.trim().toUpperCase();
    const found = MOCK_APPLICATIONS[id];
    if (found) {
      setTrackedApp(found);
      setNotFound(false);
    } else {
      setTrackedApp(null);
      setNotFound(true);
    }
  };

  const unread = inbox.filter(m => !m.read).length;

  return (
    <div className="min-h-screen" style={{ background: '#F0F4F2' }}>
      {/* Page Header */}
      <div className="bg-white border-b border-gray-100 px-6 py-4 flex items-center gap-3">
        <Link to="/login">
        <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: PRIMARY }}>
          <Building2 className="w-5 h-5 text-white" />
        </div>
        </Link>
        <div className="flex-1">
          <p className="text-gray-900 font-bold" style={{ fontSize: '14px' }}>Buenaventura Estate</p>
          <p className="text-gray-400" style={{ fontSize: '11px' }}>Applicant Self-Service Portal</p>
        </div>
        <Link
          to="/recruitment"
          className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-white"
          style={{ background: PRIMARY, fontSize: '12px', fontWeight: 500 }}
        >
          <FileText className="w-3.5 h-3.5" /> Apply Now
        </Link>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-7 space-y-6">

        {/* ── Status Tracker ── */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h2 className="text-gray-900 mb-1" style={{ fontSize: '16px', fontWeight: 700 }}>
            Track Application Status
          </h2>
          <p className="text-gray-400 mb-4" style={{ fontSize: '12px' }}>
            Enter your Applicant ID to view your current status and timeline.
          </p>

          {/* Search bar */}
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                value={searchId}
                onChange={e => setSearchId(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && handleTrack()}
                placeholder="Track application status using ID  (e.g. APP-2026-906)"
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-[#359A6F] focus:ring-2 focus:ring-[#359A6F]/10 bg-gray-50 text-gray-800"
                style={{ fontSize: '13px' }}
              />
            </div>
            <button
              onClick={handleTrack}
              className="px-5 py-3 rounded-xl text-white font-semibold hover:opacity-90 transition-opacity"
              style={{ background: PRIMARY, fontSize: '13px' }}
            >
              Track
            </button>
          </div>

          {notFound && (
            <div className="mt-3 flex items-center gap-2 p-3 rounded-xl bg-red-50 border border-red-100">
              <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
              <p className="text-red-700" style={{ fontSize: '12px' }}>
                No application found with ID <span className="font-mono font-bold">{searchId}</span>.
                Try <span className="font-mono font-bold">APP-2026-906</span> or <span className="font-mono font-bold">APP-2026-001</span>.
              </p>
            </div>
          )}
        </div>

        {/* ── Application Status Card ── */}
        {trackedApp && (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
            {/* Header stripe */}
            <div className="px-6 pt-5 pb-4 border-b border-gray-50">
              <div className="flex items-start justify-between gap-4 flex-wrap">
                <div>
                  <p className="text-gray-400 uppercase tracking-widest" style={{ fontSize: '9px', fontWeight: 700 }}>Applicant ID</p>
                  <p className="font-black mt-0.5" style={{ fontSize: '20px', color: PRIMARY }}>{trackedApp.id}</p>
                </div>
                <StatusBadge status={trackedApp.status} size="lg" />
              </div>
              <div className="mt-3 grid grid-cols-2 sm:grid-cols-3 gap-3">
                {[
                  { label: 'Applicant',  value: trackedApp.name },
                  { label: 'Position',   value: trackedApp.position },
                  { label: 'Outlet',     value: trackedApp.outlet },
                  { label: 'Submitted',  value: trackedApp.submittedDate },
                ].map(f => (
                  <div key={f.label}>
                    <p className="text-gray-400" style={{ fontSize: '9px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{f.label}</p>
                    <p className="text-gray-700 font-medium mt-0.5" style={{ fontSize: '12px' }}>{f.value}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Timeline */}
            <div className="px-6 py-5">
              <p className="text-gray-700 mb-4" style={{ fontSize: '13px', fontWeight: 600 }}>
                View Application Status
              </p>
              <StatusTimeline steps={trackedApp.timeline} />
            </div>

            {/* Tip */}
            <div className="mx-6 mb-5 p-3 rounded-xl flex items-start gap-2" style={{ background: '#EBF5F0' }}>
              <Info className="w-3.5 h-3.5 mt-0.5 shrink-0" style={{ color: PRIMARY }} />
              <p style={{ fontSize: '11px', color: '#065F46' }}>
                You will receive email and inbox notifications at each stage of the review process.
              </p>
            </div>
          </div>
        )}

        {/* ── Notifications & Messages ── */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-50 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <h2 className="text-gray-900" style={{ fontSize: '15px', fontWeight: 700 }}>
                Notifications & Messages
              </h2>
              {unread > 0 && (
                <span className="bg-red-500 text-white rounded-full px-2 py-0.5" style={{ fontSize: '10px', fontWeight: 700 }}>
                  {unread} new
                </span>
              )}
            </div>
            <button
              onClick={() => setInbox(prev => prev.map(m => ({ ...m, read: true })))}
              className="text-[#359A6F] hover:text-[#2a7d5a] transition-colors"
              style={{ fontSize: '11px', fontWeight: 500 }}
            >
              Mark all read
            </button>
          </div>

          <div className="divide-y divide-gray-50">
            {inbox.map(msg => (
              <div
                key={msg.id}
                className={`flex gap-4 px-6 py-4 cursor-pointer transition-colors ${
                  activeMsg === msg.id ? 'bg-[#EBF5F0]/30' : msg.read ? 'bg-white hover:bg-gray-50' : 'bg-[#F8FDF9] hover:bg-[#EBF5F0]/20'
                }`}
                onClick={() => {
                  setActiveMsg(msg.id);
                  setInbox(prev => prev.map(m => m.id === msg.id ? { ...m, read: true } : m));
                }}
              >
                {/* Icon */}
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5"
                  style={{ background: msg.fromBg }}
                >
                  <msg.icon className="w-5 h-5" style={{ color: msg.fromColor }} />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className="px-2 py-0.5 rounded-full font-semibold"
                        style={{ fontSize: '9px', background: msg.tagBg, color: msg.tagColor }}
                      >
                        {msg.tag}
                      </span>
                      <p
                        className={`text-gray-900 ${msg.read ? 'font-medium' : 'font-bold'}`}
                        style={{ fontSize: '12px' }}
                      >
                        {msg.subject}
                      </p>
                    </div>
                    {!msg.read && <div className="w-2 h-2 rounded-full shrink-0" style={{ background: PRIMARY }} />}
                  </div>
                  <p
                    className={`mt-1 leading-relaxed ${activeMsg === msg.id ? 'text-gray-700' : 'text-gray-500 line-clamp-2'}`}
                    style={{ fontSize: '12px' }}
                  >
                    {msg.body}
                  </p>
                  <p className="text-gray-400 mt-1.5" style={{ fontSize: '10px' }}>{msg.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
