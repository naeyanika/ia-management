import {
    AlertTriangle,
    ArrowUpRight,
    Award,
    Target,
    TrendingUp,
    Users
} from 'lucide-react';
import { useState } from 'react';
import {
    Bar,
    BarChart,
    CartesianGrid,
    Cell,
    Line,
    LineChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis
} from 'recharts';
import {
    auditorTeam,
    formatCurrency,
    kpiData,
    monthlyAuditData,
    regionData,
} from '../data/dummyData';

export default function ManagerDashboard() {
  const [selectedPeriod, setSelectedPeriod] = useState('year');

  // Calculate top performers
  const topPerformers = [...auditorTeam].sort((a, b) => b.auditsCompleted - a.auditsCompleted).slice(0, 5);

  // Calculate audit completion rate
  const totalTarget = monthlyAuditData.reduce((sum, m) => sum + m.target, 0);
  const totalCompleted = monthlyAuditData.reduce((sum, m) => sum + m.regularAudit + m.specialAudit, 0);
  const completionRate = Math.round((totalCompleted / totalTarget) * 100);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Manager Dashboard</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Overview performa tim dan pencapaian audit
          </p>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="px-4 py-2 text-sm bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl focus:ring-2 focus:ring-indigo-500"
          >
            <option value="month">Bulan Ini</option>
            <option value="quarter">Kuartal Ini</option>
            <option value="year">Tahun Ini</option>
          </select>
        </div>
      </div>

      {/* KPI Cards Row 1 */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-5 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-indigo-100">Target Audit</p>
              <p className="text-3xl font-bold mt-1">{completionRate}%</p>
              <p className="text-xs text-indigo-200 mt-1">{totalCompleted} / {totalTarget} audit</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
              <Target className="w-6 h-6" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 border border-gray-100 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total Auditor</p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white mt-1">{auditorTeam.length}</p>
              <div className="flex items-center gap-1 mt-1 text-green-600 text-xs">
                <ArrowUpRight className="w-3 h-3" />
                <span>2 baru bulan ini</span>
              </div>
            </div>
            <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
              <Users className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 border border-gray-100 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Avg. Performa Tim</p>
              <p className="text-3xl font-bold text-gray-900 dark:text-white mt-1">
                {Math.round(auditorTeam.reduce((sum, a) => sum + a.performance, 0) / auditorTeam.length)}%
              </p>
              <div className="flex items-center gap-1 mt-1 text-green-600 text-xs">
                <ArrowUpRight className="w-3 h-3" />
                <span>+3% dari bulan lalu</span>
              </div>
            </div>
            <div className="w-12 h-12 rounded-xl bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl p-5 border border-gray-100 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Kasus Fraud Aktif</p>
              <p className="text-3xl font-bold text-red-600 mt-1">{kpiData.totalFraudCases}</p>
              <p className="text-xs text-gray-500 mt-1">{formatCurrency(kpiData.totalFraudAmount)}</p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Audit Trend Chart */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">Tren Audit Bulanan</h3>
          <p className="text-sm text-gray-500 mb-6">Perbandingan target vs realisasi</p>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={monthlyAuditData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" stroke="#9ca3af" fontSize={12} />
                <YAxis stroke="#9ca3af" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1f2937',
                    border: 'none',
                    borderRadius: '12px',
                    color: '#f3f4f6',
                  }}
                />
                <Line type="monotone" dataKey="target" stroke="#94a3b8" strokeWidth={2} strokeDasharray="5 5" name="Target" />
                <Line type="monotone" dataKey="regularAudit" stroke="#22c55e" strokeWidth={2} name="Regular" />
                <Line type="monotone" dataKey="specialAudit" stroke="#ef4444" strokeWidth={2} name="Khusus" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Regional Performance */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">Performa Regional</h3>
          <p className="text-sm text-gray-500 mb-6">Tingkat penyelesaian audit per wilayah</p>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={regionData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis type="number" stroke="#9ca3af" fontSize={12} domain={[0, 100]} />
                <YAxis type="category" dataKey="region" stroke="#9ca3af" fontSize={11} width={80} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1f2937',
                    border: 'none',
                    borderRadius: '12px',
                    color: '#f3f4f6',
                  }}
                  formatter={(value: number) => [`${value}%`, 'Completion']}
                />
                <Bar dataKey="completion" radius={[0, 4, 4, 0]}>
                  {regionData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={entry.completion >= 90 ? '#22c55e' : entry.completion >= 70 ? '#f59e0b' : '#ef4444'}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Performers */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Top Performers</h3>
              <p className="text-sm text-gray-500">Auditor dengan audit terbanyak</p>
            </div>
            <Award className="w-6 h-6 text-yellow-500" />
          </div>
          <div className="space-y-4">
            {topPerformers.map((auditor, index) => (
              <div key={auditor.id} className="flex items-center gap-4">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                  index === 0 ? 'bg-yellow-100 text-yellow-700' :
                  index === 1 ? 'bg-gray-100 text-gray-700' :
                  index === 2 ? 'bg-orange-100 text-orange-700' :
                  'bg-gray-50 text-gray-500'
                }`}>
                  {index + 1}
                </div>
                <div className="flex-1">
                  <p className="font-medium text-gray-900 dark:text-white">{auditor.name}</p>
                  <p className="text-xs text-gray-500">{auditor.region}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-gray-900 dark:text-white">{auditor.auditsCompleted}</p>
                  <p className="text-xs text-gray-500">audit</p>
                </div>
                <div className="w-16">
                  <div className="h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full bg-indigo-500"
                      style={{ width: `${auditor.performance}%` }}
                    />
                  </div>
                  <p className="text-xs text-gray-500 text-right mt-1">{auditor.performance}%</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Regional Summary Table */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">Ringkasan Regional</h3>
          <p className="text-sm text-gray-500 mb-6">Status audit per wilayah</p>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100 dark:border-gray-700">
                  <th className="text-left py-3 text-xs font-semibold text-gray-500 uppercase">Wilayah</th>
                  <th className="text-center py-3 text-xs font-semibold text-gray-500 uppercase">Cabang</th>
                  <th className="text-center py-3 text-xs font-semibold text-gray-500 uppercase">Teraudit</th>
                  <th className="text-center py-3 text-xs font-semibold text-gray-500 uppercase">Fraud</th>
                  <th className="text-right py-3 text-xs font-semibold text-gray-500 uppercase">%</th>
                </tr>
              </thead>
              <tbody>
                {regionData.map((region) => (
                  <tr key={region.region} className="border-b border-gray-50 dark:border-gray-700/50">
                    <td className="py-3 text-sm font-medium text-gray-900 dark:text-white">{region.region}</td>
                    <td className="py-3 text-sm text-center text-gray-600 dark:text-gray-300">{region.totalBranches}</td>
                    <td className="py-3 text-sm text-center text-gray-600 dark:text-gray-300">{region.audited}</td>
                    <td className="py-3 text-sm text-center">
                      {region.fraudCases > 0 ? (
                        <span className="px-2 py-0.5 bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 rounded-full text-xs font-medium">
                          {region.fraudCases}
                        </span>
                      ) : (
                        <span className="text-gray-400">-</span>
                      )}
                    </td>
                    <td className="py-3 text-sm text-right">
                      <span className={`font-semibold ${
                        region.completion >= 90 ? 'text-green-600' :
                        region.completion >= 70 ? 'text-yellow-600' :
                        'text-red-600'
                      }`}>
                        {region.completion}%
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
