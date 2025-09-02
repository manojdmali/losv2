import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  Users, 
  CreditCard, 
  UserCheck, 
  FileText, 
  Bell, 
  BarChart3, 
  Settings,
  TrendingUp,
  ChevronDown,
  Briefcase,
  ClipboardList
} from 'lucide-react';
import { clsx } from 'clsx';
import { RootState } from '../../store';

const navigationGroups = [
  {
    title: 'Core',
    items: [
      { name: 'Dashboard', href: '/', icon: LayoutDashboard },
      { name: 'Lead Management', href: '/leads', icon: TrendingUp },
      { name: 'Applications', href: '/applications', icon: FileText },
    ],
  },
  {
    title: 'Management',
    items: [
      { name: 'Customers & KYC', href: '/customers', icon: Users },
      { name: 'Loan Products', href: '/products', icon: CreditCard },
      { name: 'Documents', href: '/documents', icon: FileText },
      { name: 'User Management', href: '/users', icon: UserCheck },
      { name: 'Category Master', href: '/category-master', icon: ClipboardList },
    ],
  },
  {
    title: 'Client Portal',
    items: [
      { name: 'Available Forms', href: '/client-portal?tab=forms', icon: ClipboardList },
      { name: 'My Submissions', href: '/client-portal?tab=submissions', icon: FileText },
    ],
  },
  {
    title: 'System',
    items: [
      { name: 'Form Generator', href: '/form-builder', icon: ClipboardList },
      { name: 'Reports & Analytics', href: '/analytics', icon: BarChart3 },
      { name: 'Notifications', href: '/notifications', icon: Bell },
      { name: 'Settings', href: '/settings', icon: Settings },
    ],
  },
];

interface SidebarProps {
  isOpen: boolean;
  isCollapsed: boolean;
  onClose: () => void;
  onToggleCollapse: () => void;
}

const NavSection: React.FC<{
  title: string;
  items: { name: string; href: string; icon: React.ElementType }[];
  onLinkClick: () => void;
  isCollapsed: boolean;
}> = ({ title, items, onLinkClick, isCollapsed }) => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(navigationGroups.some(g => g.title === title && g.items.some(i => location.pathname.startsWith(i.href) && i.href !== '/')));
  
  const isActiveSection = items.some(item => location.pathname.startsWith(item.href) && item.href !== '/');

  React.useEffect(() => {
    if (isActiveSection) {
      setIsOpen(true);
    }
  }, [location.pathname, isActiveSection]);

  if (isCollapsed) {
    return (
      <div className="space-y-1">
        {items.map((item) => {
          const isActive = location.pathname === item.href;
          return (
            <Link
              key={item.name}
              to={item.href}
              className={clsx(
                'group flex items-center justify-center px-3 py-2 text-sm font-medium rounded-md transition-colors relative',
                isActive
                  ? 'bg-blue-50 text-blue-600 dark:bg-gray-800 dark:text-blue-400'
                  : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-white'
              )}
              onClick={onLinkClick}
              title={item.name}
            >
              {isActive && <div className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-1 bg-blue-600 rounded-r-full"></div>}
              <item.icon className="h-5 w-5 flex-shrink-0" />
            </Link>
          );
        })}
      </div>
    );
  }

  return (
    <div>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between px-2 py-2 text-sm font-semibold text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 rounded-md"
      >
        <span>{title}</span>
        <ChevronDown
          className={clsx('h-5 w-5 transition-transform', isOpen && 'rotate-180')}
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="mt-1 space-y-1 pl-4">
              {items.map((item) => {
                const isActive = location.pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={clsx(
                      'group flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors relative',
                      isActive
                        ? 'bg-blue-50 text-blue-600 dark:bg-gray-800 dark:text-blue-400'
                        : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-700 dark:hover:text-white'
                    )}
                    onClick={onLinkClick}
                  >
                    {isActive && <div className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-1 bg-blue-600 rounded-r-full"></div>}
                    <item.icon className="mr-3 h-5 w-5 flex-shrink-0" />
                    {item.name}
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};


const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, isCollapsed, onToggleCollapse }) => {
  const location = useLocation();
  const { user } = useSelector((state: RootState) => state.auth);

  const handleLinkClick = () => {
    if (window.innerWidth < 1024) {
      onClose();
    }
  };

  return (
    <>
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black bg-opacity-50 lg:hidden" 
          onClick={onClose}
        />
      )}
      
      <div className={clsx(
        'transition-all duration-300 ease-in-out flex-shrink-0',
        isCollapsed ? 'w-16' : 'w-64',
        'lg:block',
        isOpen ? 'fixed inset-y-0 left-0 z-50' : 'hidden lg:block'
      )}>
        <div className="bg-gradient-to-b from-slate-50 to-white dark:from-gray-900 dark:to-gray-800 border-r border-gray-200 dark:border-gray-700 shadow-xl h-screen sticky top-0">
        <div className="flex flex-col h-full">
          <div className="flex items-center h-20 px-6 border-b border-gray-200/50 dark:border-gray-700/50 flex-shrink-0 justify-between bg-white/50 dark:bg-gray-800/50 backdrop-blur-sm">
            <div className="flex items-center">
              <div className="p-2 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg">
                <Briefcase className="h-6 w-6 text-white" />
              </div>
              {!isCollapsed && (
                <div className="ml-4">
                  <h1 className="text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-200 bg-clip-text text-transparent">LOS Portal</h1>
                  <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Loan Management System</p>
                </div>
              )}
            </div>
            <button
              onClick={onToggleCollapse}
              className="hidden lg:block p-2 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-white/80 dark:hover:bg-gray-700/80 transition-all duration-200 shadow-sm"
            >
              <ChevronDown className={clsx('h-4 w-4 transition-transform duration-200', isCollapsed ? 'rotate-90' : '-rotate-90')} />
            </button>
          </div>
          
          <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
            {/* Dashboard Link */}
            <Link
              to="/"
              className={clsx(
                'group flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 relative overflow-hidden',
                location.pathname === '/'
                  ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg shadow-blue-500/25'
                  : 'text-gray-700 hover:bg-white/80 hover:text-gray-900 dark:text-gray-300 dark:hover:bg-gray-700/50 dark:hover:text-white hover:shadow-md',
                isCollapsed && 'justify-center px-3'
              )}
              onClick={handleLinkClick}
              title={isCollapsed ? 'Dashboard' : ''}
            >
              {location.pathname === '/' && <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-blue-700 opacity-10"></div>}
              <LayoutDashboard className={clsx('h-5 w-5 flex-shrink-0 relative z-10', !isCollapsed && 'mr-3')} />
              {!isCollapsed && <span className="relative z-10">Dashboard</span>}
            </Link>

            {navigationGroups.map((group) => (
              <NavSection 
                key={group.title} 
                title={group.title} 
                items={group.items.filter(item => item.href !== '/')}
                onLinkClick={handleLinkClick}
                isCollapsed={isCollapsed}
              />
            ))}
          </nav>

          {/* User Profile Footer */}
          <div className="px-4 py-3 border-t border-gray-200 dark:border-gray-700 flex-shrink-0">
            <div className={clsx('flex items-center', isCollapsed ? 'justify-center' : 'space-x-3')}>
              <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center" title={isCollapsed ? user?.name : ''}>
                <UserCheck className="h-5 w-5 text-white" />
              </div>
              {!isCollapsed && (
                <div>
                  <p className="text-sm font-semibold text-gray-900 dark:text-white">{user?.name}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{user?.role}</p>
                </div>
              )}
            </div>
          </div>
        </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
