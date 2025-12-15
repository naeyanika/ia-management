// Dummy data for IA Management - Internal Audit Management
// This is raw JavaScript data simulating real internal audit operations

// Auditor Team Members
export const auditorTeam = [
  { id: 1, name: 'Andre Perkasa', role: 'Senior Auditor', region: 'Jawa Barat', auditsCompleted: 24, performance: 98 },
  { id: 2, name: 'Sarah Wijaya', role: 'Lead Auditor', region: 'DKI Jakarta', auditsCompleted: 32, performance: 96 },
  { id: 3, name: 'Budi Santoso', role: 'Auditor', region: 'Jawa Tengah', auditsCompleted: 18, performance: 92 },
  { id: 4, name: 'Maya Lestari', role: 'Senior Auditor', region: 'Jawa Timur', auditsCompleted: 28, performance: 94 },
  { id: 5, name: 'Dedi Kurniawan', role: 'Auditor', region: 'Sumatera', auditsCompleted: 15, performance: 88 },
  { id: 6, name: 'Rina Putri', role: 'Junior Auditor', region: 'Kalimantan', auditsCompleted: 12, performance: 85 },
  { id: 7, name: 'Ahmad Fadli', role: 'Lead Auditor', region: 'Sulawesi', auditsCompleted: 22, performance: 91 },
  { id: 8, name: 'Linda Maharani', role: 'Auditor', region: 'Bali & NTT', auditsCompleted: 16, performance: 89 },
];

// Branch Data
export const branches = [
  { id: 1, name: 'Cabang Bandung', region: 'Jawa Barat', lastAudit: '2024-10-15', status: 'audited', rating: 'high' },
  { id: 2, name: 'Cabang Jakarta Pusat', region: 'DKI Jakarta', lastAudit: '2024-11-20', status: 'audited', rating: 'medium' },
  { id: 3, name: 'Cabang Semarang', region: 'Jawa Tengah', lastAudit: '2024-09-10', status: 'audited', rating: 'high' },
  { id: 4, name: 'Cabang Surabaya', region: 'Jawa Timur', lastAudit: '2024-12-01', status: 'audited', rating: 'low' },
  { id: 5, name: 'Cabang Medan', region: 'Sumatera', lastAudit: null, status: 'pending', rating: null },
  { id: 6, name: 'Cabang Balikpapan', region: 'Kalimantan', lastAudit: '2024-08-22', status: 'audited', rating: 'medium' },
  { id: 7, name: 'Cabang Makassar', region: 'Sulawesi', lastAudit: '2024-07-18', status: 'audited', rating: 'high' },
  { id: 8, name: 'Cabang Denpasar', region: 'Bali & NTT', lastAudit: null, status: 'pending', rating: null },
  { id: 9, name: 'Cabang Cirebon', region: 'Jawa Barat', lastAudit: '2024-11-05', status: 'audited', rating: 'medium' },
  { id: 10, name: 'Cabang Yogyakarta', region: 'Jawa Tengah', lastAudit: '2024-10-28', status: 'audited', rating: 'high' },
  { id: 11, name: 'Cabang Malang', region: 'Jawa Timur', lastAudit: '2024-09-30', status: 'audited', rating: 'medium' },
  { id: 12, name: 'Cabang Palembang', region: 'Sumatera', lastAudit: '2024-06-15', status: 'audited', rating: 'low' },
];

// Monthly Audit Data
export const monthlyAuditData = [
  { month: 'Jan', regularAudit: 12, specialAudit: 3, target: 15 },
  { month: 'Feb', regularAudit: 14, specialAudit: 2, target: 15 },
  { month: 'Mar', regularAudit: 16, specialAudit: 4, target: 18 },
  { month: 'Apr', regularAudit: 13, specialAudit: 1, target: 15 },
  { month: 'May', regularAudit: 18, specialAudit: 5, target: 20 },
  { month: 'Jun', regularAudit: 15, specialAudit: 3, target: 18 },
  { month: 'Jul', regularAudit: 17, specialAudit: 2, target: 18 },
  { month: 'Aug', regularAudit: 19, specialAudit: 4, target: 20 },
  { month: 'Sep', regularAudit: 16, specialAudit: 6, target: 20 },
  { month: 'Oct', regularAudit: 20, specialAudit: 3, target: 22 },
  { month: 'Nov', regularAudit: 18, specialAudit: 5, target: 22 },
  { month: 'Dec', regularAudit: 22, specialAudit: 4, target: 25 },
];

