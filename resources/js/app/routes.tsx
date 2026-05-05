import { createBrowserRouter, Navigate } from 'react-router';
import { Layout } from './components/Layout';
import { OutletLayout } from './components/OutletLayout';
import { Dashboard } from './components/pages/Dashboard';
import { Employees } from './components/pages/Employees';
import { Attendance } from './components/pages/Attendance';
import { Requests } from './components/pages/Requests';
import { Performance } from './components/pages/Performance';
import { Payroll } from './components/pages/Payroll';
import { SystemSettings } from './components/pages/SystemSettings';
import { HRDocuments } from './components/pages/HRDocuments';
import { Login } from './components/pages/Login';
import { FilePlacementGuide } from './components/pages/FilePlacementGuide';
import { MariaClara } from './components/outlets/MariaClara';
import { Pool } from './components/outlets/Pool';
import { Payag } from './components/outlets/Payag';
import { Cafe } from './components/outlets/Cafe';
import { EmployeePortal } from './components/employee/EmployeePortal';
import { PayslipHistory } from './components/employee/PayslipHistory';
import { ProfileSettings } from './components/employee/ProfileSettings';
import { MyAttendance } from './components/employee/MyAttendance';
import { MyRequests } from './components/employee/MyRequests';
import { DigitalRequests } from './components/employee/DigitalRequests';
import { DTRForm, SALNPage, CertificatesPage, PDSPage } from './components/employee/HRTools';
import { HRPipeline } from './components/ats/HRPipeline';
import { ManagerEvaluation } from './components/ats/ManagerEvaluation';
import { HiredEmployeeProfile } from './components/ats/HiredEmployeeProfile';
import { RecruitmentForm } from './components/ats/RecruitmentForm';
import { ApplicantPortal } from './components/ats/ApplicantPortal';
import { useAuth } from './context/AuthContext';

// ─── Guards ───────────────────────────────────────────────────────────────────
function AuthGuard() {
  const { isLoggedIn } = useAuth();
  if (!isLoggedIn) return <Navigate to="/login" replace />;
  return <Layout />;
}

function LoginGuard() {
  const { isLoggedIn } = useAuth();
  return isLoggedIn ? <Navigate to="/" replace /> : <Login />;
}

function HomeRouter() {
  const { user } = useAuth();
  if (user?.role === 'Employee') return <Navigate to="/employee" replace />;
  return <Dashboard />;
}

// ─── Router ───────────────────────────────────────────────────────────────────
export const router = createBrowserRouter([
  {
    path: '/',
    Component: AuthGuard,
    children: [
      // ── Global Pages ──────────────────────────────────────────────────────
      { index: true,            Component: HomeRouter     },
      { path: 'employees',      Component: Employees      },
      { path: 'attendance',     Component: Attendance     },
      { path: 'requests',       Component: Requests       },
      { path: 'performance',    Component: Performance    },

      // ── Admin-only modules (HR Admin / GM) ────────────────────────────────
      { path: 'payroll',        Component: Payroll        },
      { path: 'system-settings',Component: SystemSettings },
      { path: 'hr-documents',   Component: HRDocuments    },

      // ── ATS Pipeline (HR Admin / GM — no Employee access) ─────────────────
      { path: 'ats',            Component: HRPipeline          },
      { path: 'ats/manager',    Component: ManagerEvaluation   },
      { path: 'ats/hired',      Component: HiredEmployeeProfile},

      // ── Employee Self-Service (Employee role only) ────────────────────────
      { path: 'employee',                  Component: EmployeePortal   },
      { path: 'employee/payslips',         Component: PayslipHistory   },
      { path: 'employee/profile',          Component: ProfileSettings  },
      { path: 'employee/attendance',       Component: MyAttendance     },
      { path: 'employee/requests',         Component: MyRequests       },
      { path: 'employee/digital-requests', Component: DigitalRequests  },
      { path: 'employee/dtr',              Component: DTRForm          },
      { path: 'employee/saln',             Component: SALNPage         },
      { path: 'employee/certificates',     Component: CertificatesPage },
      { path: 'employee/pds',              Component: PDSPage          },

      // ── Outlet Dashboards ─────────────────────────────────────────────────
      {
        path: 'outlets',
        Component: OutletLayout,
        children: [
          { index: true,         element: <Navigate to="/outlets/maria-clara" replace /> },
          { path: 'maria-clara', Component: MariaClara },
          { path: 'pool',        Component: Pool       },
          { path: 'payag',       Component: Payag      },
          { path: 'cafe',        Component: Cafe       },
        ],
      },
    ],
  },
  { path: '/login',            Component: LoginGuard    },
  { path: '/recruitment',      Component: RecruitmentForm },
  { path: '/applicant-portal', Component: ApplicantPortal },
  { path: '/file-guide',       Component: FilePlacementGuide },
]);