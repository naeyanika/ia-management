import {
    AlertTriangle,
    BarChart3,
    Bell,
    BookOpen,
    Building2,
    ChevronDown,
    ChevronRight,
    ChevronsLeft,
    ChevronsRight,
    ClipboardCheck,
    FileSearch,
    FileText,
    LayoutDashboard,
    Map,
    Settings,
    UserCog,
    Users,
} from 'lucide-react';
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { GradientText } from './GradientText';

interface SidebarProps {
  isCollapsed: boolean;
  onToggleCollapse: (collapsed: boolean) => void;
}

interface MenuItem {
  path: string;
  icon: React.ElementType;
  label: string;
}

interface MenuGroup {
  title: string;
  key: string;
  items: MenuItem[];
}

export default function Sidebar({ isCollapsed, onToggleCollapse }: SidebarProps) {
  const location = useLocation();
  const { userRole } = useAuth();
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({
    dashboard: true,
    audit: false,
    management: false,
    resources: false,
    settings: false,
  });

  const isActive = (path: string) => location.pathname === path;

  const toggleSection = (key: string) => {
    if (isCollapsed) return;
    setExpandedSections(prev => ({ ...prev, [key]: !prev[key] }));
  };

  // Menu groups based on role
  const menuGroups: MenuGroup[] = [
    {
      title: 'Dashboard',
      key: 'dashboard',
      items: [
        { path: '/dashboard', icon: LayoutDashboard, label: 'Overview' },
      ],
    },
  ];

  // Add manager dashboard for managers and admins
  if (userRole === 'superadmin' || userRole === 'manager') {
    menuGroups[0].items.push({ path: '/manager-dashboard', icon: BarChart3, label: 'Manager Dashboard' });
  }

  // Audit Tools group
  if (userRole === 'superadmin' || userRole === 'qa' || userRole === 'manager' || userRole === 'user') {
    const auditItems: MenuItem[] = [];
    
    if (userRole === 'superadmin' || userRole === 'qa' || userRole === 'manager') {
      auditItems.push({ path: '/update-audits', icon: ClipboardCheck, label: 'Update Audit' });
      auditItems.push({ path: '/qa-management', icon: FileSearch, label: 'QA Management' });
    }
    
    auditItems.push({ path: '/work-papers', icon: FileText, label: 'Kertas Kerja' });
    auditItems.push({ path: '/assignment-letter', icon: FileText, label: 'Surat Tugas' });
    
    if (userRole === 'superadmin' || userRole === 'manager') {
      auditItems.push({ path: '/fraud-cases', icon: AlertTriangle, label: 'Kasus Fraud' });
    }

    menuGroups.push({
      title: 'Audit Tools',
      key: 'audit',
      items: auditItems,
    });
  }

  // Management group
  if (userRole === 'superadmin' || userRole === 'manager' || userRole === 'qa') {
    menuGroups.push({
      title: 'Manajemen',
      key: 'management',
      items: [
        { path: '/branches', icon: Building2, label: 'Direktori Cabang' },
        { path: '/auditors', icon: Users, label: 'Data Auditor' },
      ],
    });
  }

  // Resources group for all
  menuGroups.push({
    title: 'Sumber Daya',
    key: 'resources',
    items: [
      { path: '/regulations', icon: BookOpen, label: 'Peraturan Perusahaan' },
      { path: '/branch-map', icon: Map, label: 'Peta Cabang' },
    ],
  });

  // Admin only
  if (userRole === 'superadmin') {
    menuGroups.push({
      title: 'Administrasi',
      key: 'settings',
      items: [
        { path: '/notifications', icon: Bell, label: 'Notifikasi' },
        { path: '/user-management', icon: UserCog, label: 'Kelola User' },
        { path: '/settings', icon: Settings, label: 'Pengaturan' },
      ],
    });
  }

  const CustomTooltip: React.FC<{ label: string; children: React.ReactNode }> = ({ label, children }) => {
    const [show, setShow] = useState(false);
    
    if (!isCollapsed) return <>{children}</>;

    return (
      <div
        className="relative flex items-center justify-center"
        onMouseEnter={() => setShow(true)}
        onMouseLeave={() => setShow(false)}
      >
        {children}
        {show && (
          <div
            className="absolute left-full ml-3 z-50 px-3 py-1.5 text-sm font-medium text-white bg-gray-900 rounded-lg shadow-lg whitespace-nowrap"
          >
            {label}
            <div className="absolute top-1/2 -left-1 w-2 h-2 -translate-y-1/2 rotate-45 bg-gray-900" />
          </div>
        )}
      </div>
    );
  };

  return (
    <div
      className={`flex flex-col h-screen bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 transition-all duration-300 ${
        isCollapsed ? 'w-16' : 'w-64'
      }`}
    >
      {/* Header */}
      <div className="relative flex items-center justify-center h-16 border-b border-gray-200 dark:border-gray-800 px-3">
        {!isCollapsed ? (
          <div className="flex flex-col items-center">
            <h1 className="text-xl font-bold">
              <GradientText>IA Management</GradientText>
            </h1>
            <span className="text-[10px] text-gray-500 dark:text-gray-400">Internal Audit System</span>
          </div>
        ) : (
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
            <span className="text-white font-bold text-sm">IA</span>
          </div>
        )}
        {/* Toggle Button */}
        <button
          onClick={() => onToggleCollapse(!isCollapsed)}
          className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-500 transition-colors"
          aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {isCollapsed ? (
            <ChevronsRight className="w-4 h-4" />
          ) : (
            <ChevronsLeft className="w-4 h-4" />
          )}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {menuGroups.map((group) => (
          <div key={group.key} className="mb-2">
            {!isCollapsed ? (
              group.items.length > 1 ? (
                <div>
                  <button
                    onClick={() => toggleSection(group.key)}
                    className="w-full flex items-center justify-between px-3 py-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors"
                  >
                    <span>{group.title}</span>
                    {expandedSections[group.key] ? (
                      <ChevronDown className="w-4 h-4" />
                    ) : (
                      <ChevronRight className="w-4 h-4" />
                    )}
                  </button>
                  {expandedSections[group.key] && (
                    <div className="mt-1 space-y-1">
                      {group.items.map(({ path, icon: Icon, label }) => (
                        <Link
                          key={path}
                          to={path}
                          className={`flex items-center px-4 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 ml-2 ${
                            isActive(path)
                              ? 'bg-gradient-to-r from-indigo-500/10 to-purple-500/10 text-indigo-600 dark:text-indigo-400 border-l-2 border-indigo-500'
                              : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 hover:translate-x-1'
                          }`}
                        >
                          <Icon className="w-5 h-5 mr-3" />
                          {label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                group.items.map(({ path, icon: Icon, label }) => (
                  <Link
                    key={path}
                    to={path}
                    className={`flex items-center px-4 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 ${
                      isActive(path)
                        ? 'bg-gradient-to-r from-indigo-500/10 to-purple-500/10 text-indigo-600 dark:text-indigo-400'
                        : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800'
                    }`}
                  >
                    <Icon className="w-5 h-5 mr-3" />
                    {label}
                  </Link>
                ))
              )
            ) : (
              <div className="space-y-1">
                {group.items.map(({ path, icon: Icon, label }) => (
                  <CustomTooltip key={path} label={label}>
                    <Link
                      to={path}
                      className={`flex items-center justify-center p-2.5 rounded-lg transition-all duration-200 ${
                        isActive(path)
                          ? 'bg-gradient-to-r from-indigo-500/10 to-purple-500/10 text-indigo-600 dark:text-indigo-400'
                          : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </Link>
                  </CustomTooltip>
                ))}
              </div>
            )}
          </div>
        ))}
      </nav>

      {/* Footer */}
      {!isCollapsed && (
        <div className="p-4 border-t border-gray-200 dark:border-gray-800">
          <div className="px-3 py-2 rounded-lg bg-gradient-to-r from-indigo-500/10 to-purple-500/10">
            <p className="text-xs text-gray-500 dark:text-gray-400">Data Update</p>
            <p className="text-sm font-medium text-gray-700 dark:text-gray-200">15 Desember 2024</p>
          </div>
        </div>
      )}
    </div>
  );
}