// Regional Audit Performance
export const regionData = [
  { region: 'Jawa Barat', totalBranches: 25, audited: 22, pending: 3, fraudCases: 2, completion: 88 },
  { region: 'DKI Jakarta', totalBranches: 18, audited: 18, pending: 0, fraudCases: 1, completion: 100 },
  { region: 'Jawa Tengah', totalBranches: 20, audited: 17, pending: 3, fraudCases: 3, completion: 85 },
  { region: 'Jawa Timur', totalBranches: 22, audited: 19, pending: 3, fraudCases: 4, completion: 86 },
  { region: 'Sumatera', totalBranches: 15, audited: 10, pending: 5, fraudCases: 2, completion: 67 },
  { region: 'Kalimantan', totalBranches: 10, audited: 8, pending: 2, fraudCases: 1, completion: 80 },
  { region: 'Sulawesi', totalBranches: 8, audited: 7, pending: 1, fraudCases: 0, completion: 88 },
  { region: 'Bali & NTT', totalBranches: 6, audited: 4, pending: 2, fraudCases: 1, completion: 67 },
];

// Recent Work Papers
export const recentWorkPapers = [
  { 
    id: 'WP-001', 
    branchName: 'Cabang Bandung', 
    auditType: 'regular', 
    startDate: '2024-12-01',
    endDate: '2024-12-10',
    rating: 'high',
    auditors: ['Andre Perkasa', 'Budi Santoso'],
    status: 'completed',
    findings: 3
  },
  { 
    id: 'WP-002', 
    branchName: 'Cabang Surabaya', 
    auditType: 'fraud', 
    startDate: '2024-11-25',
    endDate: '2024-12-05',
    rating: 'low',
    auditors: ['Maya Lestari', 'Sarah Wijaya'],
    fraudAmount: 125000000,
    fraudStaff: 'Kasir A',
    status: 'completed',
    findings: 8
  },
  { 
    id: 'WP-003', 
    branchName: 'Cabang Jakarta Pusat', 
    auditType: 'regular', 
    startDate: '2024-11-15',
    endDate: '2024-11-20',
    rating: 'medium',
    auditors: ['Sarah Wijaya'],
    status: 'completed',
    findings: 5
  },
  { 
    id: 'WP-004', 
    branchName: 'Cabang Semarang', 
    auditType: 'regular', 
    startDate: '2024-12-08',
    endDate: null,
    rating: null,
    auditors: ['Budi Santoso', 'Rina Putri'],
    status: 'ongoing',
    findings: 2
  },
  { 
    id: 'WP-005', 
    branchName: 'Cabang Cirebon', 
    auditType: 'fraud', 
    startDate: '2024-11-01',
    endDate: '2024-11-10',
    rating: 'low',
    auditors: ['Andre Perkasa', 'Ahmad Fadli'],
    fraudAmount: 85000000,
    fraudStaff: 'Teller B',
    status: 'completed',
    findings: 6
  },
  { 
    id: 'WP-006', 
    branchName: 'Cabang Yogyakarta', 
    auditType: 'regular', 
    startDate: '2024-10-20',
    endDate: '2024-10-28',
    rating: 'high',
    auditors: ['Maya Lestari'],
    status: 'completed',
    findings: 1
  },
  { 
    id: 'WP-007', 
    branchName: 'Cabang Medan', 
    auditType: 'regular', 
    startDate: '2024-12-10',
    endDate: null,
    rating: null,
    auditors: ['Dedi Kurniawan', 'Linda Maharani'],
    status: 'ongoing',
    findings: 0
  },
  { 
    id: 'WP-008', 
    branchName: 'Cabang Makassar', 
    auditType: 'regular', 
    startDate: '2024-07-10',
    endDate: '2024-07-18',
    rating: 'high',
    auditors: ['Ahmad Fadli'],
    status: 'completed',
    findings: 2
  },
];

