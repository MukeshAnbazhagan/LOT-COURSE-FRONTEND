import React from 'react';
import { FiFacebook, FiTwitter, FiLinkedin, FiInstagram } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-secondary text-white mt-20">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company */}
          <div>
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
                <span className="text-white font-bold">L</span>
              </div>
              LOT Platform
            </h3>
            <p className="text-gray-400 text-sm">
              Learn Online Together - Your gateway to professional growth and skill development.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/courses" className="hover:text-primary transition">Browse Courses</Link></li>
              <li><Link to="/events" className="hover:text-primary transition">Events & Workshops</Link></li>
              <li><Link to="/wishlist" className="hover:text-primary transition">My Wishlist</Link></li>
              <li><Link to="/certificates" className="hover:text-primary transition">Certificates</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#help" className="hover:text-primary transition">Help Center</a></li>
              <li><a href="#faq" className="hover:text-primary transition">FAQ</a></li>
              <li><a href="#privacy" className="hover:text-primary transition">Privacy Policy</a></li>
              <li><a href="#terms" className="hover:text-primary transition">Terms of Service</a></li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Follow Us</h4>
            <div className="flex gap-4">
              <a href="#facebook" className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center hover:bg-primary transition">
                <FiFacebook size={18} />
              </a>
              <a href="#twitter" className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center hover:bg-primary transition">
                <FiTwitter size={18} />
              </a>
              <a href="#linkedin" className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center hover:bg-primary transition">
                <FiLinkedin size={18} />
              </a>
              <a href="#instagram" className="w-10 h-10 rounded-full bg-gray-700 flex items-center justify-center hover:bg-primary transition">
                <FiInstagram size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 text-center text-sm text-gray-400">
          <p>&copy; 2026 LOT Platform. created by mukesh anbazhagan</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;