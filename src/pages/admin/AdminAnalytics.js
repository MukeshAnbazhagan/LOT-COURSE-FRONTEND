import React, { useEffect, useState } from 'react';
import { FiTrendingUp, FiDollarSign, FiUsers } from 'react-icons/fi';
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { adminAPI } from '../../services/api';
import { toast } from 'react-toastify';

const AdminAnalytics = () => {
  const [revenueData, setRevenueData] = useState(null);
  const [enrollmentData, setEnrollmentData] = useState(null);
  const [days, setDays] = useState(30);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnalytics();
  }, [days]);

  const fetchAnalytics = async () => {
    setLoading(true);
    try {
      const [revRes, enrollRes] = await Promise.all([
        adminAPI.getRevenue(days),
        adminAPI.getEnrollments(days),
      ]);
      setRevenueData(revRes.data);
      setEnrollmentData(enrollRes.data);
    } catch (error) {
      toast.error('Failed to load analytics');
    } finally {
      setLoading(false);
    }
  };

  const dayOptions = [7, 14, 30, 60, 90, 180, 365];

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-secondary">Analytics</h1>
          <p className="text-gray-600">Revenue and enrollment trends</p>
        </div>
        <select
          value={days}
          onChange={(e) => setDays(parseInt(e.target.value))}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
        >
          {dayOptions.map((d) => (
            <option key={d} value={d}>Last {d} days</option>
          ))}
        </select>
      </div>

      {loading ? (
        <div className="text-center py-12 text-gray-500">Loading analytics...</div>
      ) : (
        <>
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-emerald-500 rounded-lg flex items-center justify-center">
                  <FiDollarSign className="text-white" size={20} />
                </div>
                <p className="text-sm text-gray-600">Revenue ({days}d)</p>
              </div>
              <p className="text-3xl font-bold text-secondary">
                ₹{(revenueData?.total_revenue || 0).toLocaleString()}
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                  <FiUsers className="text-white" size={20} />
                </div>
                <p className="text-sm text-gray-600">Enrollments ({days}d)</p>
              </div>
              <p className="text-3xl font-bold text-secondary">
                {enrollmentData?.total_enrollments || 0}
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center">
                  <FiTrendingUp className="text-white" size={20} />
                </div>
                <p className="text-sm text-gray-600">Transactions ({days}d)</p>
              </div>
              <p className="text-3xl font-bold text-secondary">
                {revenueData?.daily_data?.reduce((sum, d) => sum + d.transactions, 0) || 0}
              </p>
            </div>
          </div>

          {/* Revenue Chart */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <h2 className="text-lg font-bold text-secondary mb-4">Revenue Trend</h2>
            {revenueData?.daily_data?.length > 0 ? (
              <ResponsiveContainer width="100%" height={350}>
                <LineChart data={revenueData.daily_data}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis
                    dataKey="date"
                    tick={{ fontSize: 12 }}
                    tickFormatter={(val) => new Date(val).toLocaleDateString('en', { month: 'short', day: 'numeric' })}
                  />
                  <YAxis tick={{ fontSize: 12 }} tickFormatter={(val) => `₹${val}`} />
                  <Tooltip
                    formatter={(value) => [`₹${value.toLocaleString()}`, 'Revenue']}
                    labelFormatter={(label) => new Date(label).toLocaleDateString()}
                  />
                  <Legend />
                  <Line type="monotone" dataKey="revenue" stroke="#e67e22" strokeWidth={2} dot={{ r: 3 }} name="Revenue" />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-center text-gray-500 py-12">No revenue data for this period</p>
            )}
          </div>

          {/* Enrollment Chart */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <h2 className="text-lg font-bold text-secondary mb-4">Enrollment Trend</h2>
            {enrollmentData?.daily_data?.length > 0 ? (
              <ResponsiveContainer width="100%" height={350}>
                <BarChart data={enrollmentData.daily_data}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                  <XAxis
                    dataKey="date"
                    tick={{ fontSize: 12 }}
                    tickFormatter={(val) => new Date(val).toLocaleDateString('en', { month: 'short', day: 'numeric' })}
                  />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip
                    formatter={(value) => [value, 'Enrollments']}
                    labelFormatter={(label) => new Date(label).toLocaleDateString()}
                  />
                  <Legend />
                  <Bar dataKey="enrollments" fill="#3b82f6" radius={[4, 4, 0, 0]} name="Enrollments" />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <p className="text-center text-gray-500 py-12">No enrollment data for this period</p>
            )}
          </div>

          {/* Transactions Table */}
          {revenueData?.daily_data?.length > 0 && (
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-lg font-bold text-secondary mb-4">Daily Breakdown</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="pb-3 text-sm font-semibold text-gray-600">Date</th>
                      <th className="pb-3 text-sm font-semibold text-gray-600">Revenue</th>
                      <th className="pb-3 text-sm font-semibold text-gray-600">Transactions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[...revenueData.daily_data].reverse().slice(0, 15).map((day) => (
                      <tr key={day.date} className="border-b border-gray-100">
                        <td className="py-3 text-sm text-gray-700">{new Date(day.date).toLocaleDateString()}</td>
                        <td className="py-3 text-sm font-semibold text-secondary">₹{day.revenue.toLocaleString()}</td>
                        <td className="py-3 text-sm text-gray-700">{day.transactions}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default AdminAnalytics;