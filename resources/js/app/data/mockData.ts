// ─── Types ────────────────────────────────────────────────────────────────────
export type OutletName =
  | 'Maria Clara Restaurant & Resort'
  | 'Café Buenaventura'
  | 'Payag Grill';
export type EmploymentType = 'Regular' | 'Contractual' | 'Part-time';
export type EmployeeStatus = 'Active' | 'Inactive';
export type AttendanceStatus = 'Present' | 'Absent' | 'Late' | 'On Leave';
export type RequestStatus = 'Pending' | 'Approved' | 'Rejected';
export type ApprovalStatus = 'Pending' | 'Approved' | 'Rejected' | 'N/A';
export type RequestType = 'Leave' | 'Overtime' | 'Undertime';

export interface Employee {
  id: string;
  name: string;
  position: string;
  outlet: OutletName;
  department: string;
  email: string;
  phone: string;
  status: EmployeeStatus;
  joinDate: string;
  employmentType: EmploymentType;
}

export interface AttendanceRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  outlet: OutletName;
  date: string;
  timeIn: string | null;
  timeOut: string | null;
  regularHours: number;
  overtimeHours: number;
  undertimeHours: number;
  tardiness: number;
  status: AttendanceStatus;
}

export interface Request {
  id: string;
  employeeId: string;
  employeeName: string;
  outlet: OutletName;
  type: RequestType;
  subType: string;
  dateFrom: string;
  dateTo: string;
  days?: number;
  hours?: number;
  reason: string;
  submittedDate: string;
  supervisorStatus: ApprovalStatus;
  supervisorDate?: string;
  hrStatus: ApprovalStatus;
  hrDate?: string;
  gmStatus: ApprovalStatus;
  gmDate?: string;
  overallStatus: RequestStatus;
}

export interface PerformanceScore {
  employeeId: string;
  employeeName: string;
  position: string;
  outlet: OutletName;
  period: string;
  attendance: number;
  performance: number;
  teamwork: number;
  customer: number;
  compliance: number;
  total: number;
}

// ─── Employee Generator ────────────────────────────────────────────────────────
const FN = ['Maria','Jose','Juan','Ana','Carlos','Rosa','Pedro','Elena','Antonio','Carmen','Miguel','Isabel','Roberto','Marisol','Eduardo','Lourdes','Fernando','Gloria','Ricardo','Esperanza','Francisco','Cynthia','Emilio','Divina','Rodel','Maricel','Renato','Josefina','Arnel','Rowena','Danilo','Flordeliza','Manuel','Teresita','Arturo','Lolita','Benjamin','Remedios','Rodrigo','Ligaya','Efren','Nilda','Marlon','Sheila','Ramon','Leny','Virgilio','Nerissa','Ernesto','Vilma'];
const LN = ['Santos','Reyes','Cruz','Garcia','Gonzalez','Flores','Ramos','Dizon','Mendoza','Torres','Aquino','Villanueva','Aguilar','Dela Cruz','Pascual','Bautista','Lim','Tan','Ocampo','Fernandez','Delos Santos','Hernandez','Castillo','Lopez','Rivera'];
const YLIST = ['2018','2019','2020','2021','2022','2023','2024'];

function dept(pos: string): string {
  if (['Restaurant Manager','Assistant Manager','Café Manager','Grill Manager'].includes(pos)) return 'Management';
  if (['Head Chef','Sous Chef','Line Cook','Grill Cook','Head Cook','Kitchen Helper','Dishwasher'].includes(pos)) return 'Kitchen';
  if (['Server','Bartender','Barista','Cashier','Receptionist'].includes(pos)) return 'Service';
  if (['Housekeeper','Security Guard','Maintenance Staff'].includes(pos)) return 'Support';
  return 'Finance & Admin';
}

let _eid = 0;
function mkEmp(outlet: OutletName, pos: string, type: EmploymentType, status: EmployeeStatus = 'Active'): Employee {
  const i = _eid++;
  const fn = FN[i % FN.length];
  const ln = LN[(i * 7 + 3) % LN.length];
  const yr = YLIST[i % YLIST.length];
  const mo = String((i % 12) + 1).padStart(2, '0');
  const dy = String((i * 3 % 28) + 1).padStart(2, '0');
  return {
    id: `EMP${String(i + 1).padStart(3, '0')}`,
    name: `${fn} ${ln}`,
    position: pos,
    outlet,
    department: dept(pos),
    email: `${fn.toLowerCase()}.${ln.toLowerCase().replace(/[\s.]/g, '')}@buenaventura.ph`,
    phone: `0917${String(1000000 + i * 1234).slice(0, 7)}`,
    status,
    joinDate: `${yr}-${mo}-${dy}`,
    employmentType: type,
  };
}

