import { useState } from 'react';
import {
  CreditCard, Download, X,
  CheckCheck, TrendingUp, Clock, Calendar, ArrowLeft,
} from 'lucide-react';
import { useNavigate } from 'react-router';
import { JUAN, juanPayslips, JuanPayslip } from '../../data/juanData';

const PRIMARY = '#359A6F';

// ─── Payslip Detail Modal ─────────────────────────────────────────────────────
function PayslipDetailModal({ ps, onClose }: { ps: JuanPayslip; onClose: () => void }) {
  const rows = [
    { section:'Earnings', items:[
      { label:'Basic Pay ('+ps.daysWorked+' days)',       value: ps.basicPay,      positive:true  },
      { label:'Overtime Pay ('+ps.otHours+'hrs)',          value: ps.otPay,         positive:true  },
      { label:'Gross Pay',                                value: ps.grossPay,      positive:true, bold:true },
    ]},
    { section:'Deductions', items:[
      { label:'SSS Contribution',   value: ps.sss,          positive:false },
      { label:'PhilHealth',         value: ps.philhealth,   positive:false },
      { label:'Pag-IBIG',           value: ps.pagibig,      positive:false },
      { label:'Withholding Tax',    value: ps.withholding,  positive:false },
      { label:'Total Deductions',   value: ps.totalDeductions, positive:false, bold:true },
    ]},
  ];

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden" onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
          <div>
            <h2 className="text-gray-900 font-semibold" style={{ fontSize:'15px' }}>Payslip Detail</h2>
            <p className="text-gray-400 mt-0.5" style={{ fontSize:'12px' }}>{ps.period}</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-xl text-gray-400 transition-colors">
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Employee info header */}
        <div className="px-5 py-4" style={{ background:'linear-gradient(135deg,#0D1A12,#1a3526)' }}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold shrink-0" style={{ background:PRIMARY, fontSize:'14px' }}>JD</div>
            <div>
              <p className="text-white font-semibold" style={{ fontSize:'13px' }}>{JUAN.name}</p>
              <p className="text-gray-400" style={{ fontSize:'11px' }}>{JUAN.outlet} - {JUAN.position}</p>
            </div>
            <div className="ml-auto text-right">
              <p className="text-gray-400" style={{ fontSize:'10px' }}>Released</p>
              <p className="text-white font-medium" style={{ fontSize:'11px' }}>{ps.releaseDate}</p>
            </div>
          </div>
        </div>

        {/* Pay breakdown */}
        <div className="px-5 py-4 space-y-4 max-h-[380px] overflow-y-auto">
          {rows.map(section => (
            <div key={section.section}>
              <p className="text-gray-400 uppercase tracking-widest mb-2" style={{ fontSize:'9px', fontWeight:600 }}>{section.section}</p>
              <div className="space-y-2">
                {section.items.map(item => (
                  <div key={item.label} className={`flex justify-between items-center ${item.bold ? 'pt-2 mt-1 border-t border-gray-100' : ''}`}>
                    <span className={item.bold ? 'text-gray-800 font-semibold' : 'text-gray-500'} style={{ fontSize:'12px' }}>{item.label}</span>
                    <span
                      className={item.bold ? 'font-bold' : 'font-medium'}
                      style={{
                        fontSize: item.bold ? '14px' : '12px',
                        color: item.bold
                          ? (item.positive ? PRIMARY : '#EF4444')
                          : (item.positive ? '#374151' : '#374151'),
                      }}
                    >
                      {item.value === 0 ? '₱0.00' : `₱${item.value.toLocaleString('en-PH', { minimumFractionDigits:2 })}`}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}

          {/* Net Pay */}
          <div className="rounded-2xl p-4" style={{ background:'#EBF5F0' }}>
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-600 font-medium" style={{ fontSize:'12px' }}>Net Pay</p>
                <p className="text-gray-400" style={{ fontSize:'10px' }}>After all deductions</p>
              </div>
              <p className="font-bold" style={{ fontSize:'22px', color:PRIMARY }}>
                ₱{ps.netPay.toLocaleString('en-PH', { minimumFractionDigits:2 })}
              </p>
            </div>
          </div>

          {/* Attendance summary */}
          <div className="grid grid-cols-3 gap-2">
            {[
              { label:'Days Worked',  value:ps.daysWorked, icon:Calendar },
              { label:'Regular Hrs',  value:ps.regularHours+'h', icon:Clock },
              { label:'OT Hours',     value:ps.otHours+'h', icon:TrendingUp },
            ].map(s => (
              <div key={s.label} className="bg-gray-50 rounded-xl p-2.5 text-center">
                <p className="text-gray-800 font-bold" style={{ fontSize:'14px' }}>{s.value}</p>
                <p className="text-gray-400 mt-0.5" style={{ fontSize:'9px' }}>{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="px-5 pb-5 flex gap-2">
          <button onClick={onClose} className="flex-1 border border-gray-200 text-gray-600 rounded-xl py-2.5 hover:bg-gray-50 transition-colors" style={{ fontSize:'13px', fontWeight:500 }}>Close</button>
          <button className="flex-1 text-white rounded-xl py-2.5 flex items-center justify-center gap-2 hover:opacity-90 transition-opacity" style={{ background:PRIMARY, fontSize:'13px', fontWeight:500 }}>
            <Download className="w-3.5 h-3.5" /> Download PDF
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── Payslip History Page ─────────────────────────────────────────────────────
export function PayslipHistory() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState<JuanPayslip | null>(null);

  return (
    <div className="space-y-4 max-w-4xl mx-auto">
      {/* ── Back + Title ── */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => navigate('/employee')}
          className="p-2 rounded-xl border border-gray-200 text-gray-500 hover:bg-gray-50 hover:text-gray-700 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
        </button>
        <div>
          <h1 className="text-gray-900" style={{ fontSize:'18px', fontWeight:700 }}>Payslip History</h1>
          <p className="text-gray-400" style={{ fontSize:'12px' }}>
            {JUAN.name} · {JUAN.id} · <span className="font-medium text-gray-600">{JUAN.outlet} - {JUAN.position}</span>
          </p>
        </div>
      </div>

      {/* ── Payslip List ── */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-gray-50">
          <h2 className="text-gray-800" style={{ fontSize:'14px', fontWeight:600 }}>All Payslips</h2>
          <p className="text-gray-400 mt-0.5" style={{ fontSize:'11px' }}>{juanPayslips.length} releases — click a row to preview full breakdown</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[620px]" style={{ fontSize:'12px' }}>
            <thead>
              <tr className="border-b border-gray-50">
                {['Pay Period','Days Worked','OT Hours','Gross Pay','Deductions','Net Pay','Status',''].map(h => (
                  <th key={h} className="px-4 py-3 text-left text-gray-400 uppercase tracking-wide" style={{ fontSize:'10px', fontWeight:500 }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {juanPayslips.map(ps => (
                <tr
                  key={ps.id}
                  className="hover:bg-[#EBF5F0]/20 transition-colors cursor-pointer group"
                  onClick={() => setSelected(ps)}
                >
                  <td className="px-4 py-3.5">
                    <p className="text-gray-800 font-semibold" style={{ fontSize:'12px' }}>{ps.period}</p>
                    <p className="text-gray-400" style={{ fontSize:'10px' }}>Released {ps.releaseDate}</p>
                  </td>
                  <td className="px-4 py-3.5 text-gray-600">{ps.daysWorked}d</td>
                  <td className="px-4 py-3.5">
                    <span className={ps.otHours > 0 ? 'text-purple-600 font-semibold' : 'text-gray-400'}>
                      {ps.otHours > 0 ? `+${ps.otHours}h` : '—'}
                    </span>
                  </td>
                  <td className="px-4 py-3.5 text-gray-700 font-medium">₱{ps.grossPay.toLocaleString('en-PH',{minimumFractionDigits:2})}</td>
                  <td className="px-4 py-3.5 text-red-500">−₱{ps.totalDeductions.toLocaleString('en-PH',{minimumFractionDigits:2})}</td>
                  <td className="px-4 py-3.5 font-bold" style={{ color:PRIMARY }}>₱{ps.netPay.toLocaleString('en-PH',{minimumFractionDigits:2})}</td>
                  <td className="px-4 py-3.5">
                    <span className="bg-emerald-50 text-emerald-700 border border-emerald-100 rounded-full px-2 py-0.5 flex items-center gap-1 w-fit" style={{ fontSize:'10px', fontWeight:600 }}>
                      <CheckCheck className="w-2.5 h-2.5" /> {ps.status}
                    </span>
                  </td>
                  <td className="px-4 py-3.5">
                    <button
                      onClick={e => { e.stopPropagation(); setSelected(ps); }}
                      className="p-1.5 rounded-lg border border-gray-100 text-gray-400 hover:text-[#359A6F] hover:border-[#359A6F]/30 transition-colors"
                      title="Download"
                    >
                      <Download className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {selected && <PayslipDetailModal ps={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}