'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { usePathname } from 'next/navigation';
import Image from "next/image";
import { useAuth } from '@/context/AuthContext';
import {
  Home,
  BookOpen,
  Calendar,
  FileText,
  Award,
  BarChart3,
  MessageSquare,
  Users,
  Settings,
  Menu,
  X,
  GraduationCap,
  Bell,
  DollarSign,
  Phone,
  Mail,
  School,
  ChevronDown,
  ChevronRight,
  UserCog,
  Users2,
  FileBarChart,
  Mailbox,
  Building,
  LayoutDashboard,
  Wallet,
  LogOut,
  Shield,
  ClipboardList,
  User,
} from 'lucide-react';

export default function AdminSidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [openDropdowns, setOpenDropdowns] = useState({
    academicManagement: false,
    staffManagement: false,
    systemOperations: false,
  });
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  
  // Use AuthContext instead of direct localStorage
  const { user, logout, isAuthenticated } = useAuth();

  // Load user info from AuthContext
  const userInfo = user;

  const toggleDropdown = (dropdown) => {
    setOpenDropdowns(prev => ({
      ...prev,
      [dropdown]: !prev[dropdown]
    }));
  };

  const handleLogoutClick = () => {
    setShowLogoutConfirm(true);
  };

  const confirmLogout = () => {
    logout(); // Use logout from AuthContext
    setShowLogoutConfirm(false);
  };

  const cancelLogout = () => {
    setShowLogoutConfirm(false);
  };

  // Format user name
  const getUserFullName = () => {
    if (!userInfo) return 'Administrator';
    const firstName = userInfo.first_name || '';
    const lastName = userInfo.last_name || '';
    return `${firstName} ${lastName}`.trim() || 'Administrator';
  };

  // Get user email
  const getUserEmail = () => {
    if (!userInfo) return 'admin@example.com';
    return userInfo.email || 'admin@example.com';
  };

  // Get user role with proper formatting
  const getUserRole = () => {
    if (!userInfo) return 'Administrator';
    
    if (userInfo.role) {
      const role = userInfo.role;
      return role === 'Super Admin' ? 'Super Admin' : 
             role === 'Admin' ? 'Administrator' : 
             role.charAt(0).toUpperCase() + role.slice(1);
    }
    
    return userInfo.type || 'Administrator';
  };

  // Get user status badge
  const getUserStatus = () => {
    if (!userInfo) return null;
    
    if (userInfo.status === true || userInfo.status === 'active') {
      return {
        text: 'Active',
        color: 'bg-green-500',
        textColor: 'text-green-500',
        bgColor: 'bg-green-50',
        borderColor: 'border-green-200'
      };
    }
    
    return {
      text: 'Inactive',
      color: 'bg-gray-400',
      textColor: 'text-gray-500',
      bgColor: 'bg-gray-50',
      borderColor: 'border-gray-200'
    };
  };

  const statusBadge = getUserStatus();

  // Academic Management Dropdown Items
  const academicManagementItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, href: '/' },
    { id: 'schools', label: 'Schools Management', icon: BookOpen, href: '/schools' },
    { id: 'courses', label: 'Course Management', icon: BookOpen, href: '/courses' },
    { id: 'scheduling', label: 'Class Scheduling', icon: Calendar, href: '/scheduling' },
    { id: 'assessments', label: 'Assessment Management', icon: ClipboardList, href: '/assessments' },
  ];

  // Staff Management Dropdown Items
  const staffManagementItems = [
    { id: 'teachers', label: 'Teacher Management', icon: UserCog, href: '/teachers' },
    { id: 'teams', label: 'Team Management', icon: Users2, href: '/teams' },
  ];

  // System Operations Dropdown Items
  const systemOperationsItems = [
    { id: 'certificates', label: 'Certificate Generation', icon: Award, href: '/certificates' },
    { id: 'financial', label: 'Financial Management', icon: Wallet, href: '/financial' },
    { id: 'analytics', label: 'Dashboard & Analytics', icon: BarChart3, href: '/analytics' },
    { id: 'communications', label: 'Communication & Support', icon: Mailbox, href: '/communications' },
  ];

  const supportInfo = {
    email: 'info@ddsa-live.com',
    phone: '(+234) 703 3674 823'
  };

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isAuthenticated && pathname !== '/login') {
      router.push('/login');
    }
  }, [isAuthenticated, pathname, router]);

  return (
    <>
      {/* Logout Confirmation Modal */}
      {showLogoutConfirm && (
        <div className="fixed inset-0 bg-black/50 z-[60] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6">
            <div className="flex items-center justify-center w-12 h-12 mx-auto mb-4 bg-red-100 rounded-full">
              <LogOut className="h-6 w-6 text-red-600" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 text-center mb-2">
              Confirm Logout
            </h3>
            <p className="text-gray-600 text-center mb-6">
              Are you sure you want to log out? You will need to sign in again to access the admin dashboard.
            </p>
            <div className="flex gap-3">
              <button
                onClick={cancelLogout}
                className="flex-1 py-2.5 px-4 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={confirmLogout}
                className="flex-1 py-2.5 px-4 bg-red-600 text-white rounded-lg font-medium hover:bg-red-700 transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile overlay */}
      {!isCollapsed && (
        <div 
          className="md:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setIsCollapsed(true)}
        />
      )}

      <aside className={`
        ${isCollapsed ? '-translate-x-full md:translate-x-0' : 'translate-x-0'}
        fixed md:relative z-50
        w-64 md:w-64
        h-screen
        bg-gradient-to-b from-primary to-primary-dark
        text-white
        transition-transform duration-300 ease-in-out
        flex flex-col
      `}>
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="absolute -right-3 top-6 bg-primary-lighter border border-primary-light text-primary-dark p-2 rounded-full md:hidden"
        >
          {isCollapsed ? <Menu size={20} /> : <X size={20} />}
        </button>

        <div className="p-4 border-b border-primary-light flex-shrink-0">
          <div className="mb-2 bg-white rounded-md w-fit mx-auto">
            <Image src="/assets/images/ddTechLogo.png" alt="logo" width="50" height="50" className="w-[80px] p-0" />
          </div>
          <div className="text-center">
            <h1 className="text-xl font-bold">Admin Portal</h1>
            <p className="text-sm text-primary-lighter">Management Dashboard</p>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto py-4 px-4 space-y-2">
          {/* Academic Management Dropdown */}
          <div className="mb-3">
            <button
              onClick={() => toggleDropdown('academicManagement')}
              className="w-full flex items-center justify-between px-4 py-3 rounded-lg transition-colors border border-primary-lighter text-white hover:text-primary-dark hover:bg-primary-lighter"
            >
              <div className="flex items-center space-x-3">
                <GraduationCap size={20} />
                <span className="font-medium">Academic Management</span>
              </div>
              {openDropdowns.academicManagement ? (
                <ChevronDown size={16} />
              ) : (
                <ChevronRight size={16} />
              )}
            </button>
            
            {openDropdowns.academicManagement && (
              <div className="ml-8 mt-2 space-y-1">
                {academicManagementItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      className={`
                        flex items-center space-x-3 px-4 py-2.5 rounded-lg transition-colors text-sm
                        ${isActive 
                          ? 'bg-primary-lighter border border-primary-light text-primary-dark' 
                          : 'text-primary-light hover:text-white hover:bg-primary-lighter/50'
                        }
                      `}
                    >
                      <Icon size={18} />
                      <span>{item.label}</span>
                      {item.id === 'dashboard' && pathname === '/' && (
                        <span className="ml-auto w-2 h-2 bg-green-400 rounded-full"></span>
                      )}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          {/* Staff Management Dropdown */}
          <div className="mb-3">
            <button
              onClick={() => toggleDropdown('staffManagement')}
              className="w-full flex items-center justify-between px-4 py-3 rounded-lg transition-colors border border-primary-lighter text-white hover:text-primary-dark hover:bg-primary-lighter"
            >
              <div className="flex items-center space-x-3">
                <UserCog size={20} />
                <span className="font-medium">Staff Management</span>
              </div>
              {openDropdowns.staffManagement ? (
                <ChevronDown size={16} />
              ) : (
                <ChevronRight size={16} />
              )}
            </button>
            
            {openDropdowns.staffManagement && (
              <div className="ml-8 mt-2 space-y-1">
                {staffManagementItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      className={`
                        flex items-center space-x-3 px-4 py-2.5 rounded-lg transition-colors text-sm
                        ${isActive 
                          ? 'bg-primary-lighter border border-primary-light text-primary-dark' 
                          : 'text-primary-light hover:text-white hover:bg-primary-lighter/50'
                        }
                      `}
                    >
                      <Icon size={18} />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          {/* System Operations Dropdown */}
          <div className="mb-3">
            <button
              onClick={() => toggleDropdown('systemOperations')}
              className="w-full flex items-center justify-between px-4 py-3 rounded-lg transition-colors border border-primary-lighter text-white hover:text-primary-dark hover:bg-primary-lighter"
            >
              <div className="flex items-center space-x-3">
                <Building size={20} />
                <span className="font-medium">System Operations</span>
              </div>
              {openDropdowns.systemOperations ? (
                <ChevronDown size={16} />
              ) : (
                <ChevronRight size={16} />
              )}
            </button>
            
            {openDropdowns.systemOperations && (
              <div className="ml-8 mt-2 space-y-1">
                {systemOperationsItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.id}
                      href={item.href}
                      className={`
                        flex items-center space-x-3 px-4 py-2.5 rounded-lg transition-colors text-sm
                        ${isActive 
                          ? 'bg-primary-lighter border border-primary-light text-primary-dark' 
                          : 'text-primary-light hover:text-white hover:bg-primary-lighter/50'
                        }
                      `}
                    >
                      <Icon size={18} />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          {/* Direct Links */}
          <div className="mt-6 pt-4 border-t border-primary-light/30 space-y-2">
            <Link
              href="/profile"
              className={`
                w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors border border-primary-lighter
                ${pathname === '/profile'
                  ? 'bg-primary-lighter border border-primary-light text-primary-dark' 
                  : 'text-white hover:text-primary-dark hover:bg-primary-lighter'
                }
              `}
            >
              <User size={20} />
              <span>My Profile</span>
            </Link>

            <Link
              href="/settings"
              className={`
                w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors border border-primary-lighter
                ${pathname === '/settings'
                  ? 'bg-primary-lighter border border-primary-light text-primary-dark' 
                  : 'text-white hover:text-primary-dark hover:bg-primary-lighter'
                }
              `}
            >
              <Settings size={20} />
              <span>System Settings</span>
            </Link>
            
            <button
              onClick={handleLogoutClick}
              className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors border border-primary-lighter text-white hover:text-primary-dark hover:bg-primary-lighter"
            >
              <LogOut size={20} />
              <span>Logout</span>
            </button>
          </div>

          {/* Support Information */}
          <div className="mt-6 p-4 bg-primary-dark rounded-lg">
            <div className="flex items-center space-x-2 mb-3">
              <Shield size={18} className="text-primary-light" />
              <h3 className="font-semibold text-primary-lighter">Support Information</h3>
            </div>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <Mail size={16} className="text-primary-light" />
                <span className="text-sm">{supportInfo.email}</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone size={16} className="text-primary-light" />
                <span className="text-sm">{supportInfo.phone}</span>
              </div>
            </div>
          </div>
        </nav>

        {/* Admin Profile Section */}
        <div className="flex-shrink-0 w-full p-4 border-t border-primary-light">
          <div className="bg-primary-lighter rounded-lg overflow-hidden">
            <div className="p-3">
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <div className="w-10 h-10 bg-primary-dark rounded-full flex items-center justify-center">
                    <User size={20} className="text-white" />
                  </div>
                  {statusBadge && (
                    <span className={`absolute -bottom-1 -right-1 w-3 h-3 ${statusBadge.color} border-2 border-primary-lighter rounded-full`}></span>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-primary-dark truncate">
                    {getUserFullName()}
                  </p>
                  <p className="text-sm text-primary-dark truncate">
                    {getUserEmail()}
                  </p>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-xs font-medium text-primary-dark/80">
                      {getUserRole()}
                    </span>
                    {statusBadge && (
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${statusBadge.bgColor} ${statusBadge.textColor} border ${statusBadge.borderColor}`}>
                        {statusBadge.text}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}