import {
    AlertTriangle,
    Calendar,
    CheckCircle,
    ChevronDown,
    Clock,
    DollarSign,
    Download,
    Eye,
    FileText,
    Search,
    User
} from 'lucide-react';
import { useState } from 'react';
import {
    formatCurrency,
    formatDate,
    fraudCases,
    getStatusColor,
} from '../data/dummyData';

export default function FraudCases() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filteredCases = fraudCases.filter(fc => {
    const matchSearch = fc.branchName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                       fc.fraudStaff.toLowerCase().includes(searchQuery.toLowerCase());
    const matchStatus = filterStatus === 'all' || fc.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const totalFraud = fraudCases.reduce((sum, fc) => sum + fc.fraudAmount, 0);
  const investigationCount = fraudCases.filter(fc => fc.status === 'investigation').length;
  const resolvedCount = fraudCases.filter(fc => fc.status === 'resolved').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Kasus Fraud</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Monitoring dan tracking kasus fraud di seluruh cabang
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
          <Download className="w-4 h-4" />
          Export Laporan
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-xl p-5 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-red-100">Total Nilai Fraud</p>
              <p className="text-2xl font-bold mt-1">{formatCurrency(totalFraud)}</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
              <DollarSign className="w-6 h-6" />
            </div>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-5 border border-gray-100 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Kasus</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{fraudCases.length}</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-5 border border-gray-100 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Dalam Investigasi</p>
              <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400 mt-1">{investigationCount}</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-yellow-100 dark:bg-yellow-900/30 flex items-center justify-center">
              <Clock className="w-6 h-6 text-yellow-600" />
            </div>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-5 border border-gray-100 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Kasus Selesai</p>
              <p className="text-2xl font-bold text-green-600 dark:text-green-400 mt-1">{resolvedCount}</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-4 border border-gray-100 dark:border-gray-700">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Cari cabang atau nama pelaku..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-sm bg-gray-50 dark:bg-gray-700 rounded-xl border-0 focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-4 py-2 text-sm bg-gray-50 dark:bg-gray-700 rounded-xl border-0 focus:ring-2 focus:ring-indigo-500"
          >
            <option value="all">Semua Status</option>
            <option value="investigation">Dalam Investigasi</option>
            <option value="resolved">Selesai</option>
          </select>
        </div>
      </div>

      {/* Fraud Cards */}
      <div className="space-y-4">
        {filteredCases.map((fraud) => (
          <div
            key={fraud.id}
            className="bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700 overflow-hidden"
          >
            <div
              className="p-6 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-700/30 transition-colors"
              onClick={() => setExpandedId(expandedId === fraud.id ? null : fraud.id)}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                    <AlertTriangle className="w-6 h-6 text-red-600" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-500">{fraud.id}</span>
                      <span
                        className="px-2 py-0.5 rounded-full text-xs font-medium"
                        style={{
                          backgroundColor: `${getStatusColor(fraud.status)}20`,
                          color: getStatusColor(fraud.status),
                        }}
                      >
                        {fraud.status === 'investigation' ? 'Investigasi' : 'Selesai'}
                      </span>
                    </div>
                    <p className="font-semibold text-gray-900 dark:text-white text-lg">{fraud.branchName}</p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <p className="text-sm text-gray-500">Nilai Fraud</p>
                    <p className="text-xl font-bold text-red-600 dark:text-red-400">
                      {formatCurrency(fraud.fraudAmount)}
                    </p>
                  </div>
                  <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${expandedId === fraud.id ? 'rotate-180' : ''}`} />
                </div>
              </div>
            </div>

            {/* Expanded Content */}
            {expandedId === fraud.id && (
              <div className="px-6 pb-6 border-t border-gray-100 dark:border-gray-700">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
                  <div className="space-y-4">
                    <h4 className="text-sm font-semibold text-gray-900 dark:text-white">Informasi Pelaku</h4>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 text-sm">
                        <User className="w-4 h-4 text-gray-400" />
                        <div>
                          <p className="text-gray-500">Nama</p>
                          <p className="font-medium text-gray-900 dark:text-white">{fraud.fraudStaff}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 text-sm">
                        <FileText className="w-4 h-4 text-gray-400" />
                        <div>
                          <p className="text-gray-500">Posisi</p>
                          <p className="font-medium text-gray-900 dark:text-white">{fraud.position}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h4 className="text-sm font-semibold text-gray-900 dark:text-white">Detail Audit</h4>
                    <div className="space-y-3">
                      <div className="flex items-center gap-3 text-sm">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        <div>
                          <p className="text-gray-500">Tanggal Ditemukan</p>
                          <p className="font-medium text-gray-900 dark:text-white">{formatDate(fraud.discoveryDate)}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <h4 className="text-sm font-semibold text-gray-900 dark:text-white">Tim Auditor</h4>
                    <div className="flex flex-wrap gap-2">
                      {fraud.auditors.map((auditor, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 text-xs font-medium bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400 rounded-full"
                        >
                          {auditor}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="flex gap-3 mt-6">
                  <button className="flex items-center gap-2 px-4 py-2 text-sm text-white bg-indigo-600 rounded-xl hover:bg-indigo-700 transition-colors">
                    <Eye className="w-4 h-4" />
                    Lihat Detail
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 rounded-xl hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
                    <Download className="w-4 h-4" />
                    Download Laporan
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
