import { NavLink, useLocation, useNavigate } from 'react-router';
import {
  LayoutDashboard, Users, Clock, FileText, Star,
  LogOut, Building2, X, Utensils, Waves, Flame, Coffee,
  User, ChevronRight, LayoutGrid,
  ClipboardList, Scale, Award, UserPlus, Briefcase, Globe,
} from 'lucide-react';
import { useRole, UserRole } from '../context/RoleContext';
import { useAuth } from '../context/AuthContext';
import { useSidebar } from '../context/SidebarContext';

// ─── Navigation Config ────────────────────────────────────────────────────────
const ADMIN_NAV = [
  { path:'/',               label:'Global Dashboard', icon:LayoutDashboard, roles:['HR Admin','General Manager','Supervisor'] },
  { path:'/employees',      label:'Employees',         icon:Users,           roles:['HR Admin','General Manager'] },
  { path:'/attendance',     label:'Attendance',         icon:Clock,           roles:['HR Admin','General Manager','Supervisor'] },
  { path:'/requests',       label:'Requests',           icon:FileText,        roles:['HR Admin','General Manager','Supervisor'] },
  { path:'/performance',    label:'Performance',        icon:Star,            roles:['HR Admin','General Manager','Supervisor'] },
  { path:'/payroll',        label:'Payroll',            icon:LayoutGrid,      roles:['HR Admin','General Manager'] },
  { path:'/hr-documents',   label:'HR Documents',       icon:Scale,           roles:['HR Admin','General Manager'] },
  { path:'/system-settings',label:'System Settings',    icon:ClipboardList,   roles:['HR Admin'] },
];

const ATS_NAV = [
  { path:'/ats',        label:'ATS Pipeline',    icon:UserPlus, roles:['HR Admin','General Manager'] },
  { path:'/ats/manager',label:'Interview Eval.', icon:Briefcase,roles:['HR Admin','General Manager'] },
];

// RECRUITMENT_NAV removed — public entry points relocated to Login/Sign Up UI
const RECRUITMENT_NAV = [
  { path:'/recruitment',      label:'Job Application',  icon:FileText  },
  { path:'/applicant-portal', label:'Applicant Portal', icon:Globe     },
];

const EMPLOYEE_NAV = [
  { path:'/employee',                  label:'My Portal',         icon:User          },
  { path:'/employee/digital-requests', label:'Digital Requests',  icon:FileText      },
  { path:'/employee/requests',         label:'My Requests',       icon:ClipboardList },
  { path:'/employee/attendance',       label:'My Attendance',     icon:Clock         },
];

const EMPLOYEE_HR_NAV = [
  { path:'/employee/dtr',          label:'DTR Form',     icon:ClipboardList },
  { path:'/employee/saln',         label:'SALN',          icon:Scale         },
  { path:'/employee/certificates', label:'Certificates',  icon:Award         },
  { path:'/employee/pds',          label:'PDS Module',    icon:FileText      },
];

const OUTLET_NAV = [
  { path:'/outlets/maria-clara', label:'Maria Clara',      icon:Utensils, color:'#359A6F', bg:'rgba(53,154,111,0.18)'   },
  { path:'/outlets/pool',        label:'The Pool',          icon:Waves,    color:'#3B82F6', bg:'rgba(59,130,246,0.15)'  },
  { path:'/outlets/payag',       label:'Payag Grill',       icon:Flame,    color:'#F97316', bg:'rgba(249,115,22,0.15)'  },
  { path:'/outlets/cafe',        label:'Café Buenaventura', icon:Coffee,   color:'#D97706', bg:'rgba(217,119,6,0.15)'   },
];

const ROLE_COLORS: Record<UserRole, string> = {
  'HR Admin':        'bg-[#359A6F]/20 text-[#5BB8A0]',
  'General Manager': 'bg-purple-500/20 text-purple-300',
  'Supervisor':      'bg-amber-500/20  text-amber-300',
  'Employee':        'bg-sky-500/20    text-sky-300',
};

const SECTION_LABEL = ({ children }: { children: React.ReactNode }) => (
  <p className="text-gray-600 uppercase tracking-widest px-3 pt-3 pb-1.5"
     style={{ fontSize:'9px', fontWeight:600, letterSpacing:'0.1em' }}>
    {children}
  </p>
);

