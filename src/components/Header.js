import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiSearch, FiMenu, FiX, FiUser, FiLogOut } from 'react-icons/fi';
import { useAuthStore } from '../store/index';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/courses?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="fixed top-0 w-full bg-white shadow-md z-50">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">L</span>
            </div>
            <span className="hidden sm:block font-bold text-lg text-secondary">LOT</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link to="/" className="text-secondary hover:text-primary transition">
              Home
            </Link>
            <Link to="/courses" className="text-secondary hover:text-primary transition">
              Courses
            </Link>
            <Link to="/events" className="text-secondary hover:text-primary transition">
              Schedule
            </Link>
            <Link to="/#about" className="text-secondary hover:text-primary transition">
              About
            </Link>
            <a href="#contact" className="text-secondary hover:text-primary transition">
              Contact
            </a>
          </nav>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="hidden sm:flex items-center gap-2 flex-1 mx-8">
            <input
              type="text"
              placeholder="Search courses..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
            />
            <button
              type="submit"
              className="text-primary hover:text-orange-600 transition"
            >
              <FiSearch size={20} />
            </button>
          </form>

          {/* Auth Section */}
          <div className="hidden md:flex items-center gap-4">
            {user ? (
              <div className="flex items-center gap-4">
                <Link
                  to="/dashboard"
                  className="flex items-center gap-2 text-secondary hover:text-primary transition"
                >
                  <FiUser size={20} />
                  <span className="text-sm">{user.name}</span>
                </Link>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 text-secondary hover:text-danger transition"
                >
                  <FiLogOut size={20} />
                </button>
              </div>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-secondary hover:text-primary transition font-medium"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-orange-600 transition"
                >
                  Enroll
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-secondary"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 border-t pt-4 space-y-4">
            <Link
              to="/"
              className="block text-secondary hover:text-primary transition"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              to="/courses"
              className="block text-secondary hover:text-primary transition"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Courses
            </Link>
            <Link
              to="/events"
              className="block text-secondary hover:text-primary transition"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Schedule
            </Link>
            <form onSubmit={handleSearch} className="flex items-center gap-2">
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-primary"
              />
              <button type="submit" className="text-primary">
                <FiSearch size={20} />
              </button>
            </form>
            {user ? (
              <div className="space-y-2 pt-4 border-t">
                <Link
                  to="/dashboard"
                  className="block text-secondary hover:text-primary transition"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Dashboard
                </Link>
                <button
                  onClick={() => {
                    handleLogout();
                    setIsMobileMenuOpen(false);
                  }}
                  className="block w-full text-left text-secondary hover:text-danger transition"
                >
                  Logout
                </button>
              </div>
            ) : (
              <div className="space-y-2 pt-4 border-t">
                <Link
                  to="/login"
                  className="block text-secondary hover:text-primary transition"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="block px-4 py-2 bg-primary text-white rounded-lg hover:bg-orange-600 transition text-center"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Enroll
                </Link>
              </div>
            )}
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
