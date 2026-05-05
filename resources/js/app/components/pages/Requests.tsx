import { useState } from 'react';
import { Plus, Check, X, ChevronDown, Filter, FileText, Clock, Calendar, Eye } from 'lucide-react';
import { requests, Request, RequestType, OutletName } from '../../data/mockData';
import { useRole } from '../../context/RoleContext';

type Tab = 'All' | RequestType;
type StatusFilter = 'All' | 'Pending' | 'Approved' | 'Rejected';

const OUTLET_SHORT: Record<OutletName, string> = {
  'Maria Clara Restaurant & Resort': 'Maria Clara R&R',
  'Café Buenaventura': 'Café Buenaventura',
  'Payag Grill': 'Payag Grill',
};

const overallBadge = (s: string) => {
  const m: Record<string, string> = {
    Pending: 'bg-amber-50 text-amber-700 border border-amber-200',
    Approved: 'bg-emerald-50 text-emerald-700 border border-emerald-200',
    Rejected: 'bg-red-50 text-red-700 border border-red-200',
  };
  return m[s] || 'bg-gray-50 text-gray-600';
};

const typeBadge = (t: string) => {
  const m: Record<string, string> = {
    Leave: 'bg-blue-50 text-blue-700 border border-blue-100',
    Overtime: 'bg-purple-50 text-purple-700 border border-purple-100',
    Undertime: 'bg-orange-50 text-orange-700 border border-orange-100',
  };
  return m[t] || 'bg-gray-50 text-gray-600';
};

const approvalBadge = (s: string) => {
  const m: Record<string, string> = {
    Pending: 'bg-amber-50 text-amber-600 border border-amber-100',
    Approved: 'bg-emerald-50 text-emerald-600 border border-emerald-100',
    Rejected: 'bg-red-50 text-red-600 border border-red-100',
    'N/A': 'bg-gray-50 text-gray-400 border border-gray-100',
  };
  return m[s] || 'bg-gray-50 text-gray-500';
};

// Multi-level approval steps UI
function ApprovalSteps({ req }: { req: Request }) {
  const steps = [
    { label: 'Supervisor', status: req.supervisorStatus, date: req.supervisorDate },
    { label: 'HR Officer', status: req.hrStatus, date: req.hrDate },
    { label: 'Gen. Manager', status: req.gmStatus, date: req.gmDate },
  ];
  return (
    <div className="flex items-center gap-1.5 mt-2">
      {steps.map((s, i) => (
        <div key={s.label} className="flex items-center gap-1.5">
          <div className="flex flex-col items-center">
            <div className={`w-5 h-5 rounded-full flex items-center justify-center text-[8px] font-bold ${
              s.status === 'Approved' ? 'bg-emerald-500 text-white' :
              s.status === 'Rejected' ? 'bg-red-500 text-white' :
              s.status === 'Pending' ? 'bg-amber-400 text-white' :
              'bg-gray-100 text-gray-400'
            }`}>
              {s.status === 'Approved' ? '✓' : s.status === 'Rejected' ? '✕' : s.status === 'Pending' ? '…' : '—'}
            </div>
            <span className="text-[8px] text-gray-400 mt-0.5 whitespace-nowrap">{s.label}</span>
          </div>
          {i < steps.length - 1 && (
            <div className={`w-8 h-0.5 mb-3 ${s.status === 'Approved' ? 'bg-emerald-400' : 'bg-gray-100'}`} />
          )}
        </div>
      ))}
    </div>
  );
}