// Fraud Cases (Special Audit)
export const fraudCases = [
  { 
    id: 'FR-001', 
    branchName: 'Cabang Surabaya', 
    fraudStaff: 'Kasir A',
    position: 'Kasir',
    fraudAmount: 125000000,
    discoveryDate: '2024-11-25',
    status: 'investigation',
    auditors: ['Maya Lestari', 'Sarah Wijaya']
  },
  { 
    id: 'FR-002', 
    branchName: 'Cabang Cirebon', 
    fraudStaff: 'Teller B',
    position: 'Teller',
    fraudAmount: 85000000,
    discoveryDate: '2024-11-01',
    status: 'resolved',
    auditors: ['Andre Perkasa', 'Ahmad Fadli']
  },
  { 
    id: 'FR-003', 
    branchName: 'Cabang Palembang', 
    fraudStaff: 'AO C',
    position: 'Account Officer',
    fraudAmount: 250000000,
    discoveryDate: '2024-06-10',
    status: 'resolved',
    auditors: ['Dedi Kurniawan']
  },
  { 
    id: 'FR-004', 
    branchName: 'Cabang Bandung', 
    fraudStaff: 'Admin D',
    position: 'Admin Kredit',
    fraudAmount: 45000000,
    discoveryDate: '2024-09-15',
    status: 'resolved',
    auditors: ['Andre Perkasa', 'Budi Santoso']
  },
  { 
    id: 'FR-005', 
    branchName: 'Cabang Denpasar', 
    fraudStaff: 'CS E',
    position: 'Customer Service',
    fraudAmount: 32000000,
    discoveryDate: '2024-10-20',
    status: 'investigation',
    auditors: ['Linda Maharani']
  },
];

// Audit Rating Distribution
export const ratingDistribution = [
  { rating: 'High', count: 45, percentage: 45, color: '#22c55e' },
  { rating: 'Medium', count: 35, percentage: 35, color: '#f59e0b' },
  { rating: 'Low', count: 20, percentage: 20, color: '#ef4444' },
];

// KPI Data
export const kpiData = {
  totalBranches: 124,
  auditedBranches: 105,
  pendingBranches: 19,
  regularAudits: 200,
  specialAudits: 42,
  totalAudits: 242,
  auditTarget: 250,
  completionRate: 96.8,
  totalFraudAmount: 537000000,
  totalFraudCases: 14,
  avgAuditDuration: 8.5, // days
  findingsResolved: 89, // percentage
};

// Activity Timeline
export const activityTimeline = [
  { id: 1, type: 'audit_completed', title: 'Audit Selesai', description: 'Audit Cabang Bandung telah selesai dengan rating High', time: '2 jam lalu', icon: 'check' },
  { id: 2, type: 'fraud_detected', title: 'Fraud Terdeteksi', description: 'Temuan fraud di Cabang Surabaya senilai Rp 125 juta', time: '5 jam lalu', icon: 'alert' },
  { id: 3, type: 'work_paper', title: 'Kertas Kerja Diupload', description: 'LHA Cabang Jakarta Pusat sudah diupload', time: '1 hari lalu', icon: 'file' },
  { id: 4, type: 'audit_started', title: 'Audit Dimulai', description: 'Tim mulai audit Cabang Semarang', time: '2 hari lalu', icon: 'play' },
  { id: 5, type: 'finding_resolved', title: 'Temuan Diselesaikan', description: '3 temuan Cabang Cirebon sudah ditindaklanjuti', time: '3 hari lalu', icon: 'check-circle' },
  { id: 6, type: 'assignment', title: 'Surat Tugas Terbit', description: 'ST audit Cabang Medan untuk Dedi & Linda', time: '4 hari lalu', icon: 'document' },
];

// Notifications
export const notifications = [
  { id: 1, title: 'Audit Target Alert', message: 'Target audit bulan ini tinggal 8 cabang lagi', type: 'warning', unread: true },
  { id: 2, title: 'Fraud Case Update', message: 'Kasus fraud Cabang Surabaya perlu review', type: 'danger', unread: true },
  { id: 3, title: 'Kertas Kerja Pending', message: '3 kertas kerja menunggu approval QA', type: 'info', unread: true },
  { id: 4, title: 'Audit Completed', message: 'Audit Cabang Yogyakarta selesai dengan rating High', type: 'success', unread: false },
];

