import React, { useEffect, useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiCalendar, FiMapPin, FiClock, FiUsers, FiGrid, FiList } from 'react-icons/fi';
import { Calendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import { eventsAPI } from '../services/api';
import { toast } from 'react-toastify';

const localizer = momentLocalizer(moment);

const Events = () => {
  const navigate = useNavigate();
  const [events, setEvents] = useState([]);
  const [filters, setFilters] = useState({
    search: '',
    event_type: '',
    date_from: '',
    date_to: '',
  });
  const [viewMode, setViewMode] = useState('grid');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchEvents();
  }, [filters]);

  const fetchEvents = async () => {
    setLoading(true);
    try {
      const res = await eventsAPI.getAll(filters);
      setEvents(res.data.data || []);
    } catch (error) {
      toast.error('Failed to load events');
    } finally {
      setLoading(false);
    }
  };

  // Transform events for react-big-calendar
  const calendarEvents = useMemo(() => {
    return events.map((event) => {
      const startDate = new Date(`${event.date}T${event.time || '09:00'}`);
      const endDate = new Date(startDate.getTime() + (event.duration || 60) * 60000);
      return {
        id: event.id,
        title: event.title,
        start: startDate,
        end: endDate,
        resource: event,
      };
    });
  }, [events]);

  const eventTypes = ['Workshops (online)', 'Live events', 'Participate online event'];

  // Custom calendar event styling
  const eventStyleGetter = () => ({
    style: {
      backgroundColor: '#e67e22',
      borderRadius: '4px',
      color: 'white',
      border: 'none',
      fontSize: '12px',
      padding: '2px 6px',
    },
  });

  return (
    <main className="pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-secondary mb-2">Upcoming Events</h1>
          <p className="text-gray-600">Join live workshops and interactive sessions</p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <input
              type="text"
              placeholder="Search events..."
              value={filters.search}
              onChange={(e) => setFilters({ ...filters, search: e.target.value })}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
            />
            <select
              value={filters.event_type}
              onChange={(e) => setFilters({ ...filters, event_type: e.target.value })}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
            >
              <option value="">All Event Types</option>
              {eventTypes.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
            <input
              type="date"
              value={filters.date_from}
              onChange={(e) => setFilters({ ...filters, date_from: e.target.value })}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
              placeholder="From Date"
            />
            <input
              type="date"
              value={filters.date_to}
              onChange={(e) => setFilters({ ...filters, date_to: e.target.value })}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
              placeholder="To Date"
            />
          </div>
        </div>

        {/* View Mode Toggle */}
        <div className="flex justify-end mb-6">
          <div className="inline-flex rounded-lg border border-gray-300">
            <button
              onClick={() => setViewMode('grid')}
              className={`px-4 py-2 rounded-l-lg flex items-center gap-2 ${
                viewMode === 'grid' ? 'bg-primary text-white' : 'bg-white text-gray-700 hover:bg-gray-50'
              }`}
            >
              <FiGrid size={16} /> Grid
            </button>
            <button
              onClick={() => setViewMode('calendar')}
              className={`px-4 py-2 rounded-r-lg flex items-center gap-2 ${
                viewMode === 'calendar' ? 'bg-primary text-white' : 'bg-white text-gray-700 hover:bg-gray-50'
              }`}
            >
              <FiCalendar size={16} /> Calendar
            </button>
          </div>
        </div>

        {/* Content */}
        {loading ? (
          <div className="text-center py-12 text-gray-500">Loading events...</div>
        ) : viewMode === 'calendar' ? (
          /* ========== CALENDAR VIEW ========== */
          <div className="bg-white rounded-lg shadow-md p-6">
            <Calendar
              localizer={localizer}
              events={calendarEvents}
              startAccessor="start"
              endAccessor="end"
              views={['month', 'week', 'agenda']}
              defaultView="month"
              style={{ height: 600 }}
              eventPropGetter={eventStyleGetter}
              onSelectEvent={(event) => navigate(`/events/${event.id}`)}
              popup
              messages={{
                today: 'Today',
                previous: '← Prev',
                next: 'Next →',
                month: 'Month',
                week: 'Week',
                agenda: 'Agenda',
                noEventsInRange: 'No events in this range.',
              }}
            />
            {events.length === 0 && (
              <p className="text-center text-gray-500 mt-4">No events to display on calendar</p>
            )}
          </div>
        ) : events.length > 0 ? (
          /* ========== GRID VIEW ========== */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((event) => (
              <Link key={event.id} to={`/events/${event.id}`}>
                <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition overflow-hidden">
                  <div
                    className="w-full h-40 bg-gradient-to-r from-primary to-orange-600 relative"
                    style={{ backgroundImage: `url(${event.image})`, backgroundSize: 'cover' }}
                  >
                    <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                      LIVE
                    </div>
                    <div className="absolute bottom-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-lg">
                      <p className="text-sm font-semibold text-secondary">{event.event_type}</p>
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-bold text-lg text-secondary line-clamp-2 mb-3">{event.title}</h3>
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <FiCalendar className="text-primary" /><span>{event.date}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <FiClock className="text-primary" /><span>{event.time}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <FiMapPin className="text-primary" /><span>{event.location || 'Online'}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <FiUsers className="text-primary" /><span>{event.instructor_name}</span>
                      </div>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                      <div
                        className="bg-primary h-2 rounded-full"
                        style={{ width: `${(event.registered / event.capacity) * 100}%` }}
                      />
                    </div>
                    <p className="text-xs text-gray-600 mb-4">{event.registered}/{event.capacity} registered</p>
                    <button className="w-full px-4 py-2 bg-primary text-white rounded-lg font-semibold hover:bg-orange-600 transition">
                      RSVP Now
                    </button>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-lg shadow-md">
            <p className="text-lg text-gray-500">No events found</p>
          </div>
        )}
      </div>
    </main>
  );
};

export default Events;