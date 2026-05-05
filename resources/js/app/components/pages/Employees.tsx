import { useState } from 'react';
import { Search, Plus, Filter, Download, Eye, Pencil, Trash2, X, ChevronLeft, ChevronRight, Building2, Mail, Phone, Calendar } from 'lucide-react';
import { employees, Employee, OutletName } from '../../data/mockData';

type FilterState = { outlet: string; department: string; type: string; status: string };

const OUTLET_SHORT: Record<OutletName, string> = {
  'Maria Clara Restaurant & Resort': 'Maria Clara R&R',
  'Café Buenaventura': 'Café Buenaventura',
  'Payag Grill': 'Payag Grill',
};

const typeBadge = (t: string) => {
  const m: Record<string, string> = {
    Regular: 'bg-emerald-50 text-emerald-700 border border-emerald-100',
    Contractual: 'bg-blue-50 text-blue-700 border border-blue-100',
    'Part-time': 'bg-violet-50 text-violet-700 border border-violet-100',
  };
  return m[t] || 'bg-gray-50 text-gray-600';
};

const statusBadge = (s: string) =>
  s === 'Active'
    ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
    : 'bg-gray-50 text-gray-500 border border-gray-100';

const deptBadge = (d: string) => {
  const m: Record<string, string> = {
    Management: 'bg-[#EBF5F0] text-[#359A6F]',
    Kitchen: 'bg-orange-50 text-orange-700',
    Service: 'bg-sky-50 text-sky-700',
    Support: 'bg-slate-50 text-slate-600',
    'Finance & Admin': 'bg-purple-50 text-purple-700',
  };
  return m[d] || 'bg-gray-50 text-gray-600';
};

const PAGE_SIZE = 12;

