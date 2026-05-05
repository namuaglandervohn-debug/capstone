// ─── Outlet-Specific Data Layer ───────────────────────────────────────────────
export type OutletKey = 'maria-clara' | 'pool' | 'payag' | 'cafe';

export interface OutletEmployee {
  id: string;
  name: string;
  position: string;
  department: string;
  shift: 'Morning' | 'Afternoon' | 'Evening' | 'Rest Day';
  status: 'Present' | 'Late' | 'Absent' | 'On Leave';
  employmentType: 'Regular' | 'Contractual' | 'Part-time';
  joinDate: string;
  initials: string;
}

function ini(name: string) { return name.split(' ').map(n => n[0]).join('').slice(0,2).toUpperCase(); }

// ─── MARIA CLARA RESTAURANT employees (18) ───────────────────────────────────
export const mariaClaraEmployees: OutletEmployee[] = [
  { id:'MCR-001', name:'Lorenzo Reyes',     position:'Restaurant Manager',  department:'Management', shift:'Morning',   status:'Present',  employmentType:'Regular',     joinDate:'2019-03-15', initials:'' },
  { id:'MCR-002', name:'Elena Santos',      position:'Head Chef',           department:'Kitchen',    shift:'Morning',   status:'Present',  employmentType:'Regular',     joinDate:'2020-06-01', initials:'' },
  { id:'MCR-003', name:'Marco Dela Cruz',   position:'Sous Chef',           department:'Kitchen',    shift:'Morning',   status:'Present',  employmentType:'Regular',     joinDate:'2021-01-10', initials:'' },
  { id:'MCR-004', name:'Jessa Ocampo',      position:'Line Cook',           department:'Kitchen',    shift:'Morning',   status:'Late',     employmentType:'Regular',     joinDate:'2022-03-22', initials:'' },
  { id:'MCR-005', name:'Roel Torres',       position:'Line Cook',           department:'Kitchen',    shift:'Morning',   status:'Present',  employmentType:'Contractual', joinDate:'2023-07-05', initials:'' },
  { id:'MCR-006', name:'Divina Garcia',     position:'Dishwasher',          department:'Kitchen',    shift:'Morning',   status:'Absent',   employmentType:'Contractual', joinDate:'2023-11-18', initials:'' },
  { id:'MCR-007', name:'Antonio Villanueva',position:'Maître d\'',          department:'Service',    shift:'Afternoon', status:'Present',  employmentType:'Regular',     joinDate:'2020-08-20', initials:'' },
  { id:'MCR-008', name:'Carmen Flores',     position:'Head Waiter',         department:'Service',    shift:'Afternoon', status:'Present',  employmentType:'Regular',     joinDate:'2021-04-14', initials:'' },
  { id:'MCR-009', name:'Miguel Aquino',     position:'Server',              department:'Service',    shift:'Morning',   status:'Present',  employmentType:'Regular',     joinDate:'2022-09-30', initials:'' },
  { id:'MCR-010', name:'Rosa Mendoza',      position:'Server',              department:'Service',    shift:'Morning',   status:'Present',  employmentType:'Regular',     joinDate:'2022-11-08', initials:'' },
  { id:'MCR-011', name:'Pedro Cruz',        position:'Server',              department:'Service',    shift:'Afternoon', status:'Present',  employmentType:'Contractual', joinDate:'2023-02-17', initials:'' },
  { id:'MCR-012', name:'Marisol Lopez',     position:'Server',              department:'Service',    shift:'Afternoon', status:'Present',  employmentType:'Part-time',   joinDate:'2024-01-05', initials:'' },
  { id:'MCR-013', name:'Eduardo Bautista',  position:'Cashier',             department:'Service',    shift:'Morning',   status:'Present',  employmentType:'Regular',     joinDate:'2021-06-28', initials:'' },
  { id:'MCR-014', name:'Lourdes Ramos',     position:'Cashier',             department:'Service',    shift:'Afternoon', status:'On Leave', employmentType:'Regular',     joinDate:'2022-05-03', initials:'' },
  { id:'MCR-015', name:'Fernando Dizon',    position:'Receptionist',        department:'Service',    shift:'Morning',   status:'Present',  employmentType:'Regular',     joinDate:'2020-12-11', initials:'' },
  { id:'MCR-016', name:'Gloria Pascual',    position:'Housekeeper',         department:'Support',    shift:'Morning',   status:'Present',  employmentType:'Regular',     joinDate:'2021-09-22', initials:'' },
  { id:'MCR-017', name:'Ricardo Tan',       position:'Security Guard',      department:'Support',    shift:'Afternoon', status:'Present',  employmentType:'Regular',     joinDate:'2022-07-14', initials:'' },
  { id:'MCR-018', name:'Teresita Lim',      position:'Maintenance Staff',   department:'Support',    shift:'Morning',   status:'Present',  employmentType:'Contractual', joinDate:'2023-04-19', initials:'' },
].map(e => ({ ...e, initials: ini(e.name) }));

