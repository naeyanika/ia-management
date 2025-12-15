import {
    Building2,
    CheckCircle,
    Clock,
    ExternalLink,
    Eye,
    MapPin,
    Plus,
    Search
} from 'lucide-react';
import { useState } from 'react';
import {
    branches,
    formatDate,
    getRatingColor,
} from '../data/dummyData';

export default function Branches() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterRegion, setFilterRegion] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const regions = ['all', ...new Set(branches.map(b => b.region))];

  const filteredBranches = branches.filter(branch => {
    const matchSearch = branch.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchRegion = filterRegion === 'all' || branch.region === filterRegion;
    const matchStatus = filterStatus === 'all' || branch.status === filterStatus;
    return matchSearch && matchRegion && matchStatus;
  });

  const auditedCount = branches.filter(b => b.status === 'audited').length;
  const pendingCount = branches.filter(b => b.status === 'pending').length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Direktori Cabang</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Daftar seluruh cabang dan status audit
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 text-sm text-white bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all hover:shadow-lg">
          <Plus className="w-4 h-4" />
          Tambah Cabang
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-5 border border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center">
              <Building2 className="w-6 h-6 text-indigo-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Total Cabang</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{branches.length}</p>
            </div>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-5 border border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Sudah Diaudit</p>
              <p className="text-2xl font-bold text-green-600">{auditedCount}</p>
            </div>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-5 border border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-yellow-100 dark:bg-yellow-900/30 flex items-center justify-center">
              <Clock className="w-6 h-6 text-yellow-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Belum Diaudit</p>
              <p className="text-2xl font-bold text-yellow-600">{pendingCount}</p>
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
              placeholder="Cari nama cabang..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-sm bg-gray-50 dark:bg-gray-700 rounded-xl border-0 focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div className="flex gap-3">
            <select
              value={filterRegion}
              onChange={(e) => setFilterRegion(e.target.value)}
              className="px-4 py-2 text-sm bg-gray-50 dark:bg-gray-700 rounded-xl border-0 focus:ring-2 focus:ring-indigo-500"
            >
              <option value="all">Semua Wilayah</option>
              {regions.filter(r => r !== 'all').map(region => (
                <option key={region} value={region}>{region}</option>
              ))}
            </select>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-4 py-2 text-sm bg-gray-50 dark:bg-gray-700 rounded-xl border-0 focus:ring-2 focus:ring-indigo-500"
            >
              <option value="all">Semua Status</option>
              <option value="audited">Sudah Diaudit</option>
              <option value="pending">Belum Diaudit</option>
            </select>
          </div>
        </div>
      </div>

      {/* Branch Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredBranches.map((branch) => (
          <div
            key={branch.id}
            className="bg-white dark:bg-gray-800 rounded-2xl p-5 border border-gray-100 dark:border-gray-700 hover:shadow-lg transition-all group"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  branch.status === 'audited' 
                    ? 'bg-green-100 dark:bg-green-900/30' 
                    : 'bg-yellow-100 dark:bg-yellow-900/30'
                }`}>
                  <Building2 className={`w-5 h-5 ${
                    branch.status === 'audited' ? 'text-green-600' : 'text-yellow-600'
                  }`} />
                </div>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">{branch.name}</p>
                  <div className="flex items-center gap-1 text-xs text-gray-500">
                    <MapPin className="w-3 h-3" />
                    {branch.region}
                  </div>
                </div>
              </div>
              <button className="p-2 text-gray-400 opacity-0 group-hover:opacity-100 hover:text-indigo-600 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 rounded-lg transition-all">
                <Eye className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">Status</span>
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                  branch.status === 'audited'
                    ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                    : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                }`}>
                  {branch.status === 'audited' ? 'Teraudit' : 'Pending'}
                </span>
              </div>

              {branch.lastAudit && (
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Audit Terakhir</span>
                  <span className="text-gray-900 dark:text-white">{formatDate(branch.lastAudit)}</span>
                </div>
              )}

              {branch.rating && (
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Rating</span>
                  <span
                    className="px-2 py-0.5 rounded-full text-xs font-medium capitalize"
                    style={{
                      backgroundColor: `${getRatingColor(branch.rating)}20`,
                      color: getRatingColor(branch.rating),
                    }}
                  >
                    {branch.rating}
                  </span>
                </div>
              )}
            </div>

            <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
              <button className="w-full flex items-center justify-center gap-2 py-2 text-sm text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 rounded-lg transition-colors">
                <ExternalLink className="w-4 h-4" />
                Lihat di Maps
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredBranches.length === 0 && (
        <div className="text-center py-12">
          <Building2 className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500">Tidak ada cabang yang ditemukan</p>
        </div>
      )}
    </div>
  );
}
