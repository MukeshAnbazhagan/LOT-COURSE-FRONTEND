import React, { useEffect, useState } from 'react';
import { FiSearch, FiStar, FiPlus, FiTrash2, FiBook } from 'react-icons/fi';
import { coursesAPI, faqAgendaAPI } from '../../services/api';
import { toast } from 'react-toastify';

const AdminCourses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [faqs, setFaqs] = useState([]);
  const [showFAQModal, setShowFAQModal] = useState(false);
  const [faqForm, setFaqForm] = useState({ question: '', answer: '' });

  useEffect(() => { fetchCourses(); }, [search]);

  const fetchCourses = async () => {
    setLoading(true);
    try {
      const res = await coursesAPI.getAll({ search, limit: 50 });
      setCourses(res.data.data || []);
    } catch (error) { toast.error('Failed to load courses'); }
    finally { setLoading(false); }
  };

  const loadFAQs = async (course) => {
    setSelectedCourse(course);
    try {
      const res = await coursesAPI.getFAQs(course.id);
      setFaqs(res.data.data || []);
    } catch (error) { toast.error('Failed to load FAQs'); }
  };

  const handleAddFAQ = async () => {
    if (!faqForm.question || !faqForm.answer) { toast.error('Question and answer are required'); return; }
    try {
      await faqAgendaAPI.createFAQ(selectedCourse.id, faqForm);
      toast.success('FAQ added');
      setFaqForm({ question: '', answer: '' });
      setShowFAQModal(false);
      loadFAQs(selectedCourse);
    } catch (error) { toast.error('Failed to add FAQ'); }
  };

  const handleDeleteFAQ = async (faqId) => {
    if (!window.confirm('Delete this FAQ?')) return;
    try {
      await faqAgendaAPI.deleteFAQ(faqId);
      toast.success('FAQ deleted');
      loadFAQs(selectedCourse);
    } catch (error) { toast.error('Failed to delete FAQ'); }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-secondary">Manage Courses</h1>
          <p className="text-gray-600">View and manage all courses</p>
        </div>
      </div>
      <div className="relative mb-6">
        <FiSearch className="absolute left-3 top-3 text-gray-400" />
        <input type="text" placeholder="Search courses..." value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary" />
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <h2 className="text-lg font-bold text-secondary mb-4">All Courses ({courses.length})</h2>
          {loading ? (<div className="text-center py-8 text-gray-500">Loading...</div>) : (
            <div className="space-y-3">
              {courses.map((course) => (
                <div key={course.id}
                  className={`bg-white rounded-lg shadow-md p-4 cursor-pointer transition hover:shadow-lg border-2 ${selectedCourse?.id === course.id ? 'border-primary' : 'border-transparent'}`}
                  onClick={() => loadFAQs(course)}>
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-lg bg-gradient-to-r from-primary to-orange-600 flex-shrink-0"
                      style={{ backgroundImage: `url(${course.image})`, backgroundSize: 'cover' }} />
                    <div className="flex-grow min-w-0">
                      <h3 className="font-bold text-secondary truncate">{course.title}</h3>
                      <p className="text-sm text-gray-600">{course.instructor_name}</p>
                      <div className="flex items-center gap-3 mt-1 text-sm">
                        <span className="flex items-center gap-1"><FiStar className="text-yellow-400" size={14} /> {course.rating}</span>
                        <span className="text-gray-500">{course.students_count} students</span>
                        <span className="text-primary font-semibold">₹{course.price}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              {courses.length === 0 && <p className="text-center text-gray-500 py-8">No courses found</p>}
            </div>
          )}
        </div>
        <div>
          {selectedCourse ? (
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-secondary">FAQs: {selectedCourse.title}</h2>
                <button onClick={() => setShowFAQModal(true)}
                  className="flex items-center gap-1 px-3 py-2 bg-primary text-white rounded-lg text-sm font-semibold hover:bg-orange-600 transition">
                  <FiPlus size={16} /> Add FAQ
                </button>
              </div>
              {faqs.length > 0 ? (
                <div className="space-y-3">
                  {faqs.map((faq) => (
                    <div key={faq.id} className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex-grow">
                          <p className="font-semibold text-secondary mb-1">{faq.question}</p>
                          <p className="text-sm text-gray-600">{faq.answer}</p>
                        </div>
                        <button onClick={() => handleDeleteFAQ(faq.id)}
                          className="ml-2 p-1 text-red-500 hover:bg-red-50 rounded transition flex-shrink-0">
                          <FiTrash2 size={16} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (<p className="text-center text-gray-500 py-6">No FAQs for this course</p>)}
              {showFAQModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                  <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
                    <h3 className="text-lg font-bold text-secondary mb-4">Add FAQ</h3>
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-semibold text-secondary mb-1">Question</label>
                        <input type="text" value={faqForm.question}
                          onChange={(e) => setFaqForm({ ...faqForm, question: e.target.value })}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary" placeholder="Enter question..." />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-secondary mb-1">Answer</label>
                        <textarea value={faqForm.answer}
                          onChange={(e) => setFaqForm({ ...faqForm, answer: e.target.value })}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary" rows={4} placeholder="Enter answer..." />
                      </div>
                      <div className="flex gap-2 justify-end">
                        <button onClick={() => { setShowFAQModal(false); setFaqForm({ question: '', answer: '' }); }}
                          className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition">Cancel</button>
                        <button onClick={handleAddFAQ}
                          className="px-4 py-2 bg-primary text-white rounded-lg font-semibold hover:bg-orange-600 transition">Add FAQ</button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow-md p-6 text-center">
              <FiBook className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">Select a course to manage its FAQs</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminCourses;