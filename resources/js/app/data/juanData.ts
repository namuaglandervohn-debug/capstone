// ─── Juan Dela Cruz — Employee ID: EMP-123 ───────────────────────────────────
// All data in this file is strictly scoped to this employee.

export const JUAN = {
  id: "EMP-123",
  name: "Juan Dela Cruz",
  initials: "JD",
  position: "Server",
  department: "Service",
  outlet: "Café Buenaventura",
  email: "juan.delacruz@buenaventura.ph",
  phone: "0917-234-5678",
  address: "Blk 4 Lot 9, Mabini St., Lipa City, Batangas",
  sss: "33-4567890-1",
  philhealth: "1234-5678-9",
  pagibig: "1212-3434-5656",
  tin: "234-567-890",
  employmentType: "Regular" as const,
  joinDate: "2023-02-14",
  dailyRate: 820,
  monthlyBasic: 18_450,
  directManager: "Cynthia Reyes",
  hrOfficer: "Ana Reyes",
  generalManager: "Carlos Mendoza",
};

// ─── Juan's Leave Balance ─────────────────────────────────────────────────────
export const juanLeaveBalance = [
  {
    type: "Vacation Leave",
    used: 5,
    total: 15,
    color: "#359A6F",
  },
  { type: "Sick Leave", used: 3, total: 10, color: "#3B82F6" },
  {
    type: "Emergency Leave",
    used: 0,
    total: 3,
    color: "#F59E0B",
  },
];

// ─── Juan's Requests (requester_id: EMP-123) ─────────────────────────────────
export type RequestType = "Leave" | "Overtime" | "Undertime";
export type RequestStatus = "Approved" | "Pending" | "Rejected";

export interface JuanRequest {
  id: string;
  requesterId: "EMP-123";
  type: RequestType;
  subType: string;
  dateSubmitted: string;
  period: string;
  daysOrHours: string;
  reason: string;
  approverName: string; // immediate approver (Supervisor / HR / GM depending on level)
  supervisorStatus: RequestStatus | "N/A";
  hrStatus: RequestStatus | "Pending" | "N/A";
  gmStatus: RequestStatus | "Pending" | "N/A";
  overallStatus: RequestStatus;
  remarks: string;
}

