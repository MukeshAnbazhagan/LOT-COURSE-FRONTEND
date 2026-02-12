import React, { useEffect, useState } from 'react';
import { FiSearch, FiPlus, FiCalendar, FiUsers, FiClock } from 'react-icons/fi';
import { eventsAPI, faqAgendaAPI } from '../../services/api';
import { toast } from 'react-toastify';

const AdminEvents = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [agenda, setAgenda] = useState([]);
  const [registrants, setRegistrants] = useState([]);
  const [activePanel, setActivePanel] = useState('agenda');
  const [showAgendaModal, setShowAgendaModal] = useState(false);
  const [agendaForm, setAgendaForm] = useState({
    title: '', description: '', start_time: '', end_time: '', speaker: '',
  });

  useEffect(() => { fetchEvents(); }, [search]);

  const fetchEvents = async () => {
    setLoading(true);
    try {
      const res = await eventsAPI.getAll({ search, limit: 50 });
      setEvents(res.data.data || []);
    } catch (error) { toast.error('Failed to load events'); }
    finally { setLoading(false); }
  };

  const selectEvent = async (event) => {
    setSelectedEvent(event);
    try {
      const [agendaRes, regRes] = await Promise.all([
        faqAgendaAPI.getEventAgenda(event.id),
        eventsAPI.getRegistrants(event.id),
      ]);
      setAgenda(agendaRes.data.data || []);
      setRegistrants(regRes.data.data || []);
    } catch (error) { console.error('Failed to load event details'); }
  };

  const handleAddAgenda = async () => {
    if (!agendaForm.title || !agendaForm.start_time || !agendaForm.end_time) {
      toast.error('Title, start time and end time are required'); return;
    }
    try {
      await faqAgendaAPI.createAgenda(selectedEvent.id, agendaForm);
      toast.success('Agenda item added');
      setAgendaForm({ title: '', description: '', start_time: '', end_time: '', speaker: '' });
      setShowAgendaModal(false);
      selectEvent(selectedEvent);
    } catch (error) { toast.error('Failed to add agenda item'); }
  };

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-secondary">Manage Events</h1>
        <p className="text-gray-600">View events, manage agenda and registrants</p>
      </div>
      <div className="relative mb-6">
        <FiSearch className="absolute left-3 top-3 text-gray-400" />
        <input type="text" placeholder="Search events..." value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <h2 className="text-lg font-bold text-secondary mb-4">All Events ({events.length})</h2>
          {loading ? (<div className="text-center py-8 text-gray-500">Loading...</div>) : (
            <div className="space-y-3">
              {events.map((event) => (
                <div key={event.id}
                  className={`bg-white rounded-lg shadow-md p-4 cursor-pointer transition hover:shadow-lg border-2 ${selectedEvent?.id === event.id ? 'border-primary' : 'border-transparent'}`}
                  onClick={() => selectEvent(event)}>
                  <h3 className="font-bold text-secondary mb-1">{event.title}</h3>
                  <div className="flex flex-wrap gap-3 text-sm text-gray-600">
                    <span className="flex items-center gap-1"><FiCalendar size={14} /> {event.date}</span>
                    <span className="flex items-center gap-1"><FiClock size={14} /> {event.time}</span>
                    <span className="flex items-center gap-1"><FiUsers size={14} /> {event.registered}/{event.capacity}</span>
                  </div>
                  <span className="inline-block mt-2 text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full font-semibold">{event.event_type}</span>
                </div>
              ))}
              {events.length === 0 && <p className="text-center text-gray-500 py-8">No events found</p>}
            </div>
          )}
        </div>
        <div>
          {selectedEvent ? (
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
              <h2 className="text-lg font-bold text-secondary mb-4">{selectedEvent.title}</h2>
              <div className="flex gap-2 mb-4">
                <button onClick={() => setActivePanel('agenda')}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${activePanel === 'agenda' ? 'bg-primary text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
                  Agenda ({agenda.length})
                </button>
                <button onClick={() => setActivePanel('registrants')}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${activePanel === 'registrants' ? 'bg-primary text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
                  Registrants ({registrants.length})
                </button>
              </div>
              {activePanel === 'agenda' && (
                <div>
                  <div className="flex justify-end mb-3">
                    <button onClick={() => setShowAgendaModal(true)}
                      className="flex items-center gap-1 px-3 py-2 bg-primary text-white rounded-lg text-sm font-semibold hover:bg-orange-600 transition">
                      <FiPlus size={16} /> Add Item
                    </button>
                  </div>
                  {agenda.length > 0 ? (
                    <div className="space-y-3">
                      {agenda.map((item) => (
                        <div key={item.id} className="border border-gray-200 rounded-lg p-3">
                          <span className="text-xs font-semibold text-primary">{item.start_time} – {item.end_time}</span>
                          <p className="font-semibold text-secondary">{item.title}</p>
                          {item.description && <p className="text-sm text-gray-600 mt-1">{item.description}</p>}
                          {item.speaker && <p className="text-xs text-gray-500 mt-1">Speaker: {item.speaker}</p>}
                        </div>
                      ))}
                    </div>
                  ) : (<p className="text-center text-gray-500 py-6">No agenda items</p>)}
                </div>
              )}
              {activePanel === 'registrants' && (
                <div>
                  {registrants.length > 0 ? (
                    <div className="space-y-2">
                      {registrants.map((reg) => (
                        <div key={reg.id} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg">
                          <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-semibold text-sm">
                            {reg.name.charAt(0).toUpperCase()}
                          </div>
                          <div className="flex-grow">
                            <p className="font-semibold text-secondary text-sm">{reg.name}</p>
                            <p className="text-xs text-gray-500">{reg.email}</p>
                          </div>
                          <span className={`text-xs px-2 py-1 rounded-full font-semibold ${reg.status === 'confirmed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
                            {reg.status}
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (<p className="text-center text-gray-500 py-6">No registrants yet</p>)}
                </div>
              )}
              {showAgendaModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                  <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
                    <h3 className="text-lg font-bold text-secondary mb-4">Add Agenda Item</h3>
                    <div className="space-y-3">
                      <input type="text" placeholder="Title *" value={agendaForm.title}
                        onChange={(e) => setAgendaForm({ ...agendaForm, title: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary" />
                      <textarea placeholder="Description" value={agendaForm.description}
                        onChange={(e) => setAgendaForm({ ...agendaForm, description: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary" rows={3} />
                      <div className="grid grid-cols-2 gap-3">
                        <input type="text" placeholder="Start time *" value={agendaForm.start_time}
                          onChange={(e) => setAgendaForm({ ...agendaForm, start_time: e.target.value })}
                          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary" />
                        <input type="text" placeholder="End time *" value={agendaForm.end_time}
                          onChange={(e) => setAgendaForm({ ...agendaForm, end_time: e.target.value })}
                          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary" />
                      </div>
                      <input type="text" placeholder="Speaker" value={agendaForm.speaker}
                        onChange={(e) => setAgendaForm({ ...agendaForm, speaker: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary" />
                      <div className="flex gap-2 justify-end">
                        <button onClick={() => setShowAgendaModal(false)}
                          className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition">Cancel</button>
                        <button onClick={handleAddAgenda}
                          className="px-4 py-2 bg-primary text-white rounded-lg font-semibold hover:bg-orange-600 transition">Add</button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow-md p-6 text-center">
              <FiCalendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">Select an event to manage</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminEvents;