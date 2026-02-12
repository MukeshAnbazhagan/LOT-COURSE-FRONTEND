import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiTrash2, FiStar } from 'react-icons/fi';
import { wishlistAPI } from '../services/api';
import { formatPrice } from '../utils/helpers';
import { toast } from 'react-toastify';

const Wishlist = () => {
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchWishlist();
  }, []);

  const fetchWishlist = async () => {
    try {
      const res = await wishlistAPI.getAll();
      setWishlist(res.data.data);
    } catch (error) {
      toast.error('Failed to load wishlist');
    } finally {
      setLoading(false);
    }
  };

  const removeFromWishlist = async (courseId) => {
    try {
      await wishlistAPI.remove(courseId);
      setWishlist(wishlist.filter((item) => item.course_id !== courseId));
      toast.success('Removed from wishlist');
    } catch (error) {
      toast.error('Failed to remove from wishlist');
    }
  };

  return (
    <main className="pt-24 pb-12 min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-secondary mb-2">My Wishlist</h1>
          <p className="text-gray-600">Courses you've saved for later</p>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <p className="text-gray-500">Loading wishlist...</p>
          </div>
        ) : wishlist.length > 0 ? (
          <>
            <p className="text-gray-600 mb-6">{wishlist.length} course(s) in your wishlist</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {wishlist.map((item) => (
                <div key={item.id} className="bg-white rounded-lg shadow-md overflow-hidden">
                  <Link to={`/courses/${item.course_id}`}>
                    <div
                      className="w-full h-40 bg-gradient-to-r from-primary to-orange-600"
                      style={{
                        backgroundImage: `url(${item.image})`,
                        backgroundSize: 'cover',
                      }}
                    />
                    <div className="p-4">
                      <h3 className="font-bold text-lg text-secondary line-clamp-2 mb-2">
                        {item.title}
                      </h3>
                      <p className="text-sm text-gray-600 mb-3">{item.instructor_name}</p>
                      <div className="flex items-center gap-2 mb-3">
                        <FiStar className="w-4 h-4 text-yellow-400 fill-current" />
                        <span className="text-sm font-semibold">{item.rating}</span>
                      </div>
                      <div className="flex gap-2 mb-4">
                        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                          {item.level}
                        </span>
                      </div>
                      <p className="font-bold text-primary text-lg mb-4">
                        {formatPrice(item.price)}
                      </p>
                    </div>
                  </Link>
                  <div className="px-4 pb-4">
                    <button
                      onClick={() => removeFromWishlist(item.course_id)}
                      className="w-full px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition flex items-center justify-center gap-2"
                    >
                      <FiTrash2 /> Remove from Wishlist
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-16 bg-white rounded-lg shadow-md">
            <div className="max-w-md mx-auto">
              <svg
                className="w-24 h-24 text-gray-300 mx-auto mb-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
              <h2 className="text-2xl font-bold text-secondary mb-3">
                Your wishlist is empty
              </h2>
              <p className="text-gray-600 mb-6">
                Explore our courses and save your favorites for later
              </p>
              <Link
                to="/courses"
                className="inline-block px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-orange-600 transition"
              >
                Browse Courses
              </Link>
            </div>
          </div>
        )}
      </div>
    </main>
  );
};

export default Wishlist;