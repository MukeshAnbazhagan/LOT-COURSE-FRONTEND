import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FiCalendar, FiClock, FiMapPin, FiUsers, FiDownload } from 'react-icons/fi';
import { eventsAPI } from '../services/api';
import { useAuthStore } from '../store/index';
import { toast } from 'react-toastify';

const EventDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const [event, setEvent] = useState(null);
  const [activeTab, setActiveTab] = useState('agenda');
  const [registrants, setRegistrants] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEvent();
  }, [id]);

  useEffect(() => {
    if (activeTab === 'registrants') {
      fetchRegistrants();
    }
  }, [activeTab]);

  const fetchEvent = async () => {
    try {
      const res = await eventsAPI.getById(id);
      setEvent(res.data);
    } catch (error) {
      toast.error('Failed to load event');
    } finally {
      setLoading(false);
    }
  };

  const fetchRegistrants = async () => {
    try {
      const res = await eventsAPI.getRegistrants(id);
      setRegistrants(res.data.data || []);
    } catch (error) {
      console.error('Failed to load registrants');
    }
  };

  const handleRSVP = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    try {
      const res = await eventsAPI.rsvp(id);
      toast.success('RSVP successful! Check WhatsApp for confirmation.');
      
      // Download calendar file
      if (res.data.calendar_download) {
        downloadCalendar();
      }
      
      fetchEvent();
    } catch (error) {
      toast.error(error.response?.data?.detail || 'Failed to RSVP');
    }
  };

  const downloadCalendar = async () => {
    try {
      const res = await eventsAPI.getCalendar(id);
      const blob = new Blob([res.data.content], { type: 'text/calendar' });
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = res.data.filename;
      a.click();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error('Failed to download calendar');
    }
  };

  if (loading) {
    return (
      <main className="pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 text-center py-12">
          <p className="text-gray-500">Loading event...</p>
        </div>
      </main>
    );
  }

  if (!event) {
    return (
      <main className="pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 text-center py-12">
          <p className="text-gray-500">Event not found</p>
        </div>
      </main>
    );
  }

  const tabs = ['agenda', 'instructor', 'registrants'];

  return (
    <main className="pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header Section */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2">
              <div className="inline-block bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold mb-4">
                LIVE EVENT
              </div>
              <h1 className="text-4xl font-bold text-secondary mb-4">{event.title}</h1>
              <p className="text-gray-600 mb-6">{event.description}</p>

              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-3 text-gray-700">
                  <FiCalendar className="text-primary" size={20} />
                  <span className="font-medium">{event.date}</span>
                </div>
                <div className="flex items-center gap-3 text-gray-700">
                  <FiClock className="text-primary" size={20} />
                  <span className="font-medium">{event.time} ({event.duration} min)</span>
                </div>
                <div className="flex items-center gap-3 text-gray-700">
                  <FiMapPin className="text-primary" size={20} />
                  <span className="font-medium">{event.location || 'Online'}</span>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <img
                  src={event.instructor.image || 'https://via.placeholder.com/50'}
                  alt={event.instructor.name}
                  className="w-12 h-12 rounded-full"
                />
                <div>
                  <p className="text-sm text-gray-600">Host</p>
                  <p className="font-semibold text-secondary">{event.instructor.name}</p>
                </div>
              </div>
            </div>

            {/* RSVP Card */}
            <div className="bg-gray-50 rounded-lg p-6">
              <div
                className="w-full h-40 rounded-lg mb-4 bg-gradient-to-r from-primary to-orange-600"
                style={{
                  backgroundImage: `url(${event.image})`,
                  backgroundSize: 'cover',
                }}
              />

              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">
                    <FiUsers className="inline mr-1" />
                    Registrations
                  </span>
                  <span className="font-semibold text-secondary">
                    {event.registered}/{event.capacity}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-primary h-2 rounded-full"
                    style={{ width: `${(event.registered / event.capacity) * 100}%` }}
                  />
                </div>
              </div>

              <button
                onClick={handleRSVP}
                disabled={event.registered >= event.capacity}
                className="w-full px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-orange-600 transition disabled:bg-gray-400 disabled:cursor-not-allowed mb-3"
              >
                {event.registered >= event.capacity ? 'Event Full' : 'RSVP Now'}
              </button>

              <button
                onClick={downloadCalendar}
                className="w-full px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:border-primary hover:text-primary transition flex items-center justify-center gap-2"
              >
                <FiDownload />
                Add to Calendar
              </button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-md">
          <div className="border-b border-gray-200">
            <div className="flex overflow-x-auto">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-4 font-semibold capitalize whitespace-nowrap border-b-2 transition ${
                    activeTab === tab
                      ? 'border-primary text-primary'
                      : 'border-transparent text-gray-600 hover:text-secondary'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="p-8">
            {/* Agenda Tab */}
            {activeTab === 'agenda' && (
              <div>
                <h3 className="text-xl font-bold text-secondary mb-6">Event Agenda</h3>
                {event.agenda && event.agenda.length > 0 ? (
                  <div className="space-y-6">
                    {event.agenda.map((item, index) => (
                      <div key={item.id} className="flex gap-4">
                        <div className="flex-shrink-0 w-24 text-right">
                          <p className="text-sm font-semibold text-primary">
                            {item.start_time}
                          </p>
                          <p className="text-xs text-gray-500">{item.end_time}</p>
                        </div>
                        <div className="flex-1 border-l-2 border-primary pl-6 pb-6">
                          <h4 className="font-semibold text-secondary mb-2">{item.title}</h4>
                          {item.description && (
                            <p className="text-gray-600 mb-2">{item.description}</p>
                          )}
                          {item.speaker && (
                            <p className="text-sm text-gray-500">
                              Speaker: <span className="font-medium">{item.speaker}</span>
                            </p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 text-center py-8">No agenda available</p>
                )}
              </div>
            )}

            {/* Instructor Tab */}
            {activeTab === 'instructor' && (
              <div>
                <div className="flex items-start gap-6">
                  <img
                    src={event.instructor.image || 'https://via.placeholder.com/100'}
                    alt={event.instructor.name}
                    className="w-24 h-24 rounded-full"
                  />
                  <div>
                    <h3 className="text-2xl font-bold text-secondary mb-2">
                      {event.instructor.name}
                    </h3>
                    <p className="text-gray-600">{event.instructor.bio}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Registrants Tab */}
            {activeTab === 'registrants' && (
              <div>
                <h3 className="text-xl font-bold text-secondary mb-6">
                  Registered Participants ({registrants.length})
                </h3>
                {registrants.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {registrants.map((registrant) => (
                      <div
                        key={registrant.id}
                        className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg"
                      >
                        <div className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center font-semibold">
                          {registrant.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="font-semibold text-secondary">{registrant.name}</p>
                          <p className="text-xs text-gray-500">
                            {new Date(registrant.registered_at).toLocaleDateString()}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-gray-500 text-center py-8">No registrants yet</p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};

export default EventDetail;