export const juanRequests: JuanRequest[] = [
  {
    id: "REQ-2026-041",
    requesterId: "EMP-123",
    type: "Leave",
    subType: "Sick Leave",
    dateSubmitted: "2026-04-02",
    period: "Apr 3, 2026",
    daysOrHours: "1 day",
    reason:
      "Fever and flu symptoms. Doctor's certificate attached.",
    approverName: "Cynthia Reyes",
    supervisorStatus: "Approved",
    hrStatus: "Approved",
    gmStatus: "N/A",
    overallStatus: "Approved",
    remarks: "Approved. Rest well.",
  },
  {
    id: "REQ-2026-038",
    requesterId: "EMP-123",
    type: "Overtime",
    subType: "Regular OT",
    dateSubmitted: "2026-03-27",
    period: "Mar 28, 2026",
    daysOrHours: "3 hrs (5PM–8PM)",
    reason:
      "Café event setup for corporate booking — extra hands needed.",
    approverName: "Cynthia Reyes",
    supervisorStatus: "Approved",
    hrStatus: "Approved",
    gmStatus: "N/A",
    overallStatus: "Approved",
    remarks: "OT pay will be included in next payroll.",
  },
  {
    id: "REQ-2026-031",
    requesterId: "EMP-123",
    type: "Leave",
    subType: "Vacation Leave",
    dateSubmitted: "2026-03-05",
    period: "Mar 10–14, 2026",
    daysOrHours: "5 days",
    reason: "Out-of-town family gathering (Semana Santa).",
    approverName: "Cynthia Reyes",
    supervisorStatus: "Approved",
    hrStatus: "Approved",
    gmStatus: "N/A",
    overallStatus: "Approved",
    remarks: "Approved. Enjoy your break!",
  },
  {
    id: "REQ-2026-025",
    requesterId: "EMP-123",
    type: "Undertime",
    subType: "Personal",
    dateSubmitted: "2026-02-21",
    period: "Feb 22, 2026",
    daysOrHours: "2 hrs (3PM–5PM)",
    reason: "Bank appointment for housing loan application.",
    approverName: "Cynthia Reyes",
    supervisorStatus: "Rejected",
    hrStatus: "N/A",
    gmStatus: "N/A",
    overallStatus: "Rejected",
    remarks:
      "Denied — peak café hours. Please refile on a non-peak day.",
  },
  {
    id: "REQ-2026-019",
    requesterId: "EMP-123",
    type: "Leave",
    subType: "Emergency Leave",
    dateSubmitted: "2026-02-03",
    period: "Feb 4–5, 2026",
    daysOrHours: "2 days",
    reason:
      "Father was hospitalized. Hospital certificate submitted.",
    approverName: "Cynthia Reyes",
    supervisorStatus: "Approved",
    hrStatus: "Approved",
    gmStatus: "N/A",
    overallStatus: "Approved",
    remarks: "Approved. Our thoughts are with your family.",
  },
  {
    id: "REQ-2026-015",
    requesterId: "EMP-123",
    type: "Overtime",
    subType: "Holiday OT",
    dateSubmitted: "2026-01-22",
    period: "Jan 25, 2026",
    daysOrHours: "8 hrs (full day)",
    reason:
      "Chinese New Year operational requirements — café remained open.",
    approverName: "Ana Reyes",
    supervisorStatus: "Approved",
    hrStatus: "Approved",
    gmStatus: "Approved",
    overallStatus: "Approved",
    remarks:
      "Holiday OT rate applies (x2). Included in Feb payroll.",
  },
  {
    id: "REQ-2026-009",
    requesterId: "EMP-123",
    type: "Leave",
    subType: "Sick Leave",
    dateSubmitted: "2026-01-08",
    period: "Jan 9, 2026",
    daysOrHours: "1 day",
    reason: "Migraine and nausea. Unable to report.",
    approverName: "Cynthia Reyes",
    supervisorStatus: "Approved",
    hrStatus: "Approved",
    gmStatus: "N/A",
    overallStatus: "Approved",
    remarks: "Approved.",
  },
  {
    id: "REQ-2026-003",
    requesterId: "EMP-123",
    type: "Overtime",
    subType: "Regular OT",
    dateSubmitted: "2026-01-02",
    period: "Jan 3, 2026",
    daysOrHours: "2 hrs (5PM–7PM)",
    reason:
      "New Year's operations — rush of walk-in guests post-holiday.",
    approverName: "Cynthia Reyes",
    supervisorStatus: "Pending",
    hrStatus: "Pending",
    gmStatus: "N/A",
    overallStatus: "Pending",
    remarks: "Under review.",
  },
];

// ─── Juan's Attendance Logs (employee_id: EMP-123) ───────────────────────────
export type AttendanceFlag =
  | "On Time"
  | "Late"
  | "Overtime"
  | "Late + OT"
  | "On Leave"
  | "Rest Day";

export interface JuanAttendance {
  date: string; // ISO yyyy-mm-dd
  dayLabel: string; // e.g., 'Mon Apr 7'
  timeIn: string | null;
  timeOut: string | null;
  regularHours: number;
  overtimeHours: number;
  tardiness: number; // minutes late
  flag: AttendanceFlag;
  remarks: string;
}

