import { useState } from 'react';
import {
  FileText, Plus, X, Send, ChevronDown,
  CheckCircle2, Clock, XCircle, AlertTriangle, ArrowLeft, Filter,
  Calendar, Briefcase, User, MessageSquare,
} from 'lucide-react';
import { useNavigate } from 'react-router';
import { juanRequests, JUAN, JuanRequest, RequestType } from '../../data/juanData';

const PRIMARY = '#359A6F';

// ─── Request OT Overlay ────────────────────────────────────────────────────────
export function OTRequestModal({ onClose }: { onClose: () => void }) {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose}>
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-8 flex flex-col items-center text-center" onClick={e => e.stopPropagation()}>
          <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4" style={{ background:'#EBF5F0' }}>
            <CheckCircle2 className="w-8 h-8" style={{ color:PRIMARY }} />
          </div>
          <h2 className="text-gray-900" style={{ fontSize:'17px', fontWeight:700 }}>OT Request Submitted!</h2>
          <p className="text-gray-500 mt-2" style={{ fontSize:'13px' }}>Your overtime request has been sent to <span className="font-semibold text-gray-700">Cynthia Reyes</span> for approval. You'll receive a notification once it's reviewed.</p>
          <button onClick={onClose} className="mt-6 w-full text-white rounded-xl py-2.5 hover:opacity-90 transition-opacity" style={{ background:PRIMARY, fontSize:'13px', fontWeight:500 }}>
            Done
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden" onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between" style={{ background:'linear-gradient(135deg,#0D1A12,#1a3526)' }}>
          <div>
            <h2 className="text-white font-semibold" style={{ fontSize:'15px' }}>Request Overtime</h2>
            <p className="text-gray-400 mt-0.5" style={{ fontSize:'12px' }}>{JUAN.name} · {JUAN.id} · {JUAN.outlet}</p>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl text-gray-400 hover:text-white hover:bg-white/10 transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form */}
        <div className="p-5 space-y-4">
          {/* Info banner */}
          <div className="flex items-start gap-2.5 p-3 rounded-xl bg-amber-50 border border-amber-100">
            <AlertTriangle className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
            <p className="text-amber-700" style={{ fontSize:'11px' }}>OT requests must be filed <span className="font-semibold">before</span> the overtime period begins. Same-day filing requires supervisor verbal pre-approval.</p>
          </div>

          {/* OT Date */}
          <div>
            <label className="flex items-center gap-1.5 text-gray-700 mb-1.5" style={{ fontSize:'12px', fontWeight:500 }}>
              <Calendar className="w-3.5 h-3.5 text-gray-400" /> OT Date
            </label>
            <input
              type="date"
              defaultValue="2026-04-14"
              className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-gray-700 focus:outline-none focus:border-[#359A6F] focus:ring-2 focus:ring-[#359A6F]/15 transition-all"
              style={{ fontSize:'13px' }}
            />
          </div>

          {/* OT Type + Estimated Hours row */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="flex items-center gap-1.5 text-gray-700 mb-1.5" style={{ fontSize:'12px', fontWeight:500 }}>
                <Briefcase className="w-3.5 h-3.5 text-gray-400" /> OT Type
              </label>
              <select className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-gray-700 focus:outline-none focus:border-[#359A6F] transition-all" style={{ fontSize:'13px' }}>
                <option>Regular OT</option>
                <option>Holiday OT</option>
                <option>Rest Day OT</option>
                <option>Special Event OT</option>
              </select>
            </div>
            <div>
              <label className="flex items-center gap-1.5 text-gray-700 mb-1.5" style={{ fontSize:'12px', fontWeight:500 }}>
                <Clock className="w-3.5 h-3.5 text-gray-400" /> Estimated Hours
              </label>
              <select className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-gray-700 focus:outline-none focus:border-[#359A6F] transition-all" style={{ fontSize:'13px' }}>
                {[1,2,3,4,5,6,7,8].map(h => (
                  <option key={h} value={h}>{h} hour{h>1?'s':''}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Start & End time */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-gray-700 mb-1.5" style={{ fontSize:'12px', fontWeight:500 }}>OT Start Time</label>
              <input type="time" defaultValue="17:00" className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-gray-700 focus:outline-none focus:border-[#359A6F] focus:ring-2 focus:ring-[#359A6F]/15 transition-all" style={{ fontSize:'13px' }} />
            </div>
            <div>
              <label className="block text-gray-700 mb-1.5" style={{ fontSize:'12px', fontWeight:500 }}>OT End Time</label>
              <input type="time" defaultValue="20:00" className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-gray-700 focus:outline-none focus:border-[#359A6F] focus:ring-2 focus:ring-[#359A6F]/15 transition-all" style={{ fontSize:'13px' }} />
            </div>
          </div>

          {/* Reason */}
          <div>
            <label className="flex items-center gap-1.5 text-gray-700 mb-1.5" style={{ fontSize:'12px', fontWeight:500 }}>
              <MessageSquare className="w-3.5 h-3.5 text-gray-400" /> Reason for Overtime
            </label>
            <textarea
              rows={3}
              placeholder="Briefly describe why the overtime is needed (e.g., event coverage, backlog clearance, staff shortage)..."
              className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-gray-700 focus:outline-none focus:border-[#359A6F] focus:ring-2 focus:ring-[#359A6F]/15 resize-none transition-all"
              style={{ fontSize:'13px' }}
            />
          </div>

          {/* Approver info */}
          <div className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 border border-gray-100">
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-white shrink-0" style={{ background:PRIMARY, fontSize:'11px', fontWeight:700 }}>CR</div>
            <div className="flex-1 min-w-0">
              <p className="text-gray-700 font-medium" style={{ fontSize:'12px' }}>Cynthia Reyes — Café Manager</p>
              <p className="text-gray-400" style={{ fontSize:'10px' }}>Will be notified for approval</p>
            </div>
            <User className="w-3.5 h-3.5 text-gray-400" />
          </div>
        </div>

        {/* Actions */}
        <div className="px-5 pb-5 flex gap-2">
          <button onClick={onClose} className="flex-1 border border-gray-200 text-gray-600 rounded-xl py-2.5 hover:bg-gray-50 transition-colors" style={{ fontSize:'13px', fontWeight:500 }}>Cancel</button>
          <button onClick={() => setSubmitted(true)} className="flex-1 text-white rounded-xl py-2.5 flex items-center justify-center gap-2 hover:opacity-90 transition-opacity" style={{ background:PRIMARY, fontSize:'13px', fontWeight:500 }}>
            <Send className="w-3.5 h-3.5" /> Submit OT Request
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Leave Request Modal ───────────────────────────────────────────────────────
function LeaveRequestModal({ onClose }: { onClose: () => void }) {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose}>
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm p-8 flex flex-col items-center text-center" onClick={e => e.stopPropagation()}>
          <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4" style={{ background:'#EBF5F0' }}>
            <CheckCircle2 className="w-8 h-8" style={{ color:PRIMARY }} />
          </div>
          <h2 className="text-gray-900" style={{ fontSize:'17px', fontWeight:700 }}>Leave Request Submitted!</h2>
          <p className="text-gray-500 mt-2" style={{ fontSize:'13px' }}>Your request has been sent for review. You'll be notified once approved.</p>
          <button onClick={onClose} className="mt-6 w-full text-white rounded-xl py-2.5" style={{ background:PRIMARY, fontSize:'13px', fontWeight:500 }}>Done</button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md" onClick={e => e.stopPropagation()}>
        <div className="p-5 border-b border-gray-100 flex items-center justify-between">
          <div>
            <h2 className="text-gray-900 font-semibold" style={{ fontSize:'15px' }}>Submit Leave Request</h2>
            <p className="text-gray-400 mt-0.5" style={{ fontSize:'12px' }}>{JUAN.name} · {JUAN.outlet}</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-xl text-gray-400 transition-colors"><X className="w-4 h-4" /></button>
        </div>
        <div className="p-5 space-y-3.5">
          <div>
            <label className="block text-gray-700 mb-1.5" style={{ fontSize:'12px', fontWeight:500 }}>Leave Type</label>
            <select className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-gray-700 focus:outline-none focus:border-[#359A6F] transition-all" style={{ fontSize:'13px' }}>
              <option>Vacation Leave</option>
              <option>Sick Leave</option>
              <option>Emergency Leave</option>
              <option>Maternity/Paternity Leave</option>
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-gray-700 mb-1.5" style={{ fontSize:'12px', fontWeight:500 }}>From</label>
              <input type="date" defaultValue="2026-04-14" className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-gray-700 focus:outline-none focus:border-[#359A6F] transition-all" style={{ fontSize:'13px' }} />
            </div>
            <div>
              <label className="block text-gray-700 mb-1.5" style={{ fontSize:'12px', fontWeight:500 }}>To</label>
              <input type="date" defaultValue="2026-04-14" className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-gray-700 focus:outline-none focus:border-[#359A6F] transition-all" style={{ fontSize:'13px' }} />
            </div>
          </div>
          <div>
            <label className="block text-gray-700 mb-1.5" style={{ fontSize:'12px', fontWeight:500 }}>Reason</label>
            <textarea rows={3} placeholder="Briefly describe the reason..." className="w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-gray-700 focus:outline-none focus:border-[#359A6F] resize-none transition-all" style={{ fontSize:'13px' }} />
          </div>
          <div className="border-2 border-dashed border-gray-200 rounded-xl p-3.5 text-center cursor-pointer hover:border-[#359A6F]/40 transition-colors">
            <p className="text-gray-400" style={{ fontSize:'12px' }}>Attach supporting document (optional)</p>
          </div>
        </div>
        <div className="px-5 pb-5 flex gap-2">
          <button onClick={onClose} className="flex-1 border border-gray-200 text-gray-600 rounded-xl py-2.5 hover:bg-gray-50 transition-colors" style={{ fontSize:'13px', fontWeight:500 }}>Cancel</button>
          <button onClick={() => setSubmitted(true)} className="flex-1 text-white rounded-xl py-2.5 flex items-center justify-center gap-2 hover:opacity-90 transition-opacity" style={{ background:PRIMARY, fontSize:'13px', fontWeight:500 }}>
            <Send className="w-3.5 h-3.5" /> Submit Request
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Status Badge ─────────────────────────────────────────────────────────────
const statusCfg = {
  Approved: { bg:'#EBF5F0', text:'#065F46', border:'#A7F3D0', icon:CheckCircle2 },
  Pending:  { bg:'#FFF8EB', text:'#92400E', border:'#FCD34D', icon:Clock         },
  Rejected: { bg:'#FEF2F2', text:'#991B1B', border:'#FECACA', icon:XCircle       },
};
function StatusBadge({ status }: { status: 'Approved'|'Pending'|'Rejected' }) {
  const c = statusCfg[status];
  return (
    <span className="flex items-center gap-1 px-2.5 py-1 rounded-full border" style={{ fontSize:'10px', fontWeight:600, background:c.bg, color:c.text, borderColor:c.border }}>
      <c.icon className="w-3 h-3" />{status}
    </span>
  );
}

const typeBadge: Record<RequestType, string> = {
  Leave:     'bg-blue-50   text-blue-700   border-blue-100',
  Overtime:  'bg-purple-50 text-purple-700 border-purple-100',
  Undertime: 'bg-orange-50 text-orange-700 border-orange-100',
};

// ─── My Requests Page ─────────────────────────────────────────────────────────
export function MyRequests() {
  const navigate = useNavigate();
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [filterType,   setFilterType  ] = useState<string>('All');
  const [expanded,     setExpanded    ] = useState<string | null>(null);
  const [showLeave,    setShowLeave   ] = useState(false);
  const [showOT,       setShowOT      ] = useState(false);

  const filtered = juanRequests.filter(r => {
    const statusOk = filterStatus === 'All' || r.overallStatus === filterStatus;
    const typeOk   = filterType   === 'All' || r.type === filterType;
    return statusOk && typeOk;
  });

  const counts = {
    approved: juanRequests.filter(r => r.overallStatus === 'Approved').length,
    pending:  juanRequests.filter(r => r.overallStatus === 'Pending').length,
    rejected: juanRequests.filter(r => r.overallStatus === 'Rejected').length,
  };

  return (
    <div className="space-y-4 max-w-4xl mx-auto">
      {/* ── Back + Title ── */}
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/employee')} className="p-2 rounded-xl border border-gray-200 text-gray-500 hover:bg-gray-50 transition-colors">
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="text-gray-900" style={{ fontSize:'18px', fontWeight:700 }}>My Requests</h1>
            <p className="text-gray-400" style={{ fontSize:'12px' }}>
              {JUAN.name} · {JUAN.id} ·{' '}
              <span className="font-medium text-gray-600">{JUAN.outlet} - {JUAN.position}</span>
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setShowOT(true)} className="flex items-center gap-1.5 px-4 py-2 rounded-xl border border-purple-200 text-purple-700 bg-purple-50 hover:bg-purple-100 transition-colors" style={{ fontSize:'12px', fontWeight:500 }}>
            <Clock className="w-3.5 h-3.5" /> Request OT
          </button>
          <button onClick={() => setShowLeave(true)} className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-white hover:opacity-90 transition-opacity" style={{ background:PRIMARY, fontSize:'12px', fontWeight:500 }}>
            <Plus className="w-3.5 h-3.5" /> Submit Leave
          </button>
        </div>
      </div>

      {/* ── Summary Cards ── */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label:'Approved',  value:counts.approved, color:PRIMARY,    bg:'#EBF5F0', icon:CheckCircle2 },
          { label:'Pending',   value:counts.pending,  color:'#F59E0B',  bg:'#FFF8EB', icon:Clock         },
          { label:'Rejected',  value:counts.rejected, color:'#EF4444',  bg:'#FEF2F2', icon:XCircle       },
        ].map(c => (
          <div
            key={c.label}
            className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => setFilterStatus(filterStatus === c.label ? 'All' : c.label)}
            style={{ outline: filterStatus === c.label ? `2px solid ${c.color}` : 'none', outlineOffset:'2px' }}
          >
            <div className="w-9 h-9 rounded-xl flex items-center justify-center mb-2" style={{ background:c.bg }}>
              <c.icon className="w-4 h-4" style={{ color:c.color }} />
            </div>
            <p className="font-bold" style={{ fontSize:'22px', color:c.color }}>{c.value}</p>
            <p className="text-gray-500 mt-0.5" style={{ fontSize:'11px' }}>{c.label}</p>
          </div>
        ))}
      </div>

      {/* ── Filters ── */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2">
          <Filter className="w-3.5 h-3.5 text-gray-400" />
          {['All','Approved','Pending','Rejected'].map(s => (
            <button key={s} onClick={() => setFilterStatus(s)}
              className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition-all ${filterStatus === s ? 'border-[#359A6F] bg-[#EBF5F0] text-[#359A6F]' : 'border-gray-200 text-gray-500 hover:bg-gray-50'}`}>
              {s}
            </button>
          ))}
        </div>
        <div className="w-px h-4 bg-gray-200" />
        <div className="flex items-center gap-2">
          {['All','Leave','Overtime','Undertime'].map(t => (
            <button key={t} onClick={() => setFilterType(t)}
              className={`px-3 py-1.5 rounded-lg border text-xs font-medium transition-all ${filterType === t ? 'border-purple-300 bg-purple-50 text-purple-700' : 'border-gray-200 text-gray-500 hover:bg-gray-50'}`}>
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* ── Request List ── */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-50 flex items-center justify-between">
          <div>
            <h2 className="text-gray-800" style={{ fontSize:'14px', fontWeight:600 }}>Request History</h2>
            <p className="text-gray-400 mt-0.5" style={{ fontSize:'11px' }}>Showing {filtered.length} of {juanRequests.length} requests · requester_id: {JUAN.id}</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px]" style={{ fontSize:'12px' }}>
            <thead>
              <tr className="border-b border-gray-50">
                {['Request ID','Type','Sub-type','Period','Date Filed','Approver','Status',''].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-gray-400 uppercase tracking-wide" style={{ fontSize:'9px', fontWeight:600 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map(r => (
                <>
                  <tr
                    key={r.id}
                    className="hover:bg-gray-50/60 transition-colors cursor-pointer"
                    onClick={() => setExpanded(expanded === r.id ? null : r.id)}
                  >
                    <td className="px-4 py-3.5">
                      <span className="text-gray-600 font-mono" style={{ fontSize:'11px' }}>{r.id}</span>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className={`px-2 py-0.5 rounded-full border ${typeBadge[r.type]}`} style={{ fontSize:'10px', fontWeight:600 }}>{r.type}</span>
                    </td>
                    <td className="px-4 py-3.5 text-gray-700 font-medium">{r.subType}</td>
                    <td className="px-4 py-3.5 text-gray-500">{r.period}</td>
                    <td className="px-4 py-3.5 text-gray-400">{r.dateSubmitted}</td>
                    <td className="px-4 py-3.5">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full flex items-center justify-center text-white shrink-0" style={{ background:PRIMARY, fontSize:'9px', fontWeight:700 }}>
                          {r.approverName.split(' ').map(n=>n[0]).join('').slice(0,2)}
                        </div>
                        <span className="text-gray-600" style={{ fontSize:'11px' }}>{r.approverName}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3.5"><StatusBadge status={r.overallStatus} /></td>
                    <td className="px-4 py-3.5">
                      <ChevronDown className={`w-3.5 h-3.5 text-gray-400 transition-transform ${expanded === r.id ? 'rotate-180' : ''}`} />
                    </td>
                  </tr>

                  {/* Expanded Detail Row */}
                  {expanded === r.id && (
                    <tr key={r.id+'-exp'}>
                      <td colSpan={8} className="px-6 py-4 bg-[#F8FAFB]">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {/* Left: reason + remarks */}
                          <div className="space-y-3">
                            <div>
                              <p className="text-gray-400 uppercase tracking-wide mb-1" style={{ fontSize:'9px', fontWeight:600 }}>Reason</p>
                              <p className="text-gray-700 leading-relaxed" style={{ fontSize:'12px' }}>{r.reason}</p>
                            </div>
                            <div>
                              <p className="text-gray-400 uppercase tracking-wide mb-1" style={{ fontSize:'9px', fontWeight:600 }}>Duration / Period</p>
                              <p className="text-gray-700 font-medium" style={{ fontSize:'12px' }}>{r.daysOrHours} · {r.period}</p>
                            </div>
                            {r.remarks && (
                              <div className="p-3 rounded-xl" style={{ background: r.overallStatus === 'Rejected' ? '#FEF2F2' : '#EBF5F0' }}>
                                <p className="text-gray-400 mb-0.5" style={{ fontSize:'9px', fontWeight:600, textTransform:'uppercase' }}>Approver Remarks</p>
                                <p style={{ fontSize:'12px', color: r.overallStatus === 'Rejected' ? '#991B1B' : '#065F46', fontWeight:500 }}>"{r.remarks}"</p>
                              </div>
                            )}
                          </div>
                          {/* Right: approval chain */}
                          <div>
                            <p className="text-gray-400 uppercase tracking-wide mb-2" style={{ fontSize:'9px', fontWeight:600 }}>Approval Chain</p>
                            <div className="space-y-2">
                              {[
                                { level:'Supervisor',      name:'Cynthia Reyes', status:r.supervisorStatus },
                                { level:'HR Officer',      name:'Ana Reyes',     status:r.hrStatus         },
                                { level:'General Manager', name:'Carlos Mendoza',status:r.gmStatus          },
                              ].map(step => (
                                <div key={step.level} className="flex items-center gap-3 p-2 rounded-lg bg-white border border-gray-100">
                                  <div className={`w-6 h-6 rounded-full flex items-center justify-center text-white shrink-0`}
                                       style={{ background: step.status === 'Approved' ? PRIMARY : step.status === 'Rejected' ? '#EF4444' : step.status === 'N/A' ? '#E5E7EB' : '#F59E0B', fontSize:'9px', fontWeight:700 }}>
                                    {step.status === 'Approved' ? '✓' : step.status === 'Rejected' ? '✕' : step.status === 'N/A' ? '–' : '…'}
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <p className="text-gray-700 font-medium" style={{ fontSize:'11px' }}>{step.level}</p>
                                    <p className="text-gray-400" style={{ fontSize:'10px' }}>{step.name}</p>
                                  </div>
                                  <span className={`text-xs font-semibold ${
                                    step.status === 'Approved' ? 'text-emerald-600' :
                                    step.status === 'Rejected' ? 'text-red-500' :
                                    step.status === 'N/A'      ? 'text-gray-300' : 'text-amber-600'
                                  }`}>{step.status}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </>
              ))}
            </tbody>
          </table>
        </div>

        {filtered.length === 0 && (
          <div className="py-12 text-center">
            <FileText className="w-10 h-10 text-gray-200 mx-auto mb-3" />
            <p className="text-gray-400" style={{ fontSize:'13px' }}>No requests match the selected filters</p>
          </div>
        )}
      </div>

      {/* Modals */}
      {showLeave && <LeaveRequestModal onClose={() => setShowLeave(false)} />}
      {showOT    && <OTRequestModal    onClose={() => setShowOT(false)}    />}
    </div>
  );
}