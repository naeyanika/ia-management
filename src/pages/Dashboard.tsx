import {
    AlertTriangle,
    ArrowDownRight,
    ArrowUpRight,
    Building2,
    CheckCircle2,
    Download,
    FileText,
    Filter,
    RefreshCw,
    Search,
    TrendingUp
} from 'lucide-react';
import {
    Bar,
    BarChart,
    CartesianGrid,
    Cell,
    Pie,
    PieChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis
} from 'recharts';
import CountUp from '../components/CountUp';
import {
    activityTimeline,
    formatCurrency,
    fraudCases,
    getAuditTypeLabel,
    getRatingColor,
    getStatusColor,
    monthlyAuditData,
    quickStats,
    ratingDistribution,
    recentWorkPapers,
    regionData
} from '../data/dummyData';

export default function Dashboard() {
  const getIconForStat = (icon: string) => {
    switch (icon) {
      case 'building':
        return Building2;
      case 'check-circle':
        return CheckCircle2;
      case 'search':
        return Search;
      case 'alert-triangle':
        return AlertTriangle;
      default:
        return TrendingUp;
    }
  };

  // Calculate totals for charts
  const totalRegularAudits = monthlyAuditData.reduce((sum, m) => sum + m.regularAudit, 0);
  const totalSpecialAudits = monthlyAuditData.reduce((sum, m) => sum + m.specialAudit, 0);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard Audit Internal</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Ringkasan aktivitas audit dan performa cabang
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
            <Filter className="w-4 h-4" />
            Filter
          </button>
          <button className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
            <Download className="w-4 h-4" />
            Export
          </button>
          <button className="flex items-center gap-2 px-4 py-2 text-sm text-white bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all hover:shadow-lg">
            <RefreshCw className="w-4 h-4" />
            Refresh
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {quickStats.map((stat, index) => {
          const Icon = getIconForStat(stat.icon);
          const isPositive = stat.trend === 'up';
          // For fraud, up trend is bad
          const isBadTrend = stat.icon === 'alert-triangle' && isPositive;

          return (
            <div
              key={stat.id}
              className="relative overflow-hidden bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700 card-hover group"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Background Gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    stat.icon === 'alert-triangle' 
                      ? 'bg-red-500/10' 
                      : 'bg-gradient-to-br from-indigo-500/10 to-purple-500/10'
                  }`}>
                    <Icon className={`w-6 h-6 ${
                      stat.icon === 'alert-triangle' 
                        ? 'text-red-500' 
                        : 'text-indigo-600 dark:text-indigo-400'
                    }`} />
                  </div>
                  <div
                    className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium ${
                      isBadTrend
                        ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                        : isPositive
                        ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                        : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                    }`}
                  >
                    {isPositive ? (
                      <ArrowUpRight className="w-3 h-3" />
                    ) : (
                      <ArrowDownRight className="w-3 h-3" />
                    )}
                    {stat.trendValue}%
                  </div>
                </div>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">{stat.title}</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {stat.format === 'currency' && 'Rp '}
                  <CountUp 
                    end={stat.format === 'currency' ? stat.value / 1000000 : stat.value} 
                    duration={2000} 
                    decimals={0} 
                  />
                  {stat.format === 'currency' && ' Jt'}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Monthly Audit Chart */}
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Tren Audit Bulanan</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">Audit Regular vs Audit Khusus</p>
            </div>
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-emerald-500" />
                <span className="text-gray-600 dark:text-gray-300">Regular ({totalRegularAudits})</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <span className="text-gray-600 dark:text-gray-300">Khusus ({totalSpecialAudits})</span>
              </div>
            </div>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyAuditData} barGap={4}>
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
                <Bar dataKey="regularAudit" name="Audit Regular" fill="#50C878" radius={[4, 4, 0, 0]} />
                <Bar dataKey="specialAudit" name="Audit Khusus" fill="#e74c3c" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Rating Distribution Pie Chart */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Distribusi Rating</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">Rating hasil audit cabang</p>
            </div>
          </div>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={ratingDistribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={5}
                  dataKey="count"
                >
                  {ratingDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#1f2937',
                    border: 'none',
                    borderRadius: '12px',
                    color: '#f3f4f6',
                  }}
                  formatter={(value: number, name: string) => [`${value} cabang`, '']}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 space-y-3">
            {ratingDistribution.map((item) => (
              <div key={item.rating} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-sm text-gray-600 dark:text-gray-300">{item.rating}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-gray-900 dark:text-white">{item.count}</span>
                  <span className="text-xs text-gray-500">({item.percentage}%)</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Second Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Work Papers Table */}
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Kertas Kerja Terbaru</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">Aktivitas audit terkini</p>
            </div>
            <button className="text-sm text-indigo-600 dark:text-indigo-400 font-medium hover:underline">
              Lihat Semua
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100 dark:border-gray-700">
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Cabang
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Tipe
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Rating
                  </th>
                  <th className="text-left py-3 px-4 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody>
                {recentWorkPapers.slice(0, 6).map((wp) => (
                  <tr
                    key={wp.id}
                    className="border-b border-gray-50 dark:border-gray-700/50 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                  >
                    <td className="py-4 px-4">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                          wp.auditType === 'fraud' 
                            ? 'bg-red-500/10' 
                            : 'bg-gradient-to-br from-indigo-500/20 to-purple-500/20'
                        }`}>
                          <FileText className={`w-5 h-5 ${
                            wp.auditType === 'fraud' ? 'text-red-500' : 'text-indigo-600 dark:text-indigo-400'
                          }`} />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">{wp.branchName}</p>
                          <p className="text-xs text-gray-500">{wp.auditors.join(', ')}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        wp.auditType === 'fraud'
                          ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                          : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400'
                      }`}>
                        {getAuditTypeLabel(wp.auditType)}
                      </span>
                    </td>
                    <td className="py-4 px-4">
                      {wp.rating ? (
                        <span
                          className="px-3 py-1 rounded-full text-xs font-medium capitalize"
                          style={{
                            backgroundColor: `${getRatingColor(wp.rating)}20`,
                            color: getRatingColor(wp.rating),
                          }}
                        >
                          {wp.rating}
                        </span>
                      ) : (
                        <span className="text-gray-400 text-sm">-</span>
                      )}
                    </td>
                    <td className="py-4 px-4">
                      <span
                        className="px-3 py-1 rounded-full text-xs font-medium capitalize"
                        style={{
                          backgroundColor: `${getStatusColor(wp.status)}20`,
                          color: getStatusColor(wp.status),
                        }}
                      >
                        {wp.status === 'completed' ? 'Selesai' : 'Berlangsung'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Activity Timeline */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Aktivitas Terkini</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">Update terbaru</p>
            </div>
          </div>
          <div className="space-y-4">
            {activityTimeline.slice(0, 5).map((activity, index) => (
              <div key={activity.id} className="flex gap-4">
                <div className="relative">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    activity.type === 'fraud_detected' 
                      ? 'bg-red-100 dark:bg-red-900/30' 
                      : 'bg-gradient-to-br from-indigo-500/10 to-purple-500/10'
                  }`}>
                    <span className="text-lg">
                      {activity.type === 'audit_completed' && '✅'}
                      {activity.type === 'fraud_detected' && '🚨'}
                      {activity.type === 'work_paper' && '📄'}
                      {activity.type === 'audit_started' && '▶️'}
                      {activity.type === 'finding_resolved' && '✔️'}
                      {activity.type === 'assignment' && '📋'}
                    </span>
                  </div>
                  {index < activityTimeline.length - 1 && (
                    <div className="absolute top-10 left-1/2 -translate-x-1/2 w-0.5 h-8 bg-gray-200 dark:bg-gray-700" />
                  )}
                </div>
                <div className="flex-1 pb-4">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">
                    {activity.title}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                    {activity.description}
                  </p>
                  <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                    {activity.time}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Third Row - Regional Performance & Fraud Cases */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Region Performance Chart */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Performa Regional</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">Tingkat penyelesaian audit per wilayah</p>
            </div>
          </div>
          <div className="space-y-4">
            {regionData.map((region) => (
              <div key={region.region}>
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-3">
                    <Building2 className="w-4 h-4 text-gray-400" />
                    <span className="text-sm font-medium text-gray-900 dark:text-white">
                      {region.region}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-semibold text-gray-900 dark:text-white">
                      {region.audited}/{region.totalBranches}
                    </span>
                    <span className="text-xs text-gray-500 ml-2">({region.completion}%)</span>
                  </div>
                </div>
                <div className="h-2 bg-gray-100 dark:bg-gray-700 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-1000"
                    style={{
                      width: `${region.completion}%`,
                      background: region.completion >= 90 
                        ? '#22c55e' 
                        : region.completion >= 70 
                        ? '#f59e0b' 
                        : '#ef4444',
                    }}
                  />
                </div>
                {region.fraudCases > 0 && (
                  <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                    <AlertTriangle className="w-3 h-3" />
                    {region.fraudCases} kasus fraud
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Top Fraud Cases */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-100 dark:border-gray-700">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Kasus Fraud Terbesar</h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">Audit khusus dengan nilai tertinggi</p>
            </div>
          </div>
          <div className="space-y-4">
            {fraudCases.slice(0, 5).map((fraud) => (
              <div 
                key={fraud.id}
                className="flex items-center justify-between p-4 bg-red-50 dark:bg-red-900/10 rounded-xl border border-red-100 dark:border-red-900/30"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-lg bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                    <AlertTriangle className="w-5 h-5 text-red-500" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">{fraud.branchName}</p>
                    <p className="text-xs text-gray-500">{fraud.fraudStaff} - {fraud.position}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-red-600 dark:text-red-400">
                    {formatCurrency(fraud.fraudAmount)}
                  </p>
                  <span
                    className="px-2 py-0.5 rounded-full text-xs font-medium capitalize"
                    style={{
                      backgroundColor: `${getStatusColor(fraud.status)}20`,
                      color: getStatusColor(fraud.status),
                    }}
                  >
                    {fraud.status === 'investigation' ? 'Investigasi' : 'Selesai'}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 pt-4 border-t border-gray-100 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500 dark:text-gray-400">Total Fraud Terdeteksi</span>
              <span className="text-xl font-bold text-red-600 dark:text-red-400">
                {formatCurrency(fraudCases.reduce((acc, f) => acc + f.fraudAmount, 0))}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
