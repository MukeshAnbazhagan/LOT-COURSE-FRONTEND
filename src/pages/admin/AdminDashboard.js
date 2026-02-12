import React, { useEffect, useState } from 'react';
import { FiUsers, FiBook, FiCalendar, FiDollarSign, FiTrendingUp, FiUserPlus } from 'react-icons/fi';
import { adminAPI } from '../../services/api';
import { toast } from 'react-toastify';

const AdminDashboard = () => {
  const [overview, setOverview] = useState(null);
  const [popularCourses, setPopularCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [overviewRes, popularRes] = await Promise.all([
        adminAPI.getOverview(),
        adminAPI.getPopularCourses(5),
      ]);
      setOverview(overviewRes.data);
      setPopularCourses(popularRes.data.data || []);
    } catch (error) {
      toast.error('Failed to load admin dashboard');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center py-12 text-gray-500">Loading dashboard...</div>;
  }

  if (!overview) {
    return <div className="text-center py-12 text-gray-500">Failed to load data</div>;
  }

  const statCards = [
    { label: 'Total Users', value: overview.total_users, icon: FiUsers, color: 'bg-blue-500' },
    { label: 'Total Courses', value: overview.total_courses, icon: FiBook, color: 'bg-green-500' },
    { label: 'Total Enrollments', value: overview.total_enrollments, icon: FiTrendingUp, color: 'bg-purple-500' },
    { label: 'Total Events', value: overview.total_events, icon: FiCalendar, color: 'bg-orange-500' },
    { label: 'Total Revenue', value: `₹${overview.total_revenue.toLocaleString()}`, icon: FiDollarSign, color: 'bg-emerald-500' },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-secondary">Admin Dashboard</h1>
        <p className="text-gray-600">Overview of your platform</p>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-white rounded-lg shadow-md p-5">
              <div className="flex items-center justify-between mb-3">
                <div className={`w-10 h-10 ${stat.color} rounded-lg flex items-center justify-center`}>
                  <Icon className="text-white" size={20} />
                </div>
              </div>
              <p className="text-2xl font-bold text-secondary">{stat.value}</p>
              <p className="text-sm text-gray-600">{stat.label}</p>
            </div>
          );
        })}
      </div>

      {/* Last 30 Days */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="bg-white rounded-lg shadow-md p-5 border-l-4 border-blue-500">
          <div className="flex items-center gap-2 mb-2">
            <FiUserPlus className="text-blue-500" />
            <p className="text-sm text-gray-600">New Users (30d)</p>
          </div>
          <p className="text-2xl font-bold text-secondary">{overview.last_30_days.new_users}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-5 border-l-4 border-green-500">
          <div className="flex items-center gap-2 mb-2">
            <FiTrendingUp className="text-green-500" />
            <p className="text-sm text-gray-600">New Enrollments (30d)</p>
          </div>
          <p className="text-2xl font-bold text-secondary">{overview.last_30_days.new_enrollments}</p>
        </div>
        <div className="bg-white rounded-lg shadow-md p-5 border-l-4 border-emerald-500">
          <div className="flex items-center gap-2 mb-2">
            <FiDollarSign className="text-emerald-500" />
            <p className="text-sm text-gray-600">Revenue (30d)</p>
          </div>
          <p className="text-2xl font-bold text-secondary">₹{overview.last_30_days.revenue.toLocaleString()}</p>
        </div>
      </div>

      {/* Popular Courses */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-lg font-bold text-secondary mb-4">Top Courses by Enrollment</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="pb-3 text-sm font-semibold text-gray-600">Course</th>
                <th className="pb-3 text-sm font-semibold text-gray-600">Enrollments</th>
                <th className="pb-3 text-sm font-semibold text-gray-600">Rating</th>
                <th className="pb-3 text-sm font-semibold text-gray-600">Completions</th>
                <th className="pb-3 text-sm font-semibold text-gray-600">Rate</th>
                <th className="pb-3 text-sm font-semibold text-gray-600">Price</th>
              </tr>
            </thead>
            <tbody>
              {popularCourses.map((course) => (
                <tr key={course.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 font-medium text-secondary">{course.title}</td>
                  <td className="py-3 text-gray-700">{course.total_enrollments}</td>
                  <td className="py-3 text-gray-700">⭐ {course.rating.toFixed(1)}</td>
                  <td className="py-3 text-gray-700">{course.completions}</td>
                  <td className="py-3">
                    <span className={`text-sm font-semibold ${course.completion_rate >= 70 ? 'text-green-600' : course.completion_rate >= 40 ? 'text-yellow-600' : 'text-red-600'}`}>
                      {course.completion_rate.toFixed(0)}%
                    </span>
                  </td>
                  <td className="py-3 text-gray-700">₹{course.price.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {popularCourses.length === 0 && (
            <p className="text-center text-gray-500 py-6">No course data available</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;