export function Sidebar() {
  const { role }           = useRole();
  const { user, logout }   = useAuth();
  const { close }          = useSidebar();
  const location           = useLocation();
  const navigate           = useNavigate();
  const isEmployee         = role === 'Employee';

  const handleLogout = () => { logout(); navigate('/login'); };
  const handleClick  = () => close();

  function NavItem({ path, label, icon: Icon, color }: {
    path: string; label: string; icon: React.ElementType; color?: string;
  }) {
    const isActive =
      path === '/' ? location.pathname === '/'
      : path === '/employee' ? location.pathname === '/employee'
      : location.pathname.startsWith(path);

    return (
      <NavLink
        to={path}
        onClick={handleClick}
        className={`
          flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-150
          ${isActive
            ? 'bg-[#359A6F] text-white shadow-lg shadow-[#359A6F]/25'
            : 'text-gray-400 hover:bg-white/5 hover:text-gray-200'}
        `}
      >
        <Icon className="w-4 h-4 shrink-0" style={!isActive && color ? { color } : {}} />
        <span style={{ fontSize:'13px', fontWeight: isActive ? 600 : 400 }}>
          {label}
        </span>
        {isActive && <div className="ml-auto w-1 h-4 bg-white/40 rounded-full" />}
      </NavLink>
    );
  }

  return (
    <div className="w-64 bg-[#0D1A12] flex flex-col h-full shrink-0 overflow-y-auto">

      {/* ── Brand ── */}
      <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <a href="">
          <div className="w-9 h-9 bg-[#359A6F] rounded-xl flex items-center justify-center shadow-lg shrink-0">
            <Building2 style={{ width:18, height:18 }} className="text-white" />
          </div>
          </a>
          <div>
            <p className="text-white leading-tight" style={{ fontSize:'13px', fontWeight:700, letterSpacing:'-0.01em' }}>
              Buenaventura
            </p>
            <p style={{ color:'#5BB8A0', fontSize:'10px', fontWeight:500 }}>
              Estate HRIS · DSS
            </p>
          </div>
        </div>
        <button onClick={close} className="lg:hidden p-1.5 rounded-lg text-gray-500 hover:text-white hover:bg-white/10 transition-colors" aria-label="Close">
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* ── Navigation ── */}
      <nav className="flex-1 px-3 pt-2 pb-2 space-y-0.5">

        {isEmployee ? (
          /* ── EMPLOYEE VIEW ── */
          <>
            <SECTION_LABEL>My Portal</SECTION_LABEL>
            {EMPLOYEE_NAV.map(n => <NavItem key={n.path} {...n} />)}

            <SECTION_LABEL>HR Tools</SECTION_LABEL>
            {EMPLOYEE_HR_NAV.map(n => <NavItem key={n.path} {...n} />)}
          </>
        ) : (
          /* ── ADMIN / MANAGER VIEW ── */
          <>
            {/* Global Modules */}
            <SECTION_LABEL>Global Modules</SECTION_LABEL>
            {ADMIN_NAV
              .filter(n => n.roles.includes(role))
              .map(n => <NavItem key={n.path} {...n} />)
            }

            {/* Recruitment (ATS) */}
            <SECTION_LABEL>Recruitment</SECTION_LABEL>
            {ATS_NAV
              .filter(n => n.roles.includes(role))
              .map(n => <NavItem key={n.path} {...n} />)
            }

            {/* Outlet Dashboards */}
            <SECTION_LABEL>Outlet Dashboards</SECTION_LABEL>
            {OUTLET_NAV.map(n => {
              const isActive = location.pathname.startsWith(n.path);
              return (
                <NavLink
                  key={n.path}
                  to={n.path}
                  onClick={handleClick}
                  className={`
                    flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-150
                    ${isActive
                      ? 'bg-[#359A6F] text-white shadow-lg shadow-[#359A6F]/25'
                      : 'text-gray-400 hover:bg-white/5 hover:text-gray-200'}
                  `}
                >
                  {/* Colored icon bubble */}
                  <div className="w-6 h-6 rounded-lg flex items-center justify-center shrink-0"
                       style={{ background: isActive ? 'rgba(255,255,255,0.2)' : n.bg }}>
                    <n.icon className="w-3 h-3" style={{ color: isActive ? 'white' : n.color }} />
                  </div>
                  <span style={{ fontSize:'13px', fontWeight: isActive ? 600 : 400 }}>{n.label}</span>
                  {isActive && <div className="ml-auto w-1 h-4 bg-white/40 rounded-full" />}
                </NavLink>
              );
            })}
          </>
        )}
      </nav>

      {/* ── User Footer ── */}
      <div className="px-4 pb-5 pt-4 border-t border-white/10 shrink-0">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-[#359A6F] rounded-full flex items-center justify-center text-white shrink-0"
               style={{ fontSize:'13px', fontWeight:600 }}>
            {user?.initials ?? 'AB'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-white truncate" style={{ fontSize:'12px', fontWeight:600 }}>
              {user?.name ?? 'Admin Buenaventura'}
            </p>
            <span className={`inline-flex items-center px-2 py-0.5 rounded-full mt-0.5 ${ROLE_COLORS[role]}`}
                  style={{ fontSize:'10px', fontWeight:500 }}>
              {role}
            </span>
          </div>
          <button onClick={handleLogout} title="Sign Out"
                  className="p-1.5 text-gray-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors">
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}