import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  FiBook,
  FiCalendar,
  FiTrendingUp,
  FiAward,
  FiSettings,
  FiHome,
  FiClock,
  FiExternalLink,
} from 'react-icons/fi';
import { toast } from 'react-toastify';
import { dashboardAPI, eventsAPI } from '../services/api';
import { useAuthStore } from '../store/index';
import { formatDate, formatPrice } from '../utils/helpers';

const Dashboard = () => {
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const [activeTab, setActiveTab] = useState('overview');
  const [overview, setOverview] = useState(null);
  const [myCourses, setMyCourses] = useState([]);
  const [schedule, setSchedule] = useState([]);
  const [progress, setProgress] = useState([]);
  const [certificates, setCertificates] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchData();
  }, [activeTab, user, navigate]);

  const fetchData = async () => {
    setLoading(true);
    try {
      if (activeTab === 'overview') {
        const res = await dashboardAPI.getOverview();
        setOverview(res.data);
      } else if (activeTab === 'courses') {
        const res = await dashboardAPI.getMyCourses();
        setMyCourses(res.data.data);
      } else if (activeTab === 'schedule') {
        const res = await eventsAPI.getMySchedule();
        setSchedule(res.data.data || []);
      } else if (activeTab === 'progress') {
        const res = await dashboardAPI.getProgress();
        setProgress(res.data.data);
      } else if (activeTab === 'certificates') {
        const res = await dashboardAPI.getCertificates();
        setCertificates(res.data.data);
      }
    } catch (error) {
      toast.error('Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const tabs = [
    { id: 'overview', label: 'Overview', icon: FiHome },
    { id: 'courses', label: 'My Courses', icon: FiBook },
    { id: 'schedule', label: 'My Schedule', icon: FiCalendar },
    { id: 'progress', label: 'Progress', icon: FiTrendingUp },
    { id: 'certificates', label: 'Certificates', icon: FiAward },
    { id: 'settings', label: 'Settings', icon: FiSettings },
  ];

  return (
    <main className="pt-24 pb-12 min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-secondary mb-2">
            Welcome back, {user?.name}!
          </h1>
          <p className="text-gray-600">Manage your learning journey</p>
        </div>

        {/* Tabs Navigation */}
        <div className="bg-white rounded-lg shadow-md mb-8">
          <div className="flex overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-6 py-4 font-semibold whitespace-nowrap border-b-2 transition ${
                    activeTab === tab.id
                      ? 'border-primary text-primary'
                      : 'border-transparent text-gray-600 hover:text-secondary'
                  }`}
                >
                  <Icon size={20} />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Content */}
        <div>
          {loading ? (
            <div className="text-center py-12 text-gray-500">Loading...</div>
          ) : (
            <>
              {/* Overview Tab */}
              {activeTab === 'overview' && overview && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-white rounded-lg shadow-md p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-600 mb-2">Total Courses</p>
                        <p className="text-4xl font-bold text-secondary">{overview.total_courses}</p>
                      </div>
                      <FiBook className="w-12 h-12 text-primary opacity-20" />
                    </div>
                  </div>
                  <div className="bg-white rounded-lg shadow-md p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-600 mb-2">Completed</p>
                        <p className="text-4xl font-bold text-success">{overview.completed_courses}</p>
                      </div>
                      <FiAward className="w-12 h-12 text-success opacity-20" />
                    </div>
                  </div>
                  <div className="bg-white rounded-lg shadow-md p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-600 mb-2">Avg Progress</p>
                        <p className="text-4xl font-bold text-primary">{overview.average_progress}%</p>
                      </div>
                      <FiTrendingUp className="w-12 h-12 text-primary opacity-20" />
                    </div>
                  </div>
                  {overview.badges && overview.badges.length > 0 && (
                    <div className="md:col-span-3 bg-white rounded-lg shadow-md p-6">
                      <h3 className="text-lg font-semibold text-secondary mb-4 flex items-center gap-2">
                        <FiAward className="text-primary" /> Badges Earned
                      </h3>
                      <div className="flex gap-4">
                        {overview.badges.map((badge) => (
                          <div key={badge} className="px-4 py-2 bg-yellow-100 text-yellow-800 rounded-full font-semibold">
                            {badge}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* My Courses Tab */}
              {activeTab === 'courses' && (
                <div className="bg-white rounded-lg shadow-md p-6">
                  {myCourses.length > 0 ? (
                    <div className="space-y-4">
                      {myCourses.map((course) => (
                        <div
                          key={course.id}
                          className="flex items-center gap-4 p-4 border border-gray-200 rounded-lg hover:shadow-md transition cursor-pointer"
                          onClick={() => navigate(`/courses/${course.id}`)}
                        >
                          <div
                            className="w-20 h-20 rounded-lg bg-gradient-to-r from-primary to-orange-600 flex-shrink-0"
                            style={{ backgroundImage: `url(${course.image})`, backgroundSize: 'cover' }}
                          />
                          <div className="flex-grow">
                            <h3 className="font-bold text-secondary mb-1">{course.title}</h3>
                            <p className="text-sm text-gray-600 mb-2">{course.instructor_name}</p>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div className="bg-primary h-2 rounded-full transition-all" style={{ width: `${course.progress}%` }} />
                            </div>
                          </div>
                          <div className="text-right flex-shrink-0">
                            <p className="font-bold text-primary text-lg">{Math.round(course.progress)}%</p>
                            {course.completed && <p className="text-xs text-success font-semibold">Completed</p>}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <FiBook className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                      <p className="text-gray-500 text-lg mb-2">No courses yet</p>
                      <a href="/courses" className="inline-block mt-4 px-6 py-2 bg-primary text-white rounded-lg font-semibold hover:bg-orange-600 transition">
                        Browse Courses
                      </a>
                    </div>
                  )}
                </div>
              )}

              {/* Schedule Tab */}
              {activeTab === 'schedule' && (
                <div className="space-y-4">
                  {schedule.length > 0 ? (
                    schedule.map((event) => (
                      <div
                        key={event.id}
                        className="bg-white rounded-lg shadow-md p-6 flex items-center gap-6 hover:shadow-lg transition"
                      >
                        {/* Date Badge */}
                        <div className="flex-shrink-0 w-16 h-16 bg-primary/10 rounded-lg flex flex-col items-center justify-center">
                          <span className="text-xs text-primary font-semibold uppercase">
                            {new Date(event.date).toLocaleDateString('en', { month: 'short' })}
                          </span>
                          <span className="text-2xl font-bold text-secondary">
                            {new Date(event.date).getDate()}
                          </span>
                        </div>

                        {/* Event Info */}
                        <div className="flex-grow">
                          <h3 className="font-bold text-secondary mb-1">{event.title}</h3>
                          <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                            <span className="flex items-center gap-1">
                              <FiClock size={14} /> {event.time}
                            </span>
                            <span className="flex items-center gap-1">
                              <FiCalendar size={14} /> {event.duration} min
                            </span>
                            <span>{event.instructor_name}</span>
                          </div>
                          <div className="flex items-center gap-2 mt-2">
                            <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full font-semibold">
                              {event.event_type}
                            </span>
                            <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-semibold">
                              {event.registration_status}
                            </span>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex-shrink-0 flex gap-2">
                          {event.event_url && (
                            <a
                              href={event.event_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-semibold hover:bg-orange-600 transition flex items-center gap-1"
                            >
                              <FiExternalLink size={14} /> Join
                            </a>
                          )}
                          <button
                            onClick={() => navigate(`/events/${event.id}`)}
                            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg text-sm font-semibold hover:border-primary hover:text-primary transition"
                          >
                            Details
                          </button>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="text-center py-12 bg-white rounded-lg shadow-md">
                      <FiCalendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                      <p className="text-gray-500 text-lg mb-2">No upcoming events</p>
                      <p className="text-gray-400 text-sm">RSVP to events to see them in your schedule</p>
                      <a href="/events" className="inline-block mt-4 px-6 py-2 bg-primary text-white rounded-lg font-semibold hover:bg-orange-600 transition">
                        Browse Events
                      </a>
                    </div>
                  )}
                </div>
              )}

              {/* Progress Tab */}
              {activeTab === 'progress' && (
                <div className="space-y-4">
                  {progress.length > 0 ? (
                    progress.map((p) => (
                      <div key={p.course_id} className="bg-white rounded-lg shadow-md p-6">
                        <h3 className="font-bold text-secondary mb-4">{p.course_title}</h3>
                        <div className="space-y-2">
                          <div className="flex justify-between text-sm text-gray-600 mb-2">
                            <span>Lectures Completed</span>
                            <span className="font-semibold">{p.completed_lectures} / {p.total_lectures}</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-3">
                            <div className="bg-success h-3 rounded-full transition-all" style={{ width: `${p.progress_percentage}%` }} />
                          </div>
                          <p className="text-sm text-gray-500 mt-2">{Math.round(p.progress_percentage)}% Complete</p>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-center text-gray-500 py-8">No progress data available</p>
                  )}
                </div>
              )}

              {/* Certificates Tab */}
              {activeTab === 'certificates' && (
                <div className="bg-white rounded-lg shadow-md p-6">
                  {certificates.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {certificates.map((cert) => (
                        <div key={cert.id} className="border-2 border-primary rounded-lg p-6 bg-gradient-to-br from-primary/5 to-orange-500/5">
                          <FiAward className="w-12 h-12 text-primary mb-4" />
                          <h3 className="font-bold text-secondary mb-2">{cert.course_title}</h3>
                          <p className="text-sm text-gray-600 mb-4">Certificate #{cert.certificate_number}</p>
                          <p className="text-xs text-gray-500 mb-4">Issued: {formatDate(cert.issued_at)}</p>
                          <div className="flex gap-2">
                            <button
                              onClick={() => window.open(cert.certificate_url, '_blank')}
                              className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-semibold hover:bg-orange-600 transition"
                            >
                              Download
                            </button>
                            <button
                              onClick={() => navigate('/certificates')}
                              className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg text-sm font-semibold hover:border-primary hover:text-primary transition"
                            >
                              View All
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-center text-gray-500 py-8">
                      No certificates earned yet. Complete your courses to earn certificates!
                    </p>
                  )}
                </div>
              )}

              {/* Settings Tab */}
              {activeTab === 'settings' && (
                <div className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="text-lg font-bold text-secondary mb-6">Account Settings</h3>
                  <div className="space-y-4">
                    <div className="pb-4 border-b">
                      <p className="text-sm text-gray-600">Name</p>
                      <p className="font-semibold text-secondary">{user?.name}</p>
                    </div>
                    <div className="pb-4 border-b">
                      <p className="text-sm text-gray-600">Email</p>
                      <p className="font-semibold text-secondary">{user?.email}</p>
                    </div>
                    <div className="pb-4 border-b">
                      <p className="text-sm text-gray-600">Phone</p>
                      <p className="font-semibold text-secondary">{user?.phone || 'Not set'}</p>
                    </div>
                    <div className="pb-4 border-b">
                      <p className="text-sm text-gray-600">Member Since</p>
                      <p className="font-semibold text-secondary">{user?.created_at ? formatDate(user.created_at) : 'N/A'}</p>
                    </div>
                    <button className="px-6 py-2 bg-primary text-white rounded-lg font-semibold hover:bg-orange-600 transition mt-4">
                      Edit Profile
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </main>
  );
};

export default Dashboard;