// ─── Employees (75 total) ─────────────────────────────────────────────────────
const O1: OutletName = 'Maria Clara Restaurant & Resort';
const O2: OutletName = 'Café Buenaventura';
const O3: OutletName = 'Payag Grill';

export const employees: Employee[] = [
  // Maria Clara Restaurant & Resort – 32
  mkEmp(O1, 'Restaurant Manager', 'Regular'),
  mkEmp(O1, 'Assistant Manager', 'Regular'),
  mkEmp(O1, 'Head Chef', 'Regular'),
  mkEmp(O1, 'Sous Chef', 'Regular'),
  mkEmp(O1, 'Line Cook', 'Regular'),
  mkEmp(O1, 'Line Cook', 'Regular'),
  mkEmp(O1, 'Line Cook', 'Contractual'),
  mkEmp(O1, 'Line Cook', 'Contractual'),
  mkEmp(O1, 'Server', 'Regular'),
  mkEmp(O1, 'Server', 'Regular'),
  mkEmp(O1, 'Server', 'Regular'),
  mkEmp(O1, 'Server', 'Regular'),
  mkEmp(O1, 'Server', 'Contractual'),
  mkEmp(O1, 'Server', 'Contractual'),
  mkEmp(O1, 'Server', 'Part-time'),
  mkEmp(O1, 'Server', 'Part-time'),
  mkEmp(O1, 'Cashier', 'Regular'),
  mkEmp(O1, 'Cashier', 'Regular'),
  mkEmp(O1, 'Receptionist', 'Regular'),
  mkEmp(O1, 'Receptionist', 'Regular'),
  mkEmp(O1, 'Housekeeper', 'Regular'),
  mkEmp(O1, 'Housekeeper', 'Regular'),
  mkEmp(O1, 'Housekeeper', 'Contractual'),
  mkEmp(O1, 'Housekeeper', 'Contractual'),
  mkEmp(O1, 'Security Guard', 'Regular'),
  mkEmp(O1, 'Security Guard', 'Regular'),
  mkEmp(O1, 'Bartender', 'Regular'),
  mkEmp(O1, 'Bartender', 'Regular'),
  mkEmp(O1, 'Maintenance Staff', 'Regular'),
  mkEmp(O1, 'Maintenance Staff', 'Regular'),
  mkEmp(O1, 'Kitchen Helper', 'Contractual'),
  mkEmp(O1, 'Accounting Staff', 'Regular'),
  // Café Buenaventura – 24
  mkEmp(O2, 'Café Manager', 'Regular'),
  mkEmp(O2, 'Barista', 'Regular'),
  mkEmp(O2, 'Barista', 'Regular'),
  mkEmp(O2, 'Barista', 'Contractual'),
  mkEmp(O2, 'Barista', 'Contractual'),
  mkEmp(O2, 'Cashier', 'Regular'),
  mkEmp(O2, 'Cashier', 'Regular'),
  mkEmp(O2, 'Server', 'Regular'),
  mkEmp(O2, 'Server', 'Regular'),
  mkEmp(O2, 'Server', 'Regular'),
  mkEmp(O2, 'Server', 'Contractual'),
  mkEmp(O2, 'Server', 'Contractual'),
  mkEmp(O2, 'Server', 'Part-time'),
  mkEmp(O2, 'Head Cook', 'Regular'),
  mkEmp(O2, 'Line Cook', 'Regular'),
  mkEmp(O2, 'Line Cook', 'Contractual'),
  mkEmp(O2, 'Line Cook', 'Contractual'),
  mkEmp(O2, 'Kitchen Helper', 'Contractual'),
  mkEmp(O2, 'Kitchen Helper', 'Part-time'),
  mkEmp(O2, 'Security Guard', 'Regular'),
  mkEmp(O2, 'Security Guard', 'Regular'),
  mkEmp(O2, 'Maintenance Staff', 'Regular'),
  mkEmp(O2, 'Maintenance Staff', 'Regular'),
  mkEmp(O2, 'HR Staff', 'Regular'),
  // Payag Grill – 19
  mkEmp(O3, 'Grill Manager', 'Regular'),
  mkEmp(O3, 'Head Cook', 'Regular'),
  mkEmp(O3, 'Grill Cook', 'Regular'),
  mkEmp(O3, 'Grill Cook', 'Regular'),
  mkEmp(O3, 'Grill Cook', 'Contractual'),
  mkEmp(O3, 'Grill Cook', 'Contractual'),
  mkEmp(O3, 'Server', 'Regular'),
  mkEmp(O3, 'Server', 'Regular'),
  mkEmp(O3, 'Server', 'Regular'),
  mkEmp(O3, 'Server', 'Contractual'),
  mkEmp(O3, 'Server', 'Part-time'),
  mkEmp(O3, 'Cashier', 'Regular'),
  mkEmp(O3, 'Cashier', 'Regular'),
  mkEmp(O3, 'Kitchen Helper', 'Contractual'),
  mkEmp(O3, 'Kitchen Helper', 'Part-time'),
  mkEmp(O3, 'Dishwasher', 'Part-time'),
  mkEmp(O3, 'Dishwasher', 'Part-time'),
  mkEmp(O3, 'Security Guard', 'Regular'),
  mkEmp(O3, 'Security Guard', 'Regular'),
];

// ─── Attendance ───────────────────────────────────────────────────────────────
function addMins(time: string, mins: number): string {
  const [h, m] = time.split(':').map(Number);
  const tot = h * 60 + m + mins;
  return `${String(Math.floor(tot / 60)).padStart(2, '0')}:${String(tot % 60).padStart(2, '0')}`;
}

export function generateAttendance(date: string): AttendanceRecord[] {
  const day = parseInt(date.slice(-2));
  return employees.map((emp, i) => {
    const seed = (i + 1) * 17 + day;
    const roll = seed % 20;
    let status: AttendanceStatus =
      roll === 0 ? 'Absent' : roll <= 2 ? 'On Leave' : roll <= 5 ? 'Late' : 'Present';
    const tardMins = status === 'Late' ? [15, 30, 45, 60][seed % 4] : 0;
    const otH = status === 'Present' && seed % 7 === 0 ? (seed % 3 === 0 ? 2 : 1) : 0;
    const absent = status === 'Absent' || status === 'On Leave';
    return {
      id: `ATT-${emp.id}-${date}`,
      employeeId: emp.id,
      employeeName: emp.name,
      outlet: emp.outlet,
      date,
      timeIn: absent ? null : addMins('08:00', tardMins),
      timeOut: absent ? null : addMins('17:00', otH * 60),
      regularHours: absent ? 0 : 8,
      overtimeHours: otH,
      undertimeHours: 0,
      tardiness: tardMins,
      status,
    };
  });
}

export const todayAttendance = generateAttendance('2026-04-11');

// ─── Requests (22) ────────────────────────────────────────────────────────────
export const requests: Request[] = [
  {
    id:'REQ001', employeeId:'EMP009', employeeName:'Antonio Villanueva', outlet:O1,
    type:'Leave', subType:'Vacation Leave', dateFrom:'2026-04-15', dateTo:'2026-04-17', days:3,
    reason:'Family vacation trip.',
    submittedDate:'2026-04-10',
    supervisorStatus:'Approved', supervisorDate:'2026-04-10',
    hrStatus:'Pending', hrDate:undefined,
    gmStatus:'N/A', gmDate:undefined,
    overallStatus:'Pending',
  },
  {
    id:'REQ002', employeeId:'EMP005', employeeName:'Carlos Cruz', outlet:O1,
    type:'Overtime', subType:'Rest Day OT', dateFrom:'2026-04-13', dateTo:'2026-04-13', hours:4,
    reason:'Weekend rush – understaffed in kitchen.',
    submittedDate:'2026-04-09',
    supervisorStatus:'Approved', supervisorDate:'2026-04-09',
    hrStatus:'Approved', hrDate:'2026-04-10',
    gmStatus:'Approved', gmDate:'2026-04-10',
    overallStatus:'Approved',
  },
  {
    id:'REQ003', employeeId:'EMP034', employeeName:'Barista Ocampo', outlet:O2,
    type:'Leave', subType:'Sick Leave', dateFrom:'2026-04-11', dateTo:'2026-04-11', days:1,
    reason:'Flu symptoms since last night.',
    submittedDate:'2026-04-11',
    supervisorStatus:'Pending',
    hrStatus:'N/A',
    gmStatus:'N/A',
    overallStatus:'Pending',
  },
  {
    id:'REQ004', employeeId:'EMP056', employeeName:'Efren Reyes', outlet:O3,
    type:'Leave', subType:'Emergency Leave', dateFrom:'2026-04-08', dateTo:'2026-04-09', days:2,
    reason:'Death in the family.',
    submittedDate:'2026-04-08',
    supervisorStatus:'Approved', supervisorDate:'2026-04-08',
    hrStatus:'Approved', hrDate:'2026-04-08',
    gmStatus:'Approved', gmDate:'2026-04-08',
    overallStatus:'Approved',
  },
  {
    id:'REQ005', employeeId:'EMP013', employeeName:'Maria Fernandez', outlet:O1,
    type:'Undertime', subType:'Undertime', dateFrom:'2026-04-10', dateTo:'2026-04-10', hours:2,
    reason:'Personal appointment that cannot be rescheduled.',
    submittedDate:'2026-04-09',
    supervisorStatus:'Approved', supervisorDate:'2026-04-09',
    hrStatus:'Rejected', hrDate:'2026-04-10',
    gmStatus:'N/A',
    overallStatus:'Rejected',
  },
  {
    id:'REQ006', employeeId:'EMP045', employeeName:'Ramon Hernandez', outlet:O2,
    type:'Overtime', subType:'Holiday OT', dateFrom:'2026-04-09', dateTo:'2026-04-09', hours:8,
    reason:'Holy Wednesday operations coverage.',
    submittedDate:'2026-04-07',
    supervisorStatus:'Approved', supervisorDate:'2026-04-07',
    hrStatus:'Approved', hrDate:'2026-04-08',
    gmStatus:'Pending',
    overallStatus:'Pending',
  },
  {
    id:'REQ007', employeeId:'EMP020', employeeName:'Lourdes Castillo', outlet:O1,
    type:'Leave', subType:'Maternity Leave', dateFrom:'2026-05-01', dateTo:'2026-07-31', days:91,
    reason:'Maternity leave – expected delivery in late April.',
    submittedDate:'2026-04-05',
    supervisorStatus:'Approved', supervisorDate:'2026-04-06',
    hrStatus:'Approved', hrDate:'2026-04-07',
    gmStatus:'Approved', gmDate:'2026-04-08',
    overallStatus:'Approved',
  },
  {
    id:'REQ008', employeeId:'EMP060', employeeName:'Grill Cook Santos', outlet:O3,
    type:'Leave', subType:'Vacation Leave', dateFrom:'2026-04-20', dateTo:'2026-04-22', days:3,
    reason:'Provincial trip.',
    submittedDate:'2026-04-10',
    supervisorStatus:'Pending',
    hrStatus:'N/A',
    gmStatus:'N/A',
    overallStatus:'Pending',
  },
  {
    id:'REQ009', employeeId:'EMP003', employeeName:'Juan Ramos', outlet:O1,
    type:'Overtime', subType:'Special Event OT', dateFrom:'2026-04-06', dateTo:'2026-04-06', hours:3,
    reason:'Private function dinner – extra kitchen coverage needed.',
    submittedDate:'2026-04-05',
    supervisorStatus:'Approved', supervisorDate:'2026-04-05',
    hrStatus:'Approved', hrDate:'2026-04-05',
    gmStatus:'Approved', gmDate:'2026-04-06',
    overallStatus:'Approved',
  },
  {
    id:'REQ010', employeeId:'EMP038', employeeName:'Remedios Reyes', outlet:O2,
    type:'Undertime', subType:'Undertime', dateFrom:'2026-04-11', dateTo:'2026-04-11', hours:1,
    reason:'Medical follow-up check-up.',
    submittedDate:'2026-04-10',
    supervisorStatus:'Approved', supervisorDate:'2026-04-10',
    hrStatus:'Pending',
    gmStatus:'N/A',
    overallStatus:'Pending',
  },
  {
    id:'REQ011', employeeId:'EMP022', employeeName:'Cynthia Lim', outlet:O1,
    type:'Leave', subType:'Sick Leave', dateFrom:'2026-04-01', dateTo:'2026-04-02', days:2,
    reason:'Fever and upper respiratory tract infection.',
    submittedDate:'2026-04-01',
    supervisorStatus:'Approved', supervisorDate:'2026-04-01',
    hrStatus:'Approved', hrDate:'2026-04-02',
    gmStatus:'Approved', gmDate:'2026-04-02',
    overallStatus:'Approved',
  },
  {
    id:'REQ012', employeeId:'EMP050', employeeName:'Vilma Torres', outlet:O2,
    type:'Leave', subType:'Vacation Leave', dateFrom:'2026-04-25', dateTo:'2026-04-27', days:3,
    reason:'Annual leave – planned trip to Cebu.',
    submittedDate:'2026-04-10',
    supervisorStatus:'Pending',
    hrStatus:'N/A',
    gmStatus:'N/A',
    overallStatus:'Pending',
  },
  {
    id:'REQ013', employeeId:'EMP067', employeeName:'Rodrigo Ocampo', outlet:O3,
    type:'Overtime', subType:'Regular OT', dateFrom:'2026-04-05', dateTo:'2026-04-05', hours:2,
    reason:'Weekend event – grill station extended operations.',
    submittedDate:'2026-04-04',
    supervisorStatus:'Approved', supervisorDate:'2026-04-04',
    hrStatus:'Rejected', hrDate:'2026-04-05',
    gmStatus:'N/A',
    overallStatus:'Rejected',
  },
  {
    id:'REQ014', employeeId:'EMP015', employeeName:'Eduardo Garcia', outlet:O1,
    type:'Leave', subType:'Paternity Leave', dateFrom:'2026-04-14', dateTo:'2026-04-20', days:7,
    reason:'Newborn care – wife delivered April 13.',
    submittedDate:'2026-04-13',
    supervisorStatus:'Approved', supervisorDate:'2026-04-13',
    hrStatus:'Pending',
    gmStatus:'N/A',
    overallStatus:'Pending',
  },
  {
    id:'REQ015', employeeId:'EMP041', employeeName:'Efren Bautista', outlet:O2,
    type:'Overtime', subType:'Holiday OT', dateFrom:'2026-04-10', dateTo:'2026-04-10', hours:8,
    reason:'Holy Thursday – full day operations.',
    submittedDate:'2026-04-08',
    supervisorStatus:'Approved', supervisorDate:'2026-04-09',
    hrStatus:'Approved', hrDate:'2026-04-09',
    gmStatus:'Approved', gmDate:'2026-04-10',
    overallStatus:'Approved',
  },
  {
    id:'REQ016', employeeId:'EMP070', employeeName:'Nilda Santos', outlet:O3,
    type:'Undertime', subType:'Undertime', dateFrom:'2026-04-09', dateTo:'2026-04-09', hours:2,
    reason:'Attending child\'s school event.',
    submittedDate:'2026-04-08',
    supervisorStatus:'Rejected', supervisorDate:'2026-04-08',
    hrStatus:'N/A',
    gmStatus:'N/A',
    overallStatus:'Rejected',
  },
  {
    id:'REQ017', employeeId:'EMP001', employeeName:'Maria Santos', outlet:O1,
    type:'Leave', subType:'Vacation Leave', dateFrom:'2026-04-28', dateTo:'2026-04-30', days:3,
    reason:'Annual wellness retreat.',
    submittedDate:'2026-04-10',
    supervisorStatus:'Approved', supervisorDate:'2026-04-10',
    hrStatus:'Approved', hrDate:'2026-04-11',
    gmStatus:'Pending',
    overallStatus:'Pending',
  },
  {
    id:'REQ018', employeeId:'EMP027', employeeName:'Renato Reyes', outlet:O1,
    type:'Overtime', subType:'Regular OT', dateFrom:'2026-04-12', dateTo:'2026-04-12', hours:2,
    reason:'Cover for absent bartender.',
    submittedDate:'2026-04-11',
    supervisorStatus:'Pending',
    hrStatus:'N/A',
    gmStatus:'N/A',
    overallStatus:'Pending',
  },
  {
    id:'REQ019', employeeId:'EMP033', employeeName:'Manuel Flores', outlet:O2,
    type:'Leave', subType:'Sick Leave', dateFrom:'2026-04-03', dateTo:'2026-04-04', days:2,
    reason:'Dengue fever – with medical certificate.',
    submittedDate:'2026-04-03',
    supervisorStatus:'Approved', supervisorDate:'2026-04-03',
    hrStatus:'Approved', hrDate:'2026-04-04',
    gmStatus:'Approved', gmDate:'2026-04-04',
    overallStatus:'Approved',
  },
  {
    id:'REQ020', employeeId:'EMP058', employeeName:'Juan Delos Santos', outlet:O3,
    type:'Overtime', subType:'Rest Day OT', dateFrom:'2026-04-06', dateTo:'2026-04-06', hours:6,
    reason:'Fiesta weekend – full grill operations needed.',
    submittedDate:'2026-04-05',
    supervisorStatus:'Approved', supervisorDate:'2026-04-05',
    hrStatus:'Approved', hrDate:'2026-04-05',
    gmStatus:'Approved', gmDate:'2026-04-06',
    overallStatus:'Approved',
  },
  {
    id:'REQ021', employeeId:'EMP046', employeeName:'Leny Garcia', outlet:O2,
    type:'Leave', subType:'Vacation Leave', dateFrom:'2026-04-18', dateTo:'2026-04-18', days:1,
    reason:'Rest day extension.',
    submittedDate:'2026-04-10',
    supervisorStatus:'Pending',
    hrStatus:'N/A',
    gmStatus:'N/A',
    overallStatus:'Pending',
  },
  {
    id:'REQ022', employeeId:'EMP032', employeeName:'Florentina Tan', outlet:O1,
    type:'Overtime', subType:'Regular OT', dateFrom:'2026-03-29', dateTo:'2026-03-29', hours:3,
    reason:'Month-end payroll processing.',
    submittedDate:'2026-03-28',
    supervisorStatus:'Approved', supervisorDate:'2026-03-28',
    hrStatus:'Approved', hrDate:'2026-03-29',
    gmStatus:'Approved', gmDate:'2026-03-29',
    overallStatus:'Approved',
  },
];

// ─── Performance Scores ───────────────────────────────────────────────────────
export function generatePerformance(period: string): PerformanceScore[] {
  return employees.map((emp, i) => {
    const base = ((i * 13 + 7) % 20);
    const att  = 18 + (base % 7);       // 18-24 / 25
    const perf = 22 + ((base * 3) % 9); // 22-30 / 30
    const team = 15 + ((base * 2) % 6); // 15-20 / 20
    const cust = 11 + (base % 5);       // 11-15 / 15
    const comp = 7  + (base % 4);       // 7-10  / 10
    const total = att + perf + team + cust + comp;
    return { employeeId: emp.id, employeeName: emp.name, position: emp.position, outlet: emp.outlet, period, attendance: att, performance: perf, teamwork: team, customer: cust, compliance: comp, total };
  }).sort((a, b) => b.total - a.total).map((s, idx) => ({ ...s, rank: idx + 1 })) as (PerformanceScore & { rank: number })[];
}

// ─── Dashboard Chart Data ─────────────────────────────────────────────────────
export const workforceData = [
  { name: 'Maria Clara R&R', value: 32, color: '#359A6F' },
  { name: 'Café Buenaventura', value: 24, color: '#5BB8A0' },
  { name: 'Payag Grill', value: 19, color: '#A8D5C2' },
];

export const attendanceTrends = [
  { month: 'Nov', present: 89, absent: 3, late: 8, ot: 42 },
  { month: 'Dec', present: 83, absent: 6, late: 11, ot: 71 },
  { month: 'Jan', present: 91, absent: 3, late: 6, ot: 38 },
  { month: 'Feb', present: 87, absent: 5, late: 8, ot: 44 },
  { month: 'Mar', present: 90, absent: 3, late: 7, ot: 53 },
  { month: 'Apr', present: 85, absent: 4, late: 11, ot: 47 },
];

export const overtimeByOutlet = [
  { month: 'Nov', 'Maria Clara R&R': 22, 'Café Buenaventura': 12, 'Payag Grill': 8 },
  { month: 'Dec', 'Maria Clara R&R': 38, 'Café Buenaventura': 19, 'Payag Grill': 14 },
  { month: 'Jan', 'Maria Clara R&R': 18, 'Café Buenaventura': 12, 'Payag Grill': 8 },
  { month: 'Feb', 'Maria Clara R&R': 24, 'Café Buenaventura': 13, 'Payag Grill': 7 },
  { month: 'Mar', 'Maria Clara R&R': 28, 'Café Buenaventura': 16, 'Payag Grill': 9 },
  { month: 'Apr', 'Maria Clara R&R': 25, 'Café Buenaventura': 14, 'Payag Grill': 8 },
];

export const leaveTypeData = [
  { name: 'Vacation Leave', value: 11, color: '#359A6F' },
  { name: 'Sick Leave', value: 7, color: '#5BB8A0' },
  { name: 'Emergency Leave', value: 3, color: '#F59E0B' },
  { name: 'Maternity/Paternity', value: 2, color: '#3B82F6' },
  { name: 'Undertime', value: 4, color: '#A8D5C2' },
];
