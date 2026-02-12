import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FiStar, FiClock, FiBook, FiHeart, FiUser, FiChevronDown } from 'react-icons/fi';
import { coursesAPI, wishlistAPI, paymentsAPI } from '../services/api';
import { useAuthStore } from '../store/index';
import { formatPrice } from '../utils/helpers';
import { toast } from 'react-toastify';

const CourseDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const [course, setCourse] = useState(null);
  const [activeTab, setActiveTab] = useState('curriculum');
  const [inWishlist, setInWishlist] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCourse();
  }, [id]);

  const fetchCourse = async () => {
    try {
      const res = await coursesAPI.getById(id);
      setCourse(res.data);
    } catch (error) {
      toast.error('Failed to load course');
    } finally {
      setLoading(false);
    }
  };

  const handleEnroll = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    try {
      const res = await paymentsAPI.createPayment({
        course_id: id,
        amount: course.price,
        payment_method: 'razorpay',
      });

      // Initialize Razorpay payment
      const options = {
        key: res.data.razorpay_key,
        amount: res.data.amount * 100,
        currency: res.data.currency,
        name: 'LOT Platform',
        description: course.title,
        order_id: res.data.order_id,
        handler: async function (response) {
          try {
            await paymentsAPI.verifyPayment({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
            });
            toast.success('Enrollment successful! Check WhatsApp for confirmation.');
            navigate('/dashboard');
          } catch (error) {
            toast.error('Payment verification failed');
          }
        },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (error) {
      toast.error('Failed to initiate payment');
    }
  };

  const toggleWishlist = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    try {
      if (inWishlist) {
        await wishlistAPI.remove(id);
        setInWishlist(false);
        toast.success('Removed from wishlist');
      } else {
        await wishlistAPI.add(id);
        setInWishlist(true);
        toast.success('Added to wishlist');
      }
    } catch (error) {
      toast.error('Failed to update wishlist');
    }
  };

  if (loading) {
    return (
      <main className="pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 text-center py-12">
          <p className="text-gray-500">Loading course...</p>
        </div>
      </main>
    );
  }

  if (!course) {
    return (
      <main className="pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 text-center py-12">
          <p className="text-gray-500">Course not found</p>
        </div>
      </main>
    );
  }

  const tabs = ['curriculum', 'instructor', 'reviews', 'faq'];

  return (
    <main className="pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header Section */}
        <div className="bg-white rounded-lg shadow-md p-8 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2">
              <h1 className="text-4xl font-bold text-secondary mb-4">{course.title}</h1>
              <p className="text-gray-600 mb-6">{course.description}</p>

              <div className="flex flex-wrap gap-4 mb-6">
                <div className="flex items-center gap-2">
                  <FiStar className="text-yellow-400 fill-current" />
                  <span className="font-semibold">{course.rating}</span>
                  <span className="text-gray-600">({course.reviews_count} reviews)</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <FiUser />
                  <span>{course.students_count} students</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <FiClock />
                  <span>{course.duration} weeks</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600">
                  <FiBook />
                  <span>{course.level}</span>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <img
                  src={course.instructor.image || 'https://via.placeholder.com/50'}
                  alt={course.instructor.name}
                  className="w-12 h-12 rounded-full"
                />
                <div>
                  <p className="text-sm text-gray-600">Instructor</p>
                  <p className="font-semibold text-secondary">{course.instructor.name}</p>
                </div>
              </div>
            </div>

            {/* Enrollment Card */}
            <div className="bg-gray-50 rounded-lg p-6">
              <div
                className="w-full h-40 rounded-lg mb-4 bg-gradient-to-r from-primary to-orange-600"
                style={{
                  backgroundImage: `url(${course.image})`,
                  backgroundSize: 'cover',
                }}
              />
              <p className="text-3xl font-bold text-primary mb-4">
                {formatPrice(course.price)}
              </p>
              <button
                onClick={handleEnroll}
                className="w-full px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-orange-600 transition mb-3"
              >
                Enroll Now
              </button>
              <button
                onClick={toggleWishlist}
                className={`w-full px-6 py-3 border-2 rounded-lg font-semibold transition flex items-center justify-center gap-2 ${
                  inWishlist
                    ? 'border-red-500 text-red-500 bg-red-50'
                    : 'border-gray-300 text-gray-700 hover:border-primary hover:text-primary'
                }`}
              >
                <FiHeart className={inWishlist ? 'fill-current' : ''} />
                {inWishlist ? 'Remove from Wishlist' : 'Add to Wishlist'}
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
            {/* Curriculum Tab */}
            {activeTab === 'curriculum' && (
              <div className="space-y-4">
                <h3 className="text-xl font-bold text-secondary mb-4">Course Curriculum</h3>
                {course.curriculum.map((lecture, index) => (
                  <div key={lecture.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-8 h-8 bg-primary text-white rounded-full flex items-center justify-center font-semibold">
                          {index + 1}
                        </div>
                        <div>
                          <h4 className="font-semibold text-secondary">{lecture.title}</h4>
                          {lecture.description && (
                            <p className="text-sm text-gray-600">{lecture.description}</p>
                          )}
                        </div>
                      </div>
                      <div className="text-sm text-gray-600">
                        <FiClock className="inline mr-1" />
                        {lecture.duration} min
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Instructor Tab */}
            {activeTab === 'instructor' && (
              <div>
                <div className="flex items-start gap-6 mb-6">
                  <img
                    src={course.instructor.image || 'https://via.placeholder.com/100'}
                    alt={course.instructor.name}
                    className="w-24 h-24 rounded-full"
                  />
                  <div>
                    <h3 className="text-2xl font-bold text-secondary mb-2">
                      {course.instructor.name}
                    </h3>
                    <p className="text-gray-600">{course.instructor.bio}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Reviews Tab */}
            {activeTab === 'reviews' && (
              <div>
                <h3 className="text-xl font-bold text-secondary mb-6">Student Reviews</h3>
                <div className="space-y-4">
                  {course.reviews && course.reviews.length > 0 ? (
                    course.reviews.map((review) => (
                      <div key={review.id} className="border border-gray-200 rounded-lg p-4">
                        <div className="flex items-start gap-4">
                          <img
                            src={review.user_image || 'https://via.placeholder.com/50'}
                            alt={review.user_name}
                            className="w-12 h-12 rounded-full"
                          />
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-2">
                              <h4 className="font-semibold text-secondary">
                                {review.user_name}
                              </h4>
                              <div className="flex gap-1">
                                {[...Array(review.rating)].map((_, i) => (
                                  <FiStar
                                    key={i}
                                    className="w-4 h-4 text-yellow-400 fill-current"
                                  />
                                ))}
                              </div>
                            </div>
                            <p className="text-gray-600">{review.comment}</p>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <p className="text-gray-500 text-center py-8">No reviews yet</p>
                  )}
                </div>
              </div>
            )}

            {/* FAQ Tab */}
            {activeTab === 'faq' && (
              <div>
                <h3 className="text-xl font-bold text-secondary mb-6">
                  Frequently Asked Questions
                </h3>
                <div className="space-y-4">
                  {course.faqs && course.faqs.length > 0 ? (
                    course.faqs.map((faq) => (
                      <details
                        key={faq.id}
                        className="border border-gray-200 rounded-lg p-4"
                      >
                        <summary className="font-semibold text-secondary cursor-pointer flex items-center justify-between">
                          {faq.question}
                          <FiChevronDown className="text-gray-400" />
                        </summary>
                        <p className="mt-3 text-gray-600">{faq.answer}</p>
                      </details>
                    ))
                  ) : (
                    <p className="text-gray-500 text-center py-8">No FAQs available</p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};

export default CourseDetail;