import React, { useEffect, useState } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { FiStar, FiFilter, FiHeart } from 'react-icons/fi';
import { coursesAPI, wishlistAPI } from '../services/api';
import { useAuthStore } from '../store/index';
import { formatPrice } from '../utils/helpers';
import { toast } from 'react-toastify';

const Courses = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const user = useAuthStore((state) => state.user);
  const [courses, setCourses] = useState([]);
  const [instructors, setInstructors] = useState([]);
  const [wishlist, setWishlist] = useState(new Set());
  const [filters, setFilters] = useState({
    search: searchParams.get('search') || '',
    category: '',
    level: '',
    instructor: '', // NEW
    priceMin: 0,
    priceMax: 10000,
    duration: '',
  });
  const [showFilters, setShowFilters] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchInstructors();
    if (user) {
      fetchWishlist();
    }
  }, [user]);

  useEffect(() => {
    fetchCourses();
  }, [filters]);

  const fetchCourses = async () => {
    setLoading(true);
    try {
      const res = await coursesAPI.getAll(filters);
      setCourses(res.data.data || []);
    } catch (error) {
      console.error('Error fetching courses:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchInstructors = async () => {
    try {
      const res = await coursesAPI.getInstructors();
      setInstructors(res.data.data || []);
    } catch (error) {
      console.error('Error fetching instructors:', error);
    }
  };

  const fetchWishlist = async () => {
    try {
      const res = await wishlistAPI.getAll();
      const courseIds = new Set(res.data.data.map(item => item.course_id));
      setWishlist(courseIds);
    } catch (error) {
      console.error('Error fetching wishlist:', error);
    }
  };

  const toggleWishlist = async (courseId, e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!user) {
      navigate('/login');
      return;
    }

    try {
      const isInWishlist = wishlist.has(courseId);
      
      if (isInWishlist) {
        await wishlistAPI.remove(courseId);
        setWishlist(prev => {
          const newSet = new Set(prev);
          newSet.delete(courseId);
          return newSet;
        });
        toast.success('Removed from wishlist');
      } else {
        await wishlistAPI.add(courseId);
        setWishlist(prev => new Set(prev).add(courseId));
        toast.success('Added to wishlist');
      }
    } catch (error) {
      toast.error('Failed to update wishlist');
    }
  };

  const handleFilterChange = (key, value) => {
    setFilters({ ...filters, [key]: value });
  };

  const resetFilters = () => {
    setFilters({
      search: '',
      category: '',
      level: '',
      instructor: '',
      priceMin: 0,
      priceMax: 10000,
      duration: '',
    });
  };

  const categories = [
    'Web Development',
    'Data Science',
    'Mobile Development',
    'UI/UX Design',
    'Cloud Computing',
    'DevOps',
  ];

  const levels = ['Beginner', 'Intermediate', 'Advanced'];
  const durations = ['1-4 weeks', '5-8 weeks', '9-12 weeks', '12+ weeks'];

  return (
    <main className="pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-secondary mb-2">Explore Courses</h1>
          <p className="text-gray-600">Discover thousands of courses to advance your skills</p>
        </div>

        <div className="flex gap-8">
          {/* Sidebar Filters */}
          <aside
            className={`${
              showFilters ? 'block' : 'hidden'
            } md:block w-full md:w-64 flex-shrink-0`}
          >
            <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-secondary flex items-center gap-2">
                  <FiFilter /> Filters
                </h3>
                <button
                  onClick={resetFilters}
                  className="text-sm text-primary hover:underline"
                >
                  Reset
                </button>
              </div>

              {/* Search */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-secondary mb-2">
                  Search
                </label>
                <input
                  type="text"
                  value={filters.search}
                  onChange={(e) => handleFilterChange('search', e.target.value)}
                  placeholder="Course name..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
                />
              </div>

              {/* Category */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-secondary mb-2">
                  Category
                </label>
                <select
                  value={filters.category}
                  onChange={(e) => handleFilterChange('category', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
                >
                  <option value="">All Categories</option>
                  {categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              {/* Level */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-secondary mb-2">
                  Level
                </label>
                <select
                  value={filters.level}
                  onChange={(e) => handleFilterChange('level', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
                >
                  <option value="">All Levels</option>
                  {levels.map((level) => (
                    <option key={level} value={level}>
                      {level}
                    </option>
                  ))}
                </select>
              </div>

              {/* NEW: Instructor Filter */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-secondary mb-2">
                  Instructor
                </label>
                <select
                  value={filters.instructor}
                  onChange={(e) => handleFilterChange('instructor', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
                >
                  <option value="">All Instructors</option>
                  {instructors.map((instructor) => (
                    <option key={instructor.id} value={instructor.name}>
                      {instructor.name} ({instructor.course_count})
                    </option>
                  ))}
                </select>
              </div>

              {/* Price */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-secondary mb-2">
                  Price Range
                </label>
                <div className="space-y-2">
                  <input
                    type="number"
                    min="0"
                    value={filters.priceMin}
                    onChange={(e) =>
                      handleFilterChange('priceMin', parseInt(e.target.value) || 0)
                    }
                    placeholder="Min"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
                  />
                  <input
                    type="number"
                    max="10000"
                    value={filters.priceMax}
                    onChange={(e) =>
                      handleFilterChange('priceMax', parseInt(e.target.value) || 10000)
                    }
                    placeholder="Max"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
                  />
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  {formatPrice(filters.priceMin)} - {formatPrice(filters.priceMax)}
                </p>
              </div>

              {/* Duration */}
              <div className="mb-6">
                <label className="block text-sm font-semibold text-secondary mb-2">
                  Duration
                </label>
                <select
                  value={filters.duration}
                  onChange={(e) => handleFilterChange('duration', e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
                >
                  <option value="">All Durations</option>
                  {durations.map((dur) => (
                    <option key={dur} value={dur}>
                      {dur}
                    </option>
                  ))}
                </select>
              </div>

              {/* Mobile Close Button */}
              <button
                onClick={() => setShowFilters(false)}
                className="md:hidden w-full px-4 py-2 bg-gray-200 text-secondary rounded-lg font-semibold hover:bg-gray-300 transition"
              >
                Close Filters
              </button>
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            {/* Mobile Filter Toggle */}
            <div className="md:hidden mb-6 flex gap-2">
              <button
                onClick={() => setShowFilters(true)}
                className="flex items-center gap-2 px-4 py-2 border border-primary text-primary rounded-lg font-semibold hover:bg-orange-50 transition"
              >
                <FiFilter /> Show Filters
              </button>
            </div>

            {/* Courses Grid */}
            {loading ? (
              <div className="text-center py-12 text-gray-500">Loading courses...</div>
            ) : courses.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {courses.map((course) => (
                  <Link
                    key={course.id}
                    to={`/courses/${course.id}`}
                    className="bg-white rounded-lg shadow-md hover:shadow-xl transition overflow-hidden relative"
                  >
                    {/* NEW: Wishlist Button */}
                    <button
                      onClick={(e) => toggleWishlist(course.id, e)}
                      className="absolute top-3 right-3 z-10 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md hover:scale-110 transition"
                    >
                      <FiHeart
                        className={`w-5 h-5 ${
                          wishlist.has(course.id)
                            ? 'fill-red-500 text-red-500'
                            : 'text-gray-400'
                        }`}
                      />
                    </button>

                    <div
                      className="w-full h-40 bg-gradient-to-r from-primary to-orange-600"
                      style={{
                        backgroundImage: `url(${course.image})`,
                        backgroundSize: 'cover',
                      }}
                    />
                    <div className="p-4">
                      <h3 className="font-bold text-lg text-secondary line-clamp-2 mb-2">
                        {course.title}
                      </h3>
                      <p className="text-sm text-gray-600 mb-3">{course.instructor_name}</p>
                      <div className="flex items-center gap-2 mb-4">
                        <FiStar className="w-4 h-4 text-yellow-400 fill-current" />
                        <span className="text-sm font-semibold">{course.rating}</span>
                        <span className="text-xs text-gray-500">({course.reviews_count})</span>
                      </div>
                      <div className="flex gap-2 mb-4">
                        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                          {course.level}
                        </span>
                        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                          {course.duration} weeks
                        </span>
                      </div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="font-bold text-primary text-lg">
                          {formatPrice(course.price)}
                        </span>
                      </div>
                      <button className="w-full px-4 py-2 bg-primary text-white rounded-lg font-semibold hover:bg-orange-600 transition">
                        Enroll Now
                      </button>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-gray-500">
                <p className="text-lg">No courses found matching your filters</p>
                <button
                  onClick={resetFilters}
                  className="mt-4 text-primary font-semibold hover:underline"
                >
                  Reset filters →
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};

export default Courses;