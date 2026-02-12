import React, { useEffect, useState } from 'react';
import Slider from 'react-slick';
import { Link } from 'react-router-dom';
import { FiStar, FiUsers, FiBook, FiTrendingUp } from 'react-icons/fi';
import { homeAPI } from '../services/api';
import { formatPrice } from '../utils/helpers';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const iconMap = {
  book: FiBook,
  users: FiUsers,
  trending: FiTrendingUp,
  star: FiStar,
};

const Home = () => {
  const [heroSlides, setHeroSlides] = useState([]);
  const [stats, setStats] = useState([]);
  const [courses, setCourses] = useState([]);
  const [events, setEvents] = useState([]);
  const [testimonials, setTestimonials] = useState([]);

  // Fallback data
  const fallbackSlides = [
    { title: 'Learn New Skills', subtitle: 'Join 10K+ learners on LOT Platform', cta_text: 'Start Learning', cta_link: '/courses', description: '50% OFF - Limited Time' },
    { title: 'Expert Instructors', subtitle: 'Learn from industry professionals', cta_text: 'Explore Courses', cta_link: '/courses', description: 'Lifetime Access' },
    { title: 'Interactive Events', subtitle: 'Live workshops and networking sessions', cta_text: 'View Events', cta_link: '/events', description: 'Free Registration' },
  ];

  const fallbackStats = [
    { icon: 'book', value: '50+', label: 'Courses' },
    { icon: 'users', value: '10K', label: 'Learners' },
    { icon: 'trending', value: '95%', label: 'Completion Rate' },
    { icon: 'star', value: '4.8', label: 'Average Rating' },
  ];

  const fallbackTestimonials = [
    { id: 1, name: 'Priya Sharma', avatar: 'https://via.placeholder.com/80', comment: 'LOT Platform transformed my career. The courses are well-structured and instructors are highly knowledgeable.', rating: 5 },
    { id: 2, name: 'Rajesh Kumar', avatar: 'https://via.placeholder.com/80', comment: 'Amazing learning experience. The interactive sessions and community support made all the difference.', rating: 5 },
    { id: 3, name: 'Anjali Patel', avatar: 'https://via.placeholder.com/80', comment: 'Best platform for online education. Flexible scheduling and quality content at affordable prices.', rating: 5 },
  ];

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [slidesRes, statsRes, coursesRes, eventsRes, testimonialsRes] = await Promise.allSettled([
        homeAPI.getHeroSlides(),
        homeAPI.getStats(),
        homeAPI.getFeaturedCourses(),
        homeAPI.getUpcomingEvents(),
        homeAPI.getTestimonials(),
      ]);

      if (slidesRes.status === 'fulfilled') setHeroSlides(slidesRes.value.data.data || []);
      if (statsRes.status === 'fulfilled') setStats(statsRes.value.data.data || []);
      if (coursesRes.status === 'fulfilled') setCourses(coursesRes.value.data.data || []);
      if (eventsRes.status === 'fulfilled') setEvents(eventsRes.value.data.data || []);
      if (testimonialsRes.status === 'fulfilled') setTestimonials(testimonialsRes.value.data.data || []);
    } catch (error) {
      console.error('Error fetching home data:', error);
    }
  };

  const slidesData = heroSlides.length > 0 ? heroSlides : fallbackSlides;
  const statsData = stats.length > 0 ? stats : fallbackStats;
  const testimonialsData = testimonials.length > 0 ? testimonials : fallbackTestimonials;

  const heroSliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 5000,
    arrows: true,
  };

  const sliderSettings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    slidesToScroll: 1,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 3 } },
      { breakpoint: 640, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <main className="pt-20">
      {/* Hero Slider */}
      <section className="bg-gradient-to-r from-primary to-orange-600 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <Slider {...heroSliderSettings}>
            {slidesData.map((slide, idx) => (
              <div key={slide.id || idx} className="px-4 py-12 text-center">
                <h1 className="text-4xl font-bold mb-4">{slide.title}</h1>
                <p className="text-xl mb-4 opacity-90">{slide.subtitle}</p>
                {(slide.description || slide.countdown_date) && (
                  <div className="bg-yellow-300 text-secondary px-4 py-2 rounded-full inline-block font-semibold mb-6">
                    {slide.description || `Offer ends: ${new Date(slide.countdown_date).toLocaleDateString()}`}
                  </div>
                )}
                <br />
                <Link
                  to={slide.cta_link || '/courses'}
                  className="inline-block px-8 py-3 bg-secondary text-white rounded-lg font-semibold hover:bg-gray-700 transition"
                >
                  {slide.cta_text || 'Explore'}
                </Link>
              </div>
            ))}
          </Slider>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {statsData.map((stat, idx) => {
              const IconComp = iconMap[stat.icon] || FiBook;
              return (
                <div key={stat.id || idx} className="text-center">
                  <div className="flex justify-center mb-4">
                    <IconComp className="w-12 h-12 text-primary" />
                  </div>
                  <p className="text-4xl font-bold text-secondary">{stat.value || stat.stat_value}</p>
                  <p className="text-gray-600">{stat.label || stat.stat_label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-4xl font-bold text-secondary mb-2">Featured Courses</h2>
              <p className="text-gray-600">Popular courses among our learners</p>
            </div>
            <Link to="/courses" className="text-primary font-semibold hover:underline">View All →</Link>
          </div>

          {courses.length > 0 ? (
            <Slider {...sliderSettings}>
              {courses.map((course) => (
                <Link key={course.id} to={`/courses/${course.id}`} className="px-4">
                  <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition overflow-hidden">
                    <div
                      className="w-full h-40 bg-gradient-to-r from-primary to-orange-600"
                      style={{ backgroundImage: `url(${course.image})`, backgroundSize: 'cover' }}
                    />
                    <div className="p-4">
                      <h3 className="font-bold text-lg text-secondary line-clamp-2 mb-2">{course.title}</h3>
                      <p className="text-sm text-gray-600 mb-3">{course.instructor_name}</p>
                      <div className="flex items-center gap-2 mb-4">
                        <FiStar className="w-4 h-4 text-yellow-400 fill-current" />
                        <span className="text-sm font-semibold">{course.rating}</span>
                        <span className="text-xs text-gray-500">({course.reviews_count})</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-gray-600">{course.duration} weeks</span>
                        <span className="font-bold text-primary text-lg">{formatPrice(course.price)}</span>
                      </div>
                      <button className="w-full mt-4 px-4 py-2 bg-primary text-white rounded-lg font-semibold hover:bg-orange-600 transition">
                        Enroll
                      </button>
                    </div>
                  </div>
                </Link>
              ))}
            </Slider>
          ) : (
            <div className="text-center py-12 text-gray-500">Loading courses...</div>
          )}
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h2 className="text-4xl font-bold text-secondary mb-2">Upcoming Events</h2>
              <p className="text-gray-600">Join live workshops and interactive sessions</p>
            </div>
            <Link to="/events" className="text-primary font-semibold hover:underline">View All →</Link>
          </div>

          {events.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {events.map((event) => (
                <Link key={event.id} to={`/events/${event.id}`}>
                  <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition overflow-hidden">
                    <div
                      className="w-full h-40 bg-gradient-to-r from-primary to-orange-600 relative"
                      style={{ backgroundImage: `url(${event.image})`, backgroundSize: 'cover' }}
                    >
                      <div className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">LIVE</div>
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold text-lg text-secondary line-clamp-2 mb-2">{event.title}</h3>
                      <p className="text-sm text-gray-600 mb-3">📅 {event.date} ⏰ {event.time}</p>
                      <p className="text-sm text-gray-600 mb-4">{event.instructor_name}</p>
                      <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                        <div className="bg-primary h-2 rounded-full" style={{ width: `${(event.registered / event.capacity) * 100}%` }} />
                      </div>
                      <p className="text-xs text-gray-600 mb-4">{event.registered}/{event.capacity} registered</p>
                      <button className="w-full px-4 py-2 bg-primary text-white rounded-lg font-semibold hover:bg-orange-600 transition">RSVP</button>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-gray-500">No events available</div>
          )}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-4xl font-bold text-secondary text-center mb-12">What Our Learners Say</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonialsData.map((t) => (
              <div key={t.id} className="bg-white rounded-lg shadow-md p-8">
                <div className="flex items-center gap-4 mb-4">
                  <img src={t.avatar || t.image || 'https://via.placeholder.com/80'} alt={t.name} className="w-12 h-12 rounded-full" />
                  <div>
                    <p className="font-semibold text-secondary">{t.name}</p>
                    {t.role && <p className="text-xs text-gray-500">{t.role}</p>}
                    <div className="flex gap-1">
                      {[...Array(t.rating)].map((_, i) => (
                        <FiStar key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 italic">"{t.comment || t.text}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Start Learning?</h2>
          <p className="text-xl mb-8 opacity-90">Join thousands of learners and transform your career today</p>
          <Link to="/signup" className="inline-block px-8 py-3 bg-white text-primary rounded-lg font-semibold hover:bg-gray-100 transition">
            Sign Up Now
          </Link>
        </div>
      </section>
    </main>
  );
};

export default Home;