// Quick Stats for Cards
export const quickStats = [
  { 
    id: 1, 
    title: 'Total Cabang', 
    value: 124, 
    previousValue: 118, 
    format: 'number',
    icon: 'building',
    trend: 'up',
    trendValue: 5.1 
  },
  { 
    id: 2, 
    title: 'Cabang Teraudit', 
    value: 105, 
    previousValue: 92, 
    format: 'number',
    icon: 'check-circle',
    trend: 'up',
    trendValue: 14.1 
  },
  { 
    id: 3, 
    title: 'Audit Khusus', 
    value: 42, 
    previousValue: 35, 
    format: 'number',
    icon: 'search',
    trend: 'up',
    trendValue: 20 
  },
  { 
    id: 4, 
    title: 'Total Fraud', 
    value: 537000000, 
    previousValue: 420000000, 
    format: 'currency',
    icon: 'alert-triangle',
    trend: 'up',
    trendValue: 27.9 
  },
];

// Document Completion Checklist
export const documentChecklist = {
  regular: [
    { key: 'dapa', label: 'DAPA', alias: 'Data Persiapan Audit' },
    { key: 'assignment_letter', label: 'Surat Tugas', alias: 'ST' },
    { key: 'entrance_agenda', label: 'Entrance Agenda', alias: 'EA' },
    { key: 'entrance_attendance', label: 'Absensi Entrance', alias: 'AE' },
    { key: 'audit_working_papers', label: 'Kertas Kerja', alias: 'KK' },
    { key: 'exit_meeting_minutes', label: 'BA Exit Meeting', alias: 'BA' },
    { key: 'exit_attendance_list', label: 'Absensi Exit', alias: 'AX' },
    { key: 'audit_result_letter', label: 'LHA', alias: 'Laporan Hasil Audit' },
    { key: 'rta', label: 'RTA', alias: 'Rekomendasi Tindak Lanjut' },
  ],
  fraud: [
    { key: 'data_preparation', label: 'Data Persiapan', alias: 'DP' },
    { key: 'assignment_letter', label: 'Surat Tugas', alias: 'ST' },
    { key: 'audit_working_papers', label: 'Kertas Kerja', alias: 'KK' },
    { key: 'audit_report', label: 'SHA', alias: 'Surat Hasil Audit' },
    { key: 'detailed_findings', label: 'RTA', alias: 'Rincian Temuan' },
  ],
};

// User roles for demo
export const demoUsers = [
  { id: 1, email: 'admin@naeyanika.com', password: 'admin123', name: 'Super Admin', role: 'superadmin', avatar: null },
  { id: 2, email: 'manager@naeyanika.com', password: 'manager123', name: 'Manager Audit', role: 'manager', avatar: null },
  { id: 3, email: 'qa@naeyanika.com', password: 'qa123', name: 'QA Officer', role: 'qa', avatar: null },
  { id: 4, email: 'auditor@naeyanika.com', password: 'auditor123', name: 'Auditor', role: 'user', avatar: null },
];

// Chart color themes
export const chartColors = {
  primary: ['#667eea', '#764ba2', '#f093fb', '#f5576c', '#4facfe'],
  audit: ['#50C878', '#e74c3c'], // green for regular, red for special/fraud
  rating: ['#22c55e', '#f59e0b', '#ef4444'], // high, medium, low
};

// Helper function to format currency (Indonesian Rupiah)
export const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};

// Helper function to format number
export const formatNumber = (value: number): string => {
  return new Intl.NumberFormat('id-ID').format(value);
};

// Helper function to format percentage
export const formatPercent = (value: number): string => {
  return `${value.toFixed(1)}%`;
};

// Helper function to format date
export const formatDate = (dateString: string | null): string => {
  if (!dateString) return '-';
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date);
};

// Get rating color
export const getRatingColor = (rating: string | null): string => {
  const colors: Record<string, string> = {
    high: '#22c55e',
    medium: '#f59e0b',
    low: '#ef4444',
  };
  return colors[rating || ''] || '#6b7280';
};

// Get status color
export const getStatusColor = (status: string): string => {
  const colors: Record<string, string> = {
    completed: '#22c55e',
    ongoing: '#3b82f6',
    pending: '#f59e0b',
    investigation: '#ef4444',
    resolved: '#22c55e',
  };
  return colors[status] || '#6b7280';
};

// Get audit type label
export const getAuditTypeLabel = (type: string): string => {
  return type === 'fraud' ? 'Audit Khusus' : 'Audit Regular';
};