// ─── POOL employees (14) ──────────────────────────────────────────────────────
export const poolEmployees: OutletEmployee[] = [
  { id:'POL-001', name:'Brent Castillo',    position:'Pool Manager',          department:'Management', shift:'Morning',   status:'Present',  employmentType:'Regular',     joinDate:'2019-05-20', initials:'' },
  { id:'POL-002', name:'Aaron Rivera',      position:'Head Lifeguard',        department:'Safety',     shift:'Morning',   status:'Present',  employmentType:'Regular',     joinDate:'2020-02-11', initials:'' },
  { id:'POL-003', name:'Patricia Aguilar',  position:'Lifeguard',             department:'Safety',     shift:'Morning',   status:'Present',  employmentType:'Regular',     joinDate:'2021-06-07', initials:'' },
  { id:'POL-004', name:'Jeremy Hernandez',  position:'Lifeguard',             department:'Safety',     shift:'Morning',   status:'Present',  employmentType:'Regular',     joinDate:'2022-03-15', initials:'' },
  { id:'POL-005', name:'Sheena Delos Santos',position:'Lifeguard',            department:'Safety',     shift:'Afternoon', status:'Present',  employmentType:'Regular',     joinDate:'2022-08-01', initials:'' },
  { id:'POL-006', name:'Mark Aquino',       position:'Lifeguard',             department:'Safety',     shift:'Afternoon', status:'Late',     employmentType:'Contractual', joinDate:'2023-05-12', initials:'' },
  { id:'POL-007', name:'Nina Villanueva',   position:'Aqua Fitness Instructor',department:'Service',  shift:'Morning',   status:'Present',  employmentType:'Regular',     joinDate:'2021-09-03', initials:'' },
  { id:'POL-008', name:'Karl Fernandez',    position:'Pool Attendant',        department:'Service',    shift:'Morning',   status:'Present',  employmentType:'Regular',     joinDate:'2022-01-17', initials:'' },
  { id:'POL-009', name:'Liza Gonzalez',     position:'Pool Attendant',        department:'Service',    shift:'Afternoon', status:'Present',  employmentType:'Contractual', joinDate:'2023-03-28', initials:'' },
  { id:'POL-010', name:'Ryan Ocampo',       position:'Pool Attendant',        department:'Service',    shift:'Afternoon', status:'On Leave', employmentType:'Part-time',   joinDate:'2024-02-14', initials:'' },
  { id:'POL-011', name:'April Santos',      position:'Receptionist',          department:'Service',    shift:'Morning',   status:'Present',  employmentType:'Regular',     joinDate:'2021-11-22', initials:'' },
  { id:'POL-012', name:'Dominic Reyes',     position:'Pool Maintenance Tech', department:'Support',    shift:'Morning',   status:'Present',  employmentType:'Regular',     joinDate:'2020-07-30', initials:'' },
  { id:'POL-013', name:'Corazon Torres',    position:'Pool Maintenance Tech', department:'Support',    shift:'Afternoon', status:'Absent',   employmentType:'Contractual', joinDate:'2023-09-05', initials:'' },
  { id:'POL-014', name:'Samuel Cruz',       position:'Towel Attendant',       department:'Service',    shift:'Morning',   status:'Present',  employmentType:'Part-time',   joinDate:'2024-01-08', initials:'' },
].map(e => ({ ...e, initials: ini(e.name) }));

// ─── PAYAG GRILL employees (17) ───────────────────────────────────────────────
export const payagEmployees: OutletEmployee[] = [
  { id:'PAY-001', name:'Virgilio Ramos',    position:'Grill Manager',         department:'Management', shift:'Morning',   status:'Present',  employmentType:'Regular',     joinDate:'2019-08-12', initials:'' },
  { id:'PAY-002', name:'Ernesto Mendoza',   position:'Pit Master',            department:'Kitchen',    shift:'Morning',   status:'Present',  employmentType:'Regular',     joinDate:'2020-03-25', initials:'' },
  { id:'PAY-003', name:'Ramon Garcia',      position:'Grill Cook',            department:'Kitchen',    shift:'Morning',   status:'Present',  employmentType:'Regular',     joinDate:'2021-05-18', initials:'' },
  { id:'PAY-004', name:'Nilda Cruz',        position:'Grill Cook',            department:'Kitchen',    shift:'Morning',   status:'Present',  employmentType:'Regular',     joinDate:'2022-01-14', initials:'' },
  { id:'PAY-005', name:'Arnel Flores',      position:'Grill Cook',            department:'Kitchen',    shift:'Afternoon', status:'Late',     employmentType:'Contractual', joinDate:'2023-06-09', initials:'' },
  { id:'PAY-006', name:'Maricel Dizon',     position:'Event Coordinator',     department:'Management', shift:'Morning',   status:'Present',  employmentType:'Regular',     joinDate:'2020-11-03', initials:'' },
  { id:'PAY-007', name:'Renato Bautista',   position:'Outdoor Host',          department:'Service',    shift:'Afternoon', status:'Present',  employmentType:'Regular',     joinDate:'2021-07-21', initials:'' },
  { id:'PAY-008', name:'Josefina Lim',      position:'Server',                department:'Service',    shift:'Morning',   status:'Present',  employmentType:'Regular',     joinDate:'2022-04-06', initials:'' },
  { id:'PAY-009', name:'Danilo Tan',        position:'Server',                department:'Service',    shift:'Morning',   status:'Present',  employmentType:'Contractual', joinDate:'2023-02-28', initials:'' },
  { id:'PAY-010', name:'Flordeliza Santos', position:'Server',                department:'Service',    shift:'Afternoon', status:'Present',  employmentType:'Contractual', joinDate:'2023-08-15', initials:'' },
  { id:'PAY-011', name:'Manuel Lopez',      position:'Server',                department:'Service',    shift:'Afternoon', status:'Present',  employmentType:'Part-time',   joinDate:'2024-03-01', initials:'' },
  { id:'PAY-012', name:'Ligaya Rivera',     position:'Bartender',             department:'Service',    shift:'Afternoon', status:'Present',  employmentType:'Regular',     joinDate:'2021-10-11', initials:'' },
  { id:'PAY-013', name:'Marlon Aquino',     position:'Bartender',             department:'Service',    shift:'Afternoon', status:'On Leave', employmentType:'Regular',     joinDate:'2022-06-19', initials:'' },
  { id:'PAY-014', name:'Sheila Villanueva', position:'Cashier',               department:'Service',    shift:'Morning',   status:'Present',  employmentType:'Regular',     joinDate:'2021-12-07', initials:'' },
  { id:'PAY-015', name:'Efren Hernandez',   position:'Setup Crew',            department:'Support',    shift:'Morning',   status:'Present',  employmentType:'Contractual', joinDate:'2023-04-22', initials:'' },
  { id:'PAY-016', name:'Nerissa Castillo',  position:'Setup Crew',            department:'Support',    shift:'Morning',   status:'Absent',   employmentType:'Contractual', joinDate:'2023-10-30', initials:'' },
  { id:'PAY-017', name:'Benjamin Ocampo',   position:'Security Guard',        department:'Support',    shift:'Afternoon', status:'Present',  employmentType:'Regular',     joinDate:'2022-09-05', initials:'' },
].map(e => ({ ...e, initials: ini(e.name) }));

// ─── CAFÉ BUENAVENTURA employees (15) ─────────────────────────────────────────
export const cafeEmployees: OutletEmployee[] = [
  { id:'CAF-001', name:'Cynthia Reyes',     position:'Café Manager',          department:'Management', shift:'Morning',   status:'Present',  employmentType:'Regular',     joinDate:'2019-09-14', initials:'' },
  { id:'CAF-002', name:'Emilio Torres',     position:'Head Barista',          department:'Service',    shift:'Morning',   status:'Present',  employmentType:'Regular',     joinDate:'2020-04-08', initials:'' },
  { id:'CAF-003', name:'Rowena Gonzalez',   position:'Barista',               department:'Service',    shift:'Morning',   status:'Present',  employmentType:'Regular',     joinDate:'2021-07-16', initials:'' },
  { id:'CAF-004', name:'Arturo Flores',     position:'Barista',               department:'Service',    shift:'Morning',   status:'Present',  employmentType:'Regular',     joinDate:'2022-02-22', initials:'' },
  { id:'CAF-005', name:'Lolita Cruz',       position:'Barista',               department:'Service',    shift:'Afternoon', status:'Present',  employmentType:'Contractual', joinDate:'2023-05-30', initials:'' },
  { id:'CAF-006', name:'Rodrigo Mendoza',   position:'Barista',               department:'Service',    shift:'Afternoon', status:'Late',     employmentType:'Contractual', joinDate:'2023-11-04', initials:'' },
  { id:'CAF-007', name:'Remedios Santos',   position:'Baker',                 department:'Kitchen',    shift:'Morning',   status:'Present',  employmentType:'Regular',     joinDate:'2020-10-19', initials:'' },
  { id:'CAF-008', name:'Vilma Pascual',     position:'Baker',                 department:'Kitchen',    shift:'Morning',   status:'Present',  employmentType:'Regular',     joinDate:'2021-03-25', initials:'' },
  { id:'CAF-009', name:'Efren Ramos',       position:'Cashier',               department:'Service',    shift:'Morning',   status:'Present',  employmentType:'Regular',     joinDate:'2022-08-11', initials:'' },
  { id:'CAF-010', name:'Nida Aquino',       position:'Cashier',               department:'Service',    shift:'Afternoon', status:'Absent',   employmentType:'Regular',     joinDate:'2022-12-03', initials:'' },
  { id:'CAF-011', name:'Roger Bautista',    position:'Sandwich Artist',       department:'Kitchen',    shift:'Morning',   status:'Present',  employmentType:'Part-time',   joinDate:'2024-01-15', initials:'' },
  { id:'CAF-012', name:'Alma Dizon',        position:'Sandwich Artist',       department:'Kitchen',    shift:'Afternoon', status:'Present',  employmentType:'Part-time',   joinDate:'2024-02-07', initials:'' },
  { id:'CAF-013', name:'Alfredo Lim',       position:'Delivery Rider',        department:'Service',    shift:'Morning',   status:'Present',  employmentType:'Contractual', joinDate:'2023-06-20', initials:'' },
  { id:'CAF-014', name:'Susan Tan',         position:'Floor Cleaner',         department:'Support',    shift:'Morning',   status:'Present',  employmentType:'Contractual', joinDate:'2023-09-10', initials:'' },
  { id:'CAF-015', name:'Victor Garcia',     position:'Security Guard',        department:'Support',    shift:'Afternoon', status:'On Leave', employmentType:'Regular',     joinDate:'2021-05-28', initials:'' },
].map(e => ({ ...e, initials: ini(e.name) }));

// ─── CHART DATA: Maria Clara Restaurant ──────────────────────────────────────
export const mariaClaraTableTurnover = [
  { hour:'9AM', turnover:0.3 }, { hour:'10AM', turnover:0.6 }, { hour:'11AM', turnover:1.4 },
  { hour:'12PM', turnover:2.9 }, { hour:'1PM', turnover:2.5 }, { hour:'2PM', turnover:1.7 },
  { hour:'3PM', turnover:0.8 }, { hour:'4PM', turnover:0.5 }, { hour:'5PM', turnover:1.6 },
  { hour:'6PM', turnover:3.1 }, { hour:'7PM', turnover:2.8 }, { hour:'8PM', turnover:2.2 },
  { hour:'9PM', turnover:1.5 }, { hour:'10PM', turnover:0.7 },
];
export const mariaClaraRevenue = [
  { day:'Mon', revenue:38200 }, { day:'Tue', revenue:41500 }, { day:'Wed', revenue:37800 },
  { day:'Thu', revenue:44200 }, { day:'Fri', revenue:52800 }, { day:'Sat', revenue:67400 }, { day:'Today', revenue:45800 },
];
export const mariaClaraReservations = [
  { name:'Confirmed', value:18, color:'#359A6F' },
  { name:'Pending',   value:7,  color:'#F59E0B' },
  { name:'Walk-in',   value:12, color:'#3B82F6' },
  { name:'Cancelled', value:3,  color:'#EF4444' },
];
export const mariaClaraKitchenQueue = [
  { table:'T-04', order:'Grilled Salmon + Pasta', elapsed:'12 min', status:'Cooking' },
  { table:'T-07', order:'Beef Kare-Kare',          elapsed:'8 min',  status:'Cooking' },
  { table:'T-11', order:'Sinigang na Hipon',       elapsed:'3 min',  status:'Queued'  },
  { table:'T-02', order:'Lechon Kawali + Rice',    elapsed:'18 min', status:'Ready'   },
  { table:'T-09', order:'Bangus Sisig',            elapsed:'6 min',  status:'Cooking' },
];

// ─── CHART DATA: Pool ─────────────────────────────────────────────────────────
export const poolBookingsByHour = [
  { hour:'7AM', bookings:8 }, { hour:'8AM', bookings:15 }, { hour:'9AM', bookings:22 },
  { hour:'10AM', bookings:31 }, { hour:'11AM', bookings:38 }, { hour:'12PM', bookings:35 },
  { hour:'1PM', bookings:28 }, { hour:'2PM', bookings:42 }, { hour:'3PM', bookings:45 },
  { hour:'4PM', bookings:38 }, { hour:'5PM', bookings:32 }, { hour:'6PM', bookings:25 },
  { hour:'7PM', bookings:18 },
];
export const poolCapacityTrend = [
  { day:'Mon', pct:58 }, { day:'Tue', pct:72 }, { day:'Wed', pct:65 },
  { day:'Thu', pct:81 }, { day:'Fri', pct:88 }, { day:'Sat', pct:95 }, { day:'Today', pct:78 },
];
export const poolDutyRotation = [
  { name:'Aaron Rivera',       position:'Head Lifeguard', zone:'Main Pool',     shift:'7AM–3PM',  status:'On Duty'  },
  { name:'Patricia Aguilar',   position:'Lifeguard',      zone:'Lap Pool',      shift:'7AM–3PM',  status:'On Duty'  },
  { name:'Jeremy Hernandez',   position:'Lifeguard',      zone:'Kids Pool',     shift:'7AM–3PM',  status:'On Duty'  },
  { name:'Sheena Delos Santos', position:'Lifeguard',     zone:'Main Pool',     shift:'3PM–11PM', status:'Incoming' },
  { name:'Mark Aquino',        position:'Lifeguard',      zone:'Lap Pool',      shift:'3PM–11PM', status:'Incoming' },
  { name:'Nina Villanueva',    position:'Aqua Instructor',zone:'Fitness Zone',  shift:'9AM���5PM',  status:'On Duty'  },
];
export const poolSessionTypes = [
  { name:'Free Swim',   value:45, color:'#3B82F6' },
  { name:'Lane Swim',   value:18, color:'#0EA5E9' },
  { name:'Aqua Fit',    value:12, color:'#06B6D4' },
  { name:'Kids Lesson', value:9,  color:'#A5F3FC' },
];

// ─── CHART DATA: Payag Grill ──────────────────────────────────────────────────
export const payagOrdersByHour = [
  { hour:'10AM', orders:5 },  { hour:'11AM', orders:12 }, { hour:'12PM', orders:38 },
  { hour:'1PM',  orders:45 }, { hour:'2PM',  orders:29 }, { hour:'3PM',  orders:18 },
  { hour:'4PM',  orders:22 }, { hour:'5PM',  orders:41 }, { hour:'6PM',  orders:58 },
  { hour:'7PM',  orders:62 }, { hour:'8PM',  orders:47 }, { hour:'9PM',  orders:28 },
];
export const payagStationOutput = [
  { station:'Station A', orders:52, color:'#F97316' },
  { station:'Station B', orders:48, color:'#FB923C' },
  { station:'Station C', orders:61, color:'#FDBA74' },
  { station:'Station D', orders:39, color:'#FED7AA' },
  { station:'Station E', orders:55, color:'#FFF7ED' },
];
export const payagEventSchedule = [
  { event:'Corporate Lunch – Ayala Group',   time:'12:00–2:00PM',  pax:35, status:'Active'   },
  { event:'Birthday Celebration – Santos',   time:'5:00–8:00PM',   pax:60, status:'Incoming' },
  { event:'Team Building – BDO Finance',     time:'7:00–10:00PM',  pax:80, status:'Confirmed'},
];
export const payagRevenue = [
  { day:'Mon', revenue:28400 }, { day:'Tue', revenue:31200 }, { day:'Wed', revenue:29800 },
  { day:'Thu', revenue:35600 }, { day:'Fri', revenue:48200 }, { day:'Sat', revenue:61800 }, { day:'Today', revenue:38200 },
];

// ─── CHART DATA: Café Buenaventura ────────────────────────────────────────────
export const cafeHourlyOrders = [
  { hour:'6AM', orders:12 }, { hour:'7AM', orders:28 }, { hour:'8AM', orders:45 },
  { hour:'9AM', orders:38 }, { hour:'10AM', orders:24 }, { hour:'11AM', orders:31 },
  { hour:'12PM', orders:52 }, { hour:'1PM', orders:44 }, { hour:'2PM', orders:28 },
  { hour:'3PM', orders:36 }, { hour:'4PM', orders:41 }, { hour:'5PM', orders:29 },
  { hour:'6PM', orders:18 }, { hour:'7PM', orders:10 },
];
export const cafeBeverages = [
  { name:'Iced Americano',   value:42, color:'#92400E' },
  { name:'Café Latte',       value:35, color:'#B45309' },
  { name:'Iced Matcha',      value:28, color:'#359A6F' },
  { name:'Caramel Macchiato',value:24, color:'#D97706' },
  { name:'Hot Choco',        value:16, color:'#78350F' },
  { name:'Others',           value:11, color:'#D1D5DB' },
];
export const cafeDailyRevenue = [
  { day:'Mon', revenue:21400 }, { day:'Tue', revenue:24600 }, { day:'Wed', revenue:22100 },
  { day:'Thu', revenue:26800 }, { day:'Fri', revenue:31200 }, { day:'Sat', revenue:38400 }, { day:'Today', revenue:28400 },
];
export const cafeBaristaSchedule = [
  { name:'Emilio Torres',  role:'Head Barista', shift:'6AM–2PM',  station:'Espresso Bar', status:'On Shift' },
  { name:'Rowena Gonzalez',role:'Barista',      shift:'6AM–2PM',  station:'Cold Brew',    status:'On Shift' },
  { name:'Arturo Flores',  role:'Barista',      shift:'6AM–2PM',  station:'Drive-Thru',   status:'On Shift' },
  { name:'Lolita Cruz',    role:'Barista',      shift:'2PM–10PM', station:'Espresso Bar', status:'Incoming' },
  { name:'Rodrigo Mendoza',role:'Barista',      shift:'2PM–10PM', station:'Cold Brew',    status:'Incoming' },
];

// ─── EMPLOYEE PORTAL DATA ─────────────────────────────────────────────────────
export const myLeaveBalance = [
  { type:'Vacation Leave',  used:7.5,  total:15, color:'#359A6F' },
  { type:'Sick Leave',      used:4,    total:10, color:'#3B82F6' },
  { type:'Emergency Leave', used:1,    total:3,  color:'#F59E0B' },
];
export const myRecentRequests = [
  { id:'REQ-089', type:'Leave',    subType:'Sick Leave',     period:'Apr 3',       status:'Approved', filed:'Apr 2' },
  { id:'REQ-078', type:'Overtime', subType:'Regular OT',    period:'Mar 28 +3hrs', status:'Approved', filed:'Mar 27' },
  { id:'REQ-062', type:'Leave',    subType:'Vacation Leave', period:'Mar 10–14',   status:'Approved', filed:'Mar 5' },
  { id:'REQ-055', type:'Undertime',subType:'Personal',       period:'Feb 22 –2hrs',status:'Rejected', filed:'Feb 21' },
];
export const myAttendanceWeek = [
  { day:'Mon Apr 7',  timeIn:'08:02', timeOut:'17:05', status:'Present', ot:0 },
  { day:'Tue Apr 8',  timeIn:'08:14', timeOut:'17:00', status:'Late',    ot:0 },
  { day:'Wed Apr 9',  timeIn:'07:58', timeOut:'19:00', status:'Present', ot:2 },
  { day:'Thu Apr 10', timeIn:'08:00', timeOut:'17:00', status:'Present', ot:0 },
  { day:'Fri Apr 11', timeIn:'08:05', timeOut:'17:03', status:'Present', ot:0 },
];
export const myPayslips = [
  { period:'April 1–15, 2026',    gross:'₱ 18,450.00', deductions:'₱ 2,812.00', net:'₱ 15,638.00', status:'Released' },
  { period:'March 16–31, 2026',   gross:'₱ 18,450.00', deductions:'₱ 2,812.00', net:'₱ 15,638.00', status:'Released' },
  { period:'March 1–15, 2026',    gross:'₱ 19,200.00', deductions:'₱ 2,950.00', net:'₱ 16,250.00', status:'Released' },
  { period:'February 16–28, 2026',gross:'₱ 18,450.00', deductions:'₱ 2,812.00', net:'₱ 15,638.00', status:'Released' },
];
export const myScheduleToday = [
  { time:'08:00 AM', task:'Morning Briefing',          type:'Meeting',  done:true  },
  { time:'09:00 AM', task:'Floor Operations',          type:'Shift',    done:true  },
  { time:'12:00 PM', task:'Lunch Break (1hr)',         type:'Break',    done:true  },
  { time:'01:00 PM', task:'Floor Operations',          type:'Shift',    done:false },
  { time:'03:30 PM', task:'Shift Handover Preparation',type:'Admin',    done:false },
  { time:'05:00 PM', task:'End of Shift',              type:'Shift',    done:false },
];
export const myPerformance = {
  total: 88,
  rank: 12,
  outOf: 75,
  attendance: 22, attendanceMax: 25,
  performance: 26, performanceMax: 30,
  teamwork: 18,  teamworkMax: 20,
  customer: 13,  customerMax: 15,
  compliance: 9, complianceMax: 10,
};
