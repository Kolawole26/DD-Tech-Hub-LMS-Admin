'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from "next/image";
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
  Phone,
  Mail,
  School,
} from 'lucide-react';

export default function AdminSidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const pathname = usePathname();

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home, href: '/' },
    { id: 'courses', label: 'Course Management', icon: BookOpen, href: '/courses' },
    { id: 'scheduling', label: 'Class Scheduling', icon: Calendar, href: '/scheduling' },
    { id: 'assessments', label: 'Assessment Management', icon: FileText, href: '/assessments' },
    // add for teacher and teams
    { id: 'teachers', label: 'Teacher Management', icon: School, href: '/teachers' },
    { id: 'teams', label: 'Team Management', icon: Users, href: '/teams' },
    { id: 'certificates', label: 'Certificate Generation', icon: Award, href: '/certificates' },
    { id: 'analytics', label: 'Dashboard & Analytics', icon: BarChart3, href: '/analytics' },
    { id: 'communications', label: 'Communication & Support', icon: MessageSquare, href: '/communications' },
  ];

  const supportInfo = {
    email: 'info@ddsa-live.com',
    phone: '(+234) 703 3674 823'
  };

  return (
    <>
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
          <h2 className="text-sm font-semibold text-primary-lighter uppercase tracking-wider px-4 py-2">
            ADMINISTRATION
          </h2>
          
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.id}
                href={item.href}
                className={`
                  w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors border border-primary-lighter shadow-sm
                  ${isActive 
                    ? 'bg-primary-lighter border border-primary-light text-primary-dark' 
                    : 'text-white hover:text-primary-dark hover:bg-primary-lighter'
                  }
                `}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </Link>
            );
          })}

          <div className="mt-8 p-4 bg-primary-dark rounded-lg">
            <h3 className="font-semibold mb-3 text-primary-lighter">Support Information</h3>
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

        <div className="flex-shrink-0 w-full p-4 border-t border-primary-light">
          <div className="flex items-center space-x-3 p-3 bg-primary-lighter rounded-lg">
            <div className="w-10 h-10 bg-primary-dark rounded-full flex items-center justify-center">
              <Users size={20} className="text-white" />
            </div>
            <div className="flex-1">
              <p className="font-medium text-primary-dark">Administrator</p>
              <p className="text-sm text-primary-dark">System Admin</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}