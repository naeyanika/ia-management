import {
    FileText,
    MapPin,
    Plus,
    Search,
    Star,
    Users
} from 'lucide-react';
import { useState } from 'react';
import {
    auditorTeam,
    recentWorkPapers,
} from '../data/dummyData';

export default function Auditors() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterRegion, setFilterRegion] = useState('all');

  const regions = ['all', ...new Set(auditorTeam.map(a => a.region))];

  const filteredAuditors = auditorTeam.filter(auditor => {
    const matchSearch = auditor.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchRegion = filterRegion === 'all' || auditor.region === filterRegion;
    return matchSearch && matchRegion;
  });

  const totalAudits = auditorTeam.reduce((sum, a) => sum + a.auditsCompleted, 0);
  const avgPerformance = Math.round(auditorTeam.reduce((sum, a) => sum + a.performance, 0) / auditorTeam.length);

  // Get audit count per auditor from work papers
  const getAuditorStats = (name: string) => {
    const audits = recentWorkPapers.filter(wp => wp.auditors.includes(name));
    const regularAudits = audits.filter(wp => wp.auditType === 'regular').length;
    const fraudAudits = audits.filter(wp => wp.auditType === 'fraud').length;
    return { regular: regularAudits, fraud: fraudAudits, total: audits.length };
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Data Auditor</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Daftar auditor dan performa audit
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 text-sm text-white bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all hover:shadow-lg">
          <Plus className="w-4 h-4" />
          Tambah Auditor
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl p-5 border border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center">
              <Users className="w-6 h-6 text-indigo-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Total Auditor</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{auditorTeam.length}</p>
            </div>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-5 border border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
              <FileText className="w-6 h-6 text-green-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Total Audit Selesai</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{totalAudits}</p>
            </div>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-5 border border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-yellow-100 dark:bg-yellow-900/30 flex items-center justify-center">
              <Star className="w-6 h-6 text-yellow-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Rata-rata Performa</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{avgPerformance}%</p>
            </div>
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl p-5 border border-gray-100 dark:border-gray-700">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
              <MapPin className="w-6 h-6 text-purple-600" />
            </div>
            <div>
              <p className="text-sm text-gray-500">Wilayah Aktif</p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{regions.length - 1}</p>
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
              placeholder="Cari nama auditor..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-sm bg-gray-50 dark:bg-gray-700 rounded-xl border-0 focus:ring-2 focus:ring-indigo-500"
            />
          </div>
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
        </div>
      </div>

      {/* Auditor Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filteredAuditors.map((auditor) => {
          const stats = getAuditorStats(auditor.name);
          
          return (
            <div
              key={auditor.id}
              className="bg-white dark:bg-gray-800 rounded-2xl p-5 border border-gray-100 dark:border-gray-700 hover:shadow-lg transition-all"
            >
              {/* Avatar & Name */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                  <span className="text-white font-bold text-lg">
                    {auditor.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">{auditor.name}</p>
                  <p className="text-xs text-gray-500">{auditor.role}</p>
                </div>
              </div>

              {/* Region */}
              <div className="flex items-center gap-2 mb-4 text-sm text-gray-500">
                <MapPin className="w-4 h-4" />
                {auditor.region}
              </div>

              {/* Stats */}
              <div className="space-y-3 mb-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Audit Selesai</span>
                  <span className="font-semibold text-gray-900 dark:text-white">{auditor.auditsCompleted}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-500">Performa</span>
                  <div className="flex items-center gap-2">
                    <div className="w-20 h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all"
                        style={{
                          width: `${auditor.performance}%`,
                          background: auditor.performance >= 90 
                            ? '#22c55e' 
                            : auditor.performance >= 80 
                            ? '#f59e0b' 
                            : '#ef4444',
                        }}
                      />
                    </div>
                    <span className={`font-semibold ${
                      auditor.performance >= 90 
                        ? 'text-green-600' 
                        : auditor.performance >= 80 
                        ? 'text-yellow-600' 
                        : 'text-red-600'
                    }`}>
                      {auditor.performance}%
                    </span>
                  </div>
                </div>
              </div>

              {/* Audit Type Breakdown */}
              <div className="flex gap-2">
                <span className="flex-1 text-center py-1.5 text-xs font-medium bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400 rounded-lg">
                  Regular: {stats.regular}
                </span>
                <span className="flex-1 text-center py-1.5 text-xs font-medium bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 rounded-lg">
                  Khusus: {stats.fraud}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
