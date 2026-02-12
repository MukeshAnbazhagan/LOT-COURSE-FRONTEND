import React from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import {
  FiHome,
  FiBook,
  FiCalendar,
  FiUsers,
  FiDollarSign,
  FiBarChart2,
  FiArrowLeft,
} from 'react-icons/fi';
import { useAuthStore } from '../../store/index';

const AdminLayout = () => {
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);

  const navItems = [
    { path: '/admin', label: 'Dashboard', icon: FiHome, end: true },
    { path: '/admin/courses', label: 'Courses', icon: FiBook },
    { path: '/admin/events', label: 'Events', icon: FiCalendar },
    { path: '/admin/users', label: 'Users', icon: FiUsers },
    { path: '/admin/payments', label: 'Payments', icon: FiDollarSign },
    { path: '/admin/analytics', label: 'Analytics', icon: FiBarChart2 },
  ];

  return (
    <div className="pt-20 min-h-screen bg-gray-100">
      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-secondary min-h-screen fixed left-0 top-20 overflow-y-auto">
          <div className="p-6">
            <h2 className="text-white font-bold text-lg mb-1">Admin Panel</h2>
            <p className="text-gray-400 text-sm">{user?.name}</p>
          </div>

          <nav className="px-3">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.end}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded-lg mb-1 transition text-sm font-medium ${
                      isActive
                        ? 'bg-primary text-white'
                        : 'text-gray-300 hover:bg-white/10 hover:text-white'
                    }`
                  }
                >
                  <Icon size={18} />
                  {item.label}
                </NavLink>
              );
            })}
          </nav>

          <div className="px-3 mt-8 mb-6">
            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-400 hover:bg-white/10 hover:text-white transition text-sm font-medium w-full"
            >
              <FiArrowLeft size={18} />
              Back to Site
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="ml-64 flex-1 p-8 min-h-screen">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;