export const juanAttendanceLogs: JuanAttendance[] = [
  // ── April 2026 ──
  {
    date: "2026-04-14",
    dayLabel: "Tue Apr 14",
    timeIn: "08:05",
    timeOut: null,
    regularHours: 0,
    overtimeHours: 0,
    tardiness: 5,
    flag: "On Time",
    remarks: "Still on shift",
  },
  {
    date: "2026-04-11",
    dayLabel: "Sat Apr 11",
    timeIn: "08:00",
    timeOut: "17:02",
    regularHours: 9,
    overtimeHours: 0,
    tardiness: 0,
    flag: "On Time",
    remarks: "",
  },
  {
    date: "2026-04-10",
    dayLabel: "Fri Apr 10",
    timeIn: "08:02",
    timeOut: "17:00",
    regularHours: 8.9,
    overtimeHours: 0,
    tardiness: 2,
    flag: "On Time",
    remarks: "",
  },
  {
    date: "2026-04-09",
    dayLabel: "Thu Apr 9",
    timeIn: "07:58",
    timeOut: "19:00",
    regularHours: 9,
    overtimeHours: 2,
    tardiness: 0,
    flag: "Overtime",
    remarks: "OT: Café evening event",
  },
  {
    date: "2026-04-08",
    dayLabel: "Wed Apr 8",
    timeIn: "08:14",
    timeOut: "17:00",
    regularHours: 8.7,
    overtimeHours: 0,
    tardiness: 14,
    flag: "Late",
    remarks: "Traffic delay",
  },
  {
    date: "2026-04-07",
    dayLabel: "Tue Apr 7",
    timeIn: "08:02",
    timeOut: "17:05",
    regularHours: 9,
    overtimeHours: 0,
    tardiness: 2,
    flag: "On Time",
    remarks: "",
  },
  {
    date: "2026-04-06",
    dayLabel: "Mon Apr 6",
    timeIn: null,
    timeOut: null,
    regularHours: 0,
    overtimeHours: 0,
    tardiness: 0,
    flag: "Rest Day",
    remarks: "Scheduled day off",
  },
  {
    date: "2026-04-05",
    dayLabel: "Sun Apr 5",
    timeIn: null,
    timeOut: null,
    regularHours: 0,
    overtimeHours: 0,
    tardiness: 0,
    flag: "Rest Day",
    remarks: "Scheduled day off",
  },
  {
    date: "2026-04-04",
    dayLabel: "Sat Apr 4",
    timeIn: "08:01",
    timeOut: "17:00",
    regularHours: 9,
    overtimeHours: 0,
    tardiness: 1,
    flag: "On Time",
    remarks: "",
  },
  {
    date: "2026-04-03",
    dayLabel: "Fri Apr 3",
    timeIn: null,
    timeOut: null,
    regularHours: 0,
    overtimeHours: 0,
    tardiness: 0,
    flag: "On Leave",
    remarks: "Sick Leave — Approved",
  },
  {
    date: "2026-04-02",
    dayLabel: "Thu Apr 2",
    timeIn: "08:00",
    timeOut: "17:01",
    regularHours: 9,
    overtimeHours: 0,
    tardiness: 0,
    flag: "On Time",
    remarks: "",
  },
  {
    date: "2026-04-01",
    dayLabel: "Wed Apr 1",
    timeIn: "08:10",
    timeOut: "17:00",
    regularHours: 8.8,
    overtimeHours: 0,
    tardiness: 10,
    flag: "Late",
    remarks: "Alarm malfunction",
  },
  // ── March 2026 ──
  {
    date: "2026-03-31",
    dayLabel: "Mon Mar 31",
    timeIn: "08:01",
    timeOut: "17:00",
    regularHours: 9,
    overtimeHours: 0,
    tardiness: 1,
    flag: "On Time",
    remarks: "",
  },
  {
    date: "2026-03-30",
    dayLabel: "Sun Mar 30",
    timeIn: null,
    timeOut: null,
    regularHours: 0,
    overtimeHours: 0,
    tardiness: 0,
    flag: "Rest Day",
    remarks: "",
  },
  {
    date: "2026-03-29",
    dayLabel: "Sat Mar 29",
    timeIn: "07:59",
    timeOut: "17:00",
    regularHours: 9,
    overtimeHours: 0,
    tardiness: 0,
    flag: "On Time",
    remarks: "",
  },
  {
    date: "2026-03-28",
    dayLabel: "Fri Mar 28",
    timeIn: "08:00",
    timeOut: "20:00",
    regularHours: 9,
    overtimeHours: 3,
    tardiness: 0,
    flag: "Overtime",
    remarks: "Approved OT — REQ-2026-038",
  },
  {
    date: "2026-03-27",
    dayLabel: "Thu Mar 27",
    timeIn: "08:03",
    timeOut: "17:00",
    regularHours: 8.9,
    overtimeHours: 0,
    tardiness: 3,
    flag: "On Time",
    remarks: "",
  },
  {
    date: "2026-03-26",
    dayLabel: "Wed Mar 26",
    timeIn: "08:00",
    timeOut: "17:00",
    regularHours: 9,
    overtimeHours: 0,
    tardiness: 0,
    flag: "On Time",
    remarks: "",
  },
  {
    date: "2026-03-25",
    dayLabel: "Tue Mar 25",
    timeIn: null,
    timeOut: null,
    regularHours: 0,
    overtimeHours: 0,
    tardiness: 0,
    flag: "Rest Day",
    remarks: "",
  },
  {
    date: "2026-03-24",
    dayLabel: "Mon Mar 24",
    timeIn: null,
    timeOut: null,
    regularHours: 0,
    overtimeHours: 0,
    tardiness: 0,
    flag: "Rest Day",
    remarks: "",
  },
  {
    date: "2026-03-14",
    dayLabel: "Fri Mar 14",
    timeIn: null,
    timeOut: null,
    regularHours: 0,
    overtimeHours: 0,
    tardiness: 0,
    flag: "On Leave",
    remarks: "Vacation Leave (5d)",
  },
  {
    date: "2026-03-13",
    dayLabel: "Thu Mar 13",
    timeIn: null,
    timeOut: null,
    regularHours: 0,
    overtimeHours: 0,
    tardiness: 0,
    flag: "On Leave",
    remarks: "Vacation Leave (5d)",
  },
  {
    date: "2026-03-12",
    dayLabel: "Wed Mar 12",
    timeIn: null,
    timeOut: null,
    regularHours: 0,
    overtimeHours: 0,
    tardiness: 0,
    flag: "On Leave",
    remarks: "Vacation Leave (5d)",
  },
  {
    date: "2026-03-11",
    dayLabel: "Tue Mar 11",
    timeIn: null,
    timeOut: null,
    regularHours: 0,
    overtimeHours: 0,
    tardiness: 0,
    flag: "On Leave",
    remarks: "Vacation Leave (5d)",
  },
  {
    date: "2026-03-10",
    dayLabel: "Mon Mar 10",
    timeIn: null,
    timeOut: null,
    regularHours: 0,
    overtimeHours: 0,
    tardiness: 0,
    flag: "On Leave",
    remarks: "Vacation Leave (5d)",
  },
];

// ─── Monthly Summary (derived) ────────────────────────────────────────────────
export const juanMonthlySummary = {
  month: "April 2026",
  workingDays: 22,
  daysPresent: 10, // so far this month
  daysAbsent: 0,
  daysLate: 2,
  daysOnLeave: 1,
  totalRegHours: 83.6,
  totalOTHours: 2,
  totalTardiness: 31, // minutes
};

// ─── Juan's Payslip History ───────────────────────────────────────────────────
export interface JuanPayslip {
  id: string;
  period: string;
  periodStart: string;
  periodEnd: string;
  releaseDate: string;
  daysWorked: number;
  regularHours: number;
  otHours: number;
  otPay: number;
  basicPay: number;
  grossPay: number;
  sss: number;
  philhealth: number;
  pagibig: number;
  withholding: number;
  totalDeductions: number;
  netPay: number;
  status: "Released" | "Processing";
}

export const juanPayslips: JuanPayslip[] = [
  {
    id: "PAY-2026-08",
    period: "April 1–15, 2026",
    periodStart: "2026-04-01",
    periodEnd: "2026-04-15",
    releaseDate: "2026-04-15",
    daysWorked: 10,
    regularHours: 83.6,
    otHours: 2,
    otPay: 1_025.0,
    basicPay: 9_225.0,
    grossPay: 10_250.0,
    sss: 290.65,
    philhealth: 225.0,
    pagibig: 50.0,
    withholding: 840.35,
    totalDeductions: 1_406.0,
    netPay: 8_844.0,
    status: "Released",
  },
  {
    id: "PAY-2026-07",
    period: "March 16–31, 2026",
    periodStart: "2026-03-16",
    periodEnd: "2026-03-31",
    releaseDate: "2026-03-31",
    daysWorked: 13,
    regularHours: 103.0,
    otHours: 3,
    otPay: 1_537.5,
    basicPay: 11_992.5,
    grossPay: 13_530.0,
    sss: 581.3,
    philhealth: 450.0,
    pagibig: 100.0,
    withholding: 1_680.7,
    totalDeductions: 2_812.0,
    netPay: 10_718.0,
    status: "Released",
  },
  {
    id: "PAY-2026-06",
    period: "March 1–15, 2026",
    periodStart: "2026-03-01",
    periodEnd: "2026-03-15",
    releaseDate: "2026-03-15",
    daysWorked: 9,
    regularHours: 81.0,
    otHours: 0,
    otPay: 0,
    basicPay: 9_225.0,
    grossPay: 9_225.0,
    sss: 581.3,
    philhealth: 450.0,
    pagibig: 100.0,
    withholding: 818.7,
    totalDeductions: 1_950.0,
    netPay: 7_275.0,
    status: "Released",
  },
  {
    id: "PAY-2026-05",
    period: "February 16–28, 2026",
    periodStart: "2026-02-16",
    periodEnd: "2026-02-28",
    releaseDate: "2026-02-28",
    daysWorked: 11,
    regularHours: 99.0,
    otHours: 0,
    otPay: 0,
    basicPay: 9_225.0,
    grossPay: 9_225.0,
    sss: 581.3,
    philhealth: 450.0,
    pagibig: 100.0,
    withholding: 818.7,
    totalDeductions: 1_950.0,
    netPay: 7_275.0,
    status: "Released",
  },
  {
    id: "PAY-2026-04",
    period: "February 1–15, 2026",
    periodStart: "2026-02-01",
    periodEnd: "2026-02-15",
    releaseDate: "2026-02-15",
    daysWorked: 10,
    regularHours: 90.0,
    otHours: 0,
    otPay: 0,
    basicPay: 9_225.0,
    grossPay: 9_225.0,
    sss: 581.3,
    philhealth: 450.0,
    pagibig: 100.0,
    withholding: 818.7,
    totalDeductions: 1_950.0,
    netPay: 7_275.0,
    status: "Released",
  },
  {
    id: "PAY-2026-03",
    period: "January 16–31, 2026",
    periodStart: "2026-01-16",
    periodEnd: "2026-01-31",
    releaseDate: "2026-01-31",
    daysWorked: 14,
    regularHours: 126.0,
    otHours: 8,
    otPay: 8_200.0, // holiday OT x2
    basicPay: 11_480.0,
    grossPay: 19_680.0,
    sss: 581.3,
    philhealth: 450.0,
    pagibig: 100.0,
    withholding: 2_890.7,
    totalDeductions: 4_022.0,
    netPay: 15_658.0,
    status: "Released",
  },
];

// ─── Juan's Performance (scoped) ─────────────────────────────────────────────
export const juanPerformance = {
  period: "March 2026",
  total: 88,
  rank: 7,
  outOf: 15, // only within Café Buenaventura
  attendance: 22,
  attendanceMax: 25,
  performance: 26,
  performanceMax: 30,
  teamwork: 18,
  teamworkMax: 20,
  customer: 13,
  customerMax: 15,
  compliance: 9,
  complianceMax: 10,
  eomNominated: false,
};

// ─── Juan's Today's Schedule ──────────────────────────────────────────────────
export const juanScheduleToday = [
  {
    time: "08:00 AM",
    task: "Morning Team Briefing",
    type: "Meeting",
    done: true,
  },
  {
    time: "09:00 AM",
    task: "Floor Operations — Section A",
    type: "Shift",
    done: true,
  },
  {
    time: "12:00 PM",
    task: "Lunch Break (1 hr)",
    type: "Break",
    done: true,
  },
  {
    time: "01:00 PM",
    task: "Floor Operations — Section B",
    type: "Shift",
    done: false,
  },
  {
    time: "03:00 PM",
    task: "Inventory Count Assistance",
    type: "Admin",
    done: false,
  },
  {
    time: "04:30 PM",
    task: "Cashier Assistance (relief)",
    type: "Shift",
    done: false,
  },
  {
    time: "05:00 PM",
    task: "End of Shift / Clock Out",
    type: "Shift",
    done: false,
  },
];

// ─── Employee-Specific Notifications ─────────────────────────────────────────
// These are ONLY for Juan Dela Cruz. No admin/global alerts are included.
import {
  CheckCircle2,
  CreditCard,
  Calendar,
  Bell,
  Clock,
  Star,
  AlertTriangle,
} from "lucide-react";

export const juanNotifications = [
  {
    id: 10,
    icon: CheckCircle2,
    iconColor: "#359A6F",
    iconBg: "#EBF5F0",
    title: "Leave Request Approved ✓",
    body: "Your Sick Leave request for April 3, 2026 has been approved by Cynthia Reyes.",
    time: "2 days ago",
    read: false,
  },
  {
    id: 11,
    icon: CreditCard,
    iconColor: "#3B82F6",
    iconBg: "#EFF6FF",
    title: "Payslip Released — Apr 1–15",
    body: "Your payslip for April 1–15, 2026 is now available. Net pay: ₱8,844.00.",
    time: "14 hrs ago",
    read: false,
  },
  {
    id: 12,
    icon: Calendar,
    iconColor: "#D97706",
    iconBg: "#FFFBEB",
    title: "New Shift Schedule Posted",
    body: "Your updated schedule for April 14–20 has been posted by your supervisor.",
    time: "1 day ago",
    read: false,
  },
  {
    id: 13,
    icon: Star,
    iconColor: "#8B5CF6",
    iconBg: "#F5F3FF",
    title: "Performance Review Reminder",
    body: "Please complete your self-assessment for Q1 2026 by Friday, April 18.",
    time: "3 days ago",
    read: true,
  },
  {
    id: 14,
    icon: AlertTriangle,
    iconColor: "#F59E0B",
    iconBg: "#FFF8EB",
    title: "Tardiness Notice",
    body: "You have accumulated 31 minutes of tardiness this month. Please ensure timely arrival.",
    time: "4 days ago",
    read: true,
  },
];