export function Employees() {
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState<FilterState>({ outlet: '', department: '', type: '', status: '' });
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<Employee | null>(null);
  const [showAdd, setShowAdd] = useState(false);

  const filtered = employees.filter(e => {
    const q = search.toLowerCase();
    const matchSearch = !q || e.name.toLowerCase().includes(q) || e.id.toLowerCase().includes(q) || e.position.toLowerCase().includes(q);
    const matchOutlet = !filters.outlet || e.outlet === filters.outlet;
    const matchDept = !filters.department || e.department === filters.department;
    const matchType = !filters.type || e.employmentType === filters.type;
    const matchStatus = !filters.status || e.status === filters.status;
    return matchSearch && matchOutlet && matchDept && matchType && matchStatus;
  });

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const setFilter = (k: keyof FilterState, v: string) => { setFilters(f => ({ ...f, [k]: v })); setPage(1); };
  const clearFilters = () => { setFilters({ outlet: '', department: '', type: '', status: '' }); setSearch(''); setPage(1); };
  const hasFilters = Object.values(filters).some(Boolean) || !!search;

  // Summary stats
  const totalActive = employees.filter(e => e.status === 'Active').length;
  const outletCounts = ['Maria Clara Restaurant & Resort', 'Café Buenaventura', 'Payag Grill']
    .map(o => ({ name: OUTLET_SHORT[o as OutletName], count: employees.filter(e => e.outlet === o).length }));

  return (
    <div className="space-y-4">
      {/* Stats Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-3">
        {[
          { label: 'Total Employees', val: employees.length, color: '#359A6F' },
          { label: 'Active', val: totalActive, color: '#10B981' },
          ...outletCounts.map(o => ({ label: o.name, val: o.count, color: '#5BB8A0' })),
        ].slice(0, 4).map(s => (
          <div key={s.label} className="bg-white rounded-xl border border-gray-100 shadow-sm p-3 sm:p-4">
            <p className="text-lg sm:text-xl font-bold" style={{ color: s.color }}>{s.val}</p>
            <p className="text-[11px] sm:text-xs text-gray-500 mt-0.5">{s.label}</p>
          </div>
        ))}
      </div>

      {/* Table Card */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm">
        {/* Toolbar */}
        <div className="p-3 sm:p-4 border-b border-gray-50 flex flex-col gap-3">
          <div className="flex gap-2 flex-wrap">
            {/* Search */}
            <div className="relative flex-1 min-w-40">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                value={search}
                onChange={e => { setSearch(e.target.value); setPage(1); }}
                placeholder="Search name, ID, position..."
                className="w-full pl-8 pr-3 py-2 text-xs bg-gray-50 border border-gray-100 rounded-lg focus:outline-none focus:border-[#359A6F]"
              />
            </div>
            {/* Filters */}
            <select value={filters.outlet} onChange={e => setFilter('outlet', e.target.value)} className="text-xs bg-gray-50 border border-gray-100 rounded-lg px-2 py-2 text-gray-600 focus:outline-none focus:border-[#359A6F]">
              <option value="">All Outlets</option>
              <option value="Maria Clara Restaurant & Resort">Maria Clara R&R</option>
              <option value="Café Buenaventura">Café Buenaventura</option>
              <option value="Payag Grill">Payag Grill</option>
            </select>
            <select value={filters.department} onChange={e => setFilter('department', e.target.value)} className="text-xs bg-gray-50 border border-gray-100 rounded-lg px-2 py-2 text-gray-600 focus:outline-none focus:border-[#359A6F]">
              <option value="">All Departments</option>
              {['Management','Kitchen','Service','Support','Finance & Admin'].map(d => <option key={d} value={d}>{d}</option>)}
            </select>
            <select value={filters.type} onChange={e => setFilter('type', e.target.value)} className="text-xs bg-gray-50 border border-gray-100 rounded-lg px-2 py-2 text-gray-600 focus:outline-none focus:border-[#359A6F]">
              <option value="">All Types</option>
              <option value="Regular">Regular</option>
              <option value="Contractual">Contractual</option>
              <option value="Part-time">Part-time</option>
            </select>
            <select value={filters.status} onChange={e => setFilter('status', e.target.value)} className="text-xs bg-gray-50 border border-gray-100 rounded-lg px-2 py-2 text-gray-600 focus:outline-none focus:border-[#359A6F]">
              <option value="">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
            {hasFilters && (
              <button onClick={clearFilters} className="flex items-center gap-1 text-xs text-red-500 hover:text-red-700 px-2">
                <X className="w-3 h-3" /> Clear
              </button>
            )}
          </div>
          <div className="flex gap-2 flex-wrap">
            <button className="flex items-center gap-1.5 text-xs text-gray-600 border border-gray-100 rounded-lg px-3 py-2 hover:bg-gray-50 transition-colors">
              <Download className="w-3.5 h-3.5" /> Export
            </button>
            <button
              onClick={() => setShowAdd(true)}
              className="flex items-center gap-1.5 text-xs text-white rounded-lg px-4 py-2 font-medium transition-colors"
              style={{ background: '#359A6F' }}
            >
              <Plus className="w-3.5 h-3.5" /> Add Employee
            </button>
          </div>
        </div>

        {/* Results Info */}
        <div className="px-5 py-2.5 flex items-center justify-between border-b border-gray-50">
          <p className="text-[11px] text-gray-400">Showing <span className="font-semibold text-gray-600">{paged.length}</span> of <span className="font-semibold text-gray-600">{filtered.length}</span> employees</p>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-xs min-w-[640px]">
            <thead>
              <tr className="border-b border-gray-50">
                {['Employee', 'Outlet', 'Position / Department', 'Type', 'Status', 'Join Date', 'Actions'].map(h => (
                  <th key={h} className="px-4 py-3 text-left font-medium text-gray-400 uppercase tracking-wide text-[10px] whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {paged.map(emp => (
                <tr key={emp.id} className="hover:bg-[#EBF5F0]/30 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-semibold shrink-0" style={{ background: '#EBF5F0', color: '#359A6F' }}>
                        {emp.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-800">{emp.name}</p>
                        <p className="text-gray-400">{emp.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="text-gray-600 whitespace-nowrap">{OUTLET_SHORT[emp.outlet]}</span>
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-gray-700">{emp.position}</p>
                    <span className={`px-1.5 py-0.5 rounded text-[10px] font-medium ${deptBadge(emp.department)}`}>{emp.department}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${typeBadge(emp.employmentType)}`}>{emp.employmentType}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${statusBadge(emp.status)}`}>{emp.status}</span>
                  </td>
                  <td className="px-4 py-3 text-gray-500 whitespace-nowrap">{emp.joinDate}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-1">
                      <button onClick={() => setSelected(emp)} className="p-1.5 hover:bg-[#EBF5F0] rounded-lg transition-colors text-gray-400 hover:text-[#359A6F]">
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <button className="p-1.5 hover:bg-blue-50 rounded-lg transition-colors text-gray-400 hover:text-blue-600">
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button className="p-1.5 hover:bg-red-50 rounded-lg transition-colors text-gray-400 hover:text-red-500">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-5 py-3.5 border-t border-gray-50 flex items-center justify-between">
          <p className="text-[11px] text-gray-400">Page {page} of {totalPages}</p>
          <div className="flex items-center gap-1">
            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="p-1.5 rounded-lg border border-gray-100 disabled:opacity-40 hover:bg-gray-50 transition-colors">
              <ChevronLeft className="w-3.5 h-3.5 text-gray-500" />
            </button>
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
              const pg = page <= 3 ? i + 1 : page + i - 2;
              if (pg < 1 || pg > totalPages) return null;
              return (
                <button key={pg} onClick={() => setPage(pg)} className={`w-7 h-7 text-xs rounded-lg transition-colors ${pg === page ? 'text-white font-semibold' : 'text-gray-500 hover:bg-gray-50 border border-gray-100'}`} style={pg === page ? { background: '#359A6F' } : {}}>
                  {pg}
                </button>
              );
            })}
            <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="p-1.5 rounded-lg border border-gray-100 disabled:opacity-40 hover:bg-gray-50 transition-colors">
              <ChevronRight className="w-3.5 h-3.5 text-gray-500" />
            </button>
          </div>
        </div>
      </div>

      {/* ── View Employee Modal ── */}
      {selected && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={() => setSelected(null)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md" onClick={e => e.stopPropagation()}>
            <div className="p-6 border-b border-gray-50 flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-xl font-bold" style={{ background: '#EBF5F0', color: '#359A6F' }}>
                  {selected.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                </div>
                <div>
                  <h2 className="text-gray-900 font-semibold text-base">{selected.name}</h2>
                  <p className="text-gray-500 text-xs">{selected.id} · {selected.position}</p>
                  <span className={`inline-flex mt-1 px-2 py-0.5 rounded-full text-[10px] font-semibold ${statusBadge(selected.status)}`}>{selected.status}</span>
                </div>
              </div>
              <button onClick={() => setSelected(null)} className="p-2 hover:bg-gray-50 rounded-xl text-gray-400">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 space-y-3">
              {[
                { icon: Building2, label: 'Outlet', value: selected.outlet },
                { icon: Filter, label: 'Department', value: selected.department },
                { icon: Mail, label: 'Email', value: selected.email },
                { icon: Phone, label: 'Phone', value: selected.phone },
                { icon: Calendar, label: 'Join Date', value: selected.joinDate },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                  <div className="w-8 h-8 rounded-lg bg-[#EBF5F0] flex items-center justify-center">
                    <Icon className="w-3.5 h-3.5" style={{ color: '#359A6F' }} />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-400">{label}</p>
                    <p className="text-xs text-gray-700 font-medium">{value}</p>
                  </div>
                </div>
              ))}
              <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#EBF5F0] flex items-center justify-center">
                    <span className="text-[10px] font-bold" style={{ color: '#359A6F' }}>ET</span>
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-400">Employment Type</p>
                    <p className="text-xs text-gray-700 font-medium">{selected.employmentType}</p>
                  </div>
                </div>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${typeBadge(selected.employmentType)}`}>{selected.employmentType}</span>
              </div>
            </div>
            <div className="px-6 pb-6 flex gap-2">
              <button className="flex-1 text-xs border border-gray-100 text-gray-600 rounded-xl py-2.5 hover:bg-gray-50 transition-colors font-medium">Edit</button>
              <button className="flex-1 text-xs text-white rounded-xl py-2.5 font-medium transition-colors" style={{ background: '#359A6F' }}>View Records</button>
            </div>
          </div>
        </div>
      )}

      {/* ── Add Employee Modal ── */}
      {showAdd && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={() => setShowAdd(false)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg" onClick={e => e.stopPropagation()}>
            <div className="p-6 border-b border-gray-50 flex items-center justify-between">
              <div>
                <h2 className="text-gray-900 font-semibold">Add New Employee</h2>
                <p className="text-gray-400 text-xs mt-0.5">Fill in the employee information below</p>
              </div>
              <button onClick={() => setShowAdd(false)} className="p-2 hover:bg-gray-50 rounded-xl text-gray-400"><X className="w-4 h-4" /></button>
            </div>
            <div className="p-6 space-y-3 max-h-[60vh] overflow-y-auto">
              {[
                ['First Name', 'text', 'e.g. Maria'],
                ['Last Name', 'text', 'e.g. Santos'],
                ['Email', 'email', 'e.g. maria.santos@buenaventura.ph'],
                ['Phone', 'tel', 'e.g. 09171234567'],
              ].map(([label, type, placeholder]) => (
                <div key={label as string}>
                  <label className="block text-xs font-medium text-gray-700 mb-1">{label as string}</label>
                  <input type={type as string} placeholder={placeholder as string} className="w-full text-sm border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-[#359A6F] text-gray-700" />
                </div>
              ))}
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Outlet</label>
                <select className="w-full text-sm border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-[#359A6F] text-gray-700">
                  <option value="">Select Outlet</option>
                  <option>Maria Clara Restaurant & Resort</option>
                  <option>Café Buenaventura</option>
                  <option>Payag Grill</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Position</label>
                <input type="text" placeholder="e.g. Server" className="w-full text-sm border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-[#359A6F] text-gray-700" />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Employment Type</label>
                <select className="w-full text-sm border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-[#359A6F] text-gray-700">
                  <option>Regular</option>
                  <option>Contractual</option>
                  <option>Part-time</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Join Date</label>
                <input type="date" defaultValue="2026-04-11" className="w-full text-sm border border-gray-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-[#359A6F] text-gray-700" />
              </div>
            </div>
            <div className="px-6 pb-6 flex gap-2 pt-2">
              <button onClick={() => setShowAdd(false)} className="flex-1 text-xs border border-gray-200 text-gray-600 rounded-xl py-2.5 font-medium hover:bg-gray-50">Cancel</button>
              <button className="flex-1 text-xs text-white rounded-xl py-2.5 font-medium" style={{ background: '#359A6F' }}>Save Employee</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}