// New Request Modal
function NewRequestModal({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg" onClick={e => e.stopPropagation()}>
        <div className="p-6 border-b border-gray-50 flex items-center justify-between">
          <div>
            <h2 className="font-semibold text-gray-900">New Request</h2>
            <p className="text-xs text-gray-400 mt-0.5">Submit a leave, overtime, or undertime request</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-50 rounded-xl text-gray-400"><X className="w-4 h-4" /></button>
        </div>
        <div className="p-6 space-y-3 max-h-[65vh] overflow-y-auto">
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Request Type</label>
            <select className="w-full text-sm border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-[#359A6F]">
              <option>Leave</option>
              <option>Overtime</option>
              <option>Undertime</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Sub Type</label>
            <select className="w-full text-sm border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-[#359A6F]">
              <option>Vacation Leave</option>
              <option>Sick Leave</option>
              <option>Emergency Leave</option>
              <option>Maternity/Paternity Leave</option>
            </select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Date From</label>
              <input type="date" defaultValue="2026-04-11" className="w-full text-sm border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-[#359A6F]" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Date To</label>
              <input type="date" defaultValue="2026-04-11" className="w-full text-sm border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-[#359A6F]" />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Reason</label>
            <textarea rows={3} placeholder="Provide a brief reason for this request..." className="w-full text-sm border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-[#359A6F] resize-none" />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1">Supporting Documents</label>
            <div className="border-2 border-dashed border-gray-200 rounded-xl p-6 text-center">
              <p className="text-xs text-gray-400">Drag & drop or <span className="text-[#359A6F] font-medium cursor-pointer">browse files</span></p>
              <p className="text-[10px] text-gray-300 mt-1">PDF, JPG, PNG up to 5MB</p>
            </div>
          </div>
        </div>
        <div className="px-6 pb-6 pt-2 flex gap-2">
          <button onClick={onClose} className="flex-1 text-xs border border-gray-200 text-gray-600 rounded-xl py-2.5 font-medium hover:bg-gray-50">Cancel</button>
          <button className="flex-1 text-xs text-white rounded-xl py-2.5 font-medium" style={{ background: '#359A6F' }}>Submit Request</button>
        </div>
      </div>
    </div>
  );
}

// Request Detail Modal
function RequestDetailModal({ req, onClose }: { req: Request; onClose: () => void }) {
  const { role } = useRole();
  const canApproveSupervisor = role === 'Supervisor' && req.supervisorStatus === 'Pending';
  const canApproveHR = role === 'HR Admin' && req.supervisorStatus === 'Approved' && req.hrStatus === 'Pending';
  const canApproveGM = role === 'General Manager' && req.hrStatus === 'Approved' && req.gmStatus === 'Pending';
  const canAct = canApproveSupervisor || canApproveHR || canApproveGM;

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md" onClick={e => e.stopPropagation()}>
        <div className="p-6 border-b border-gray-50 flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${typeBadge(req.type)}`}>{req.type} · {req.subType}</span>
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${overallBadge(req.overallStatus)}`}>{req.overallStatus}</span>
            </div>
            <p className="text-gray-400 text-[10px]">{req.id} · Filed {req.submittedDate}</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-50 rounded-xl text-gray-400"><X className="w-4 h-4" /></button>
        </div>
        <div className="p-6 space-y-4">
          {/* Employee */}
          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
            <div className="w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold" style={{ background: '#EBF5F0', color: '#359A6F' }}>
              {req.employeeName.split(' ').map(n => n[0]).join('').slice(0,2)}
            </div>
            <div>
              <p className="text-sm font-semibold text-gray-800">{req.employeeName}</p>
              <p className="text-[11px] text-gray-400">{req.employeeId} · {OUTLET_SHORT[req.outlet]}</p>
            </div>
          </div>
          {/* Details */}
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="p-2.5 bg-gray-50 rounded-lg">
              <p className="text-gray-400 text-[10px]">From</p>
              <p className="font-medium text-gray-700">{req.dateFrom}</p>
            </div>
            <div className="p-2.5 bg-gray-50 rounded-lg">
              <p className="text-gray-400 text-[10px]">To</p>
              <p className="font-medium text-gray-700">{req.dateTo}</p>
            </div>
            {req.days && <div className="p-2.5 bg-gray-50 rounded-lg">
              <p className="text-gray-400 text-[10px]">Days</p>
              <p className="font-medium text-gray-700">{req.days} day{req.days > 1 ? 's' : ''}</p>
            </div>}
            {req.hours && <div className="p-2.5 bg-gray-50 rounded-lg">
              <p className="text-gray-400 text-[10px]">Hours</p>
              <p className="font-medium text-gray-700">{req.hours}h</p>
            </div>}
          </div>
          {/* Reason */}
          <div className="p-3 bg-gray-50 rounded-xl">
            <p className="text-[10px] text-gray-400 mb-1">Reason</p>
            <p className="text-xs text-gray-700">{req.reason}</p>
          </div>
          {/* Approval Flow */}
          <div className="p-3 bg-gray-50 rounded-xl">
            <p className="text-[10px] text-gray-400 mb-2 font-medium uppercase tracking-wider">Approval Workflow</p>
            <div className="space-y-2">
              {[
                { label: 'Supervisor', status: req.supervisorStatus, date: req.supervisorDate },
                { label: 'HR Officer', status: req.hrStatus, date: req.hrDate },
                { label: 'General Manager', status: req.gmStatus, date: req.gmDate },
              ].map((step, i) => (
                <div key={step.label} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${
                      step.status === 'Approved' ? 'bg-emerald-500' :
                      step.status === 'Rejected' ? 'bg-red-500' :
                      step.status === 'Pending' ? 'bg-amber-400' : 'bg-gray-200'
                    }`} />
                    <span className="text-xs text-gray-600">{i + 1}. {step.label}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${approvalBadge(step.status)}`}>{step.status}</span>
                    {step.date && <span className="text-[10px] text-gray-400">{step.date}</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        {canAct && (
          <div className="px-6 pb-6 flex gap-2">
            <button className="flex-1 text-xs text-red-600 border border-red-200 bg-red-50 rounded-xl py-2.5 font-medium hover:bg-red-100 transition-colors flex items-center justify-center gap-1.5">
              <X className="w-3.5 h-3.5" /> Reject
            </button>
            <button className="flex-1 text-xs text-white rounded-xl py-2.5 font-medium transition-colors flex items-center justify-center gap-1.5" style={{ background: '#359A6F' }}>
              <Check className="w-3.5 h-3.5" /> Approve
            </button>
          </div>
        )}
        {!canAct && (
          <div className="px-6 pb-6">
            <button onClick={onClose} className="w-full text-xs border border-gray-200 text-gray-600 rounded-xl py-2.5 font-medium hover:bg-gray-50">Close</button>
          </div>
        )}
      </div>
    </div>
  );
}

export function Requests() {
  const { role } = useRole();
  const [tab, setTab] = useState<Tab>('All');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('All');
  const [outletFilter, setOutletFilter] = useState('');
  const [showNew, setShowNew] = useState(false);
  const [selected, setSelected] = useState<Request | null>(null);

  const filtered = requests.filter(r => {
    const mTab = tab === 'All' || r.type === tab;
    const mStatus = statusFilter === 'All' || r.overallStatus === statusFilter;
    const mOutlet = !outletFilter || r.outlet === outletFilter;
    return mTab && mStatus && mOutlet;
  });

  // Summary counts
  const pending = requests.filter(r => r.overallStatus === 'Pending').length;
  const approved = requests.filter(r => r.overallStatus === 'Approved').length;
  const rejected = requests.filter(r => r.overallStatus === 'Rejected').length;

  // Role-based "My Actions Needed"
  const needsAction = requests.filter(r => {
    if (role === 'Supervisor') return r.supervisorStatus === 'Pending';
    if (role === 'HR Admin') return r.supervisorStatus === 'Approved' && r.hrStatus === 'Pending';
    if (role === 'General Manager') return r.hrStatus === 'Approved' && r.gmStatus === 'Pending';
    return false;
  });

  const TABS: Tab[] = ['All', 'Leave', 'Overtime', 'Undertime'];

  return (
    <div className="space-y-4">
      {/* Summary */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3">
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-3 sm:p-4">
          <p className="text-xl sm:text-2xl font-bold text-gray-900">{requests.length}</p>
          <p className="text-[11px] sm:text-xs text-gray-500 mt-0.5">Total Requests</p>
        </div>
        <div className="bg-amber-50 rounded-xl border border-amber-100 shadow-sm p-3 sm:p-4">
          <p className="text-xl sm:text-2xl font-bold text-amber-700">{pending}</p>
          <p className="text-[11px] sm:text-xs text-amber-600 mt-0.5">Pending</p>
        </div>
        <div className="bg-emerald-50 rounded-xl border border-emerald-100 shadow-sm p-3 sm:p-4">
          <p className="text-xl sm:text-2xl font-bold text-emerald-700">{approved}</p>
          <p className="text-[11px] sm:text-xs text-emerald-600 mt-0.5">Approved</p>
        </div>
        <div className="bg-red-50 rounded-xl border border-red-100 shadow-sm p-3 sm:p-4">
          <p className="text-xl sm:text-2xl font-bold text-red-700">{rejected}</p>
          <p className="text-[11px] sm:text-xs text-red-600 mt-0.5">Rejected</p>
        </div>
      </div>

      {/* Needs action alert */}
      {needsAction.length > 0 && (
        <div className="bg-[#EBF5F0] border border-[#359A6F]/20 rounded-xl p-3 sm:p-4 flex items-center gap-3">
          <div className="w-8 h-8 bg-[#359A6F] rounded-full flex items-center justify-center text-white text-sm font-bold shrink-0">{needsAction.length}</div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold" style={{ color: '#359A6F' }}>Action Required</p>
            <p className="text-xs text-gray-600 truncate">You have {needsAction.length} request{needsAction.length > 1 ? 's' : ''} pending your approval as <strong>{role}</strong>.</p>
          </div>
          <button onClick={() => setStatusFilter('Pending')} className="shrink-0 text-xs font-medium px-3 py-1.5 rounded-lg text-white" style={{ background: '#359A6F' }}>View</button>
        </div>
      )}

      {/* Table card */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
        {/* Toolbar */}
        <div className="p-3 sm:p-4 border-b border-gray-50 flex flex-wrap items-center gap-2 sm:gap-3">
          {/* Tabs */}
          <div className="flex border border-gray-100 rounded-xl overflow-hidden">
            {TABS.map(t => (
              <button key={t} onClick={() => setTab(t)} className={`px-2.5 sm:px-4 py-2 text-xs font-medium transition-colors ${tab === t ? 'text-white' : 'text-gray-500 hover:bg-gray-50'}`} style={tab === t ? { background: '#359A6F' } : {}}>
                {t}
                <span className={`ml-1 sm:ml-1.5 px-1.5 py-0.5 rounded-full text-[9px] ${tab === t ? 'bg-white/20 text-white' : 'bg-gray-100 text-gray-500'}`}>
                  {t === 'All' ? requests.length : requests.filter(r => r.type === t).length}
                </span>
              </button>
            ))}
          </div>

          {/* Filters */}
          <div className="flex gap-2 flex-wrap">
            <select value={statusFilter} onChange={e => setStatusFilter(e.target.value as StatusFilter)} className="text-xs bg-gray-50 border border-gray-100 rounded-lg px-2 py-2 focus:outline-none focus:border-[#359A6F]">
              <option value="All">All Status</option>
              <option value="Pending">Pending</option>
              <option value="Approved">Approved</option>
              <option value="Rejected">Rejected</option>
            </select>
            <select value={outletFilter} onChange={e => setOutletFilter(e.target.value)} className="text-xs bg-gray-50 border border-gray-100 rounded-lg px-2 py-2 focus:outline-none focus:border-[#359A6F]">
              <option value="">All Outlets</option>
              <option value="Maria Clara Restaurant & Resort">Maria Clara R&R</option>
              <option value="Café Buenaventura">Café Buenaventura</option>
              <option value="Payag Grill">Payag Grill</option>
            </select>
          </div>

          <div className="ml-auto">
            <button onClick={() => setShowNew(true)} className="flex items-center gap-1.5 text-xs text-white rounded-lg px-3 sm:px-4 py-2 font-medium" style={{ background: '#359A6F' }}>
              <Plus className="w-3.5 h-3.5" /> <span className="hidden sm:inline">New Request</span><span className="sm:hidden">New</span>
            </button>
          </div>
        </div>

        {/* Request cards list */}
        <div className="divide-y divide-gray-50">
          {filtered.length === 0 && (
            <div className="py-16 text-center">
              <FileText className="w-8 h-8 text-gray-200 mx-auto mb-2" />
              <p className="text-sm text-gray-400">No requests found.</p>
            </div>
          )}
          {filtered.map(req => {
            const canAct = (role === 'Supervisor' && req.supervisorStatus === 'Pending') ||
              (role === 'HR Admin' && req.supervisorStatus === 'Approved' && req.hrStatus === 'Pending') ||
              (role === 'General Manager' && req.hrStatus === 'Approved' && req.gmStatus === 'Pending');
            return (
              <div key={req.id} className="p-3 sm:p-4 hover:bg-gray-50/50 transition-colors">
                <div className="flex items-start gap-3">
                  {/* Avatar */}
                  <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center text-xs font-semibold shrink-0 mt-0.5" style={{ background: '#EBF5F0', color: '#359A6F' }}>
                    {req.employeeName.split(' ').map(n => n[0]).join('').slice(0,2)}
                  </div>
                  {/* Main info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center flex-wrap gap-1.5 sm:gap-2 mb-1">
                        <p className="text-xs sm:text-sm font-semibold text-gray-800">{req.employeeName}</p>
                        <span className="text-[10px] text-gray-400 hidden sm:inline">{req.employeeId}</span>
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${typeBadge(req.type)}`}>{req.type} · {req.subType}</span>
                      </div>
                      <div className="flex flex-col items-end gap-1.5 shrink-0">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${overallBadge(req.overallStatus)}`}>{req.overallStatus}</span>
                      </div>
                    </div>
                    <p className="text-xs text-gray-500 mb-1.5 line-clamp-1">{req.reason}</p>
                    <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-[10px] sm:text-[11px] text-gray-400">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        <span>{req.dateFrom}{req.dateTo !== req.dateFrom ? ` → ${req.dateTo}` : ''}</span>
                        {req.days && <span className="font-medium text-gray-600">({req.days}d)</span>}
                        {req.hours && <span className="font-medium text-gray-600">({req.hours}h)</span>}
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        <span>Filed: {req.submittedDate}</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between mt-1">
                      <ApprovalSteps req={req} />
                      <div className="flex items-center gap-1">
                        <button onClick={() => setSelected(req)} className="p-1.5 hover:bg-gray-100 rounded-lg text-gray-400 hover:text-gray-600 transition-colors">
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        {canAct && (
                          <>
                            <button onClick={() => setSelected(req)} className="flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-medium text-red-600 bg-red-50 hover:bg-red-100 transition-colors border border-red-100">
                              <X className="w-3 h-3" /> <span className="hidden sm:inline">Reject</span>
                            </button>
                            <button onClick={() => setSelected(req)} className="flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-medium text-white transition-colors" style={{ background: '#359A6F' }}>
                              <Check className="w-3 h-3" /> <span className="hidden sm:inline">Approve</span>
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
        <div className="px-4 sm:px-5 py-3 border-t border-gray-50">
          <p className="text-[11px] text-gray-400">Showing {filtered.length} of {requests.length} requests</p>
        </div>
      </div>

      {showNew && <NewRequestModal onClose={() => setShowNew(false)} />}
      {selected && <RequestDetailModal req={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}