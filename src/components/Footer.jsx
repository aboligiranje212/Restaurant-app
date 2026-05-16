import { Link } from 'react-router-dom';
import { HiLocationMarker, HiPhone, HiMail } from 'react-icons/hi';

export default function Footer() {
  return (
    <footer className="bg-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
                <span className="text-white font-bold text-lg">S</span>
              </div>
              <span className="text-2xl font-display font-bold">
                Savoria
              </span>
            </div>

            <p className="text-white/50 text-sm leading-relaxed">
              A premium dining experience where every dish tells a story.
              Scan, order, and savor the moment.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">
              Quick Links
            </h3>

            <ul className="space-y-2">
              {[
                { name: 'Home', path: '/' },
                { name: 'Menu', path: '/menu' },
                { name: 'Offers', path: '/offers' },
              ].map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className="text-white/50 hover:text-primary transition-colors text-sm"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">
              Contact
            </h3>

            <ul className="space-y-3">
              <li className="flex items-start gap-3 text-white/50 text-sm">
                <HiLocationMarker className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                123 Food Street, Connaught Place, New Delhi
              </li>

              <li className="flex items-center gap-3 text-white/50 text-sm">
                <HiPhone className="w-5 h-5 text-primary flex-shrink-0" />
                +91 98765 43210
              </li>

              <li className="flex items-center gap-3 text-white/50 text-sm">
                <HiMail className="w-5 h-5 text-primary flex-shrink-0" />
                hello@savoria.com
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h3 className="text-lg font-semibold mb-4">
              Opening Hours
            </h3>

            <ul className="space-y-2 text-white/50 text-sm">
              <li className="flex justify-between">
                <span>Mon - Fri</span>
                <span>11:00 AM - 11:00 PM</span>
              </li>

              <li className="flex justify-between">
                <span>Saturday</span>
                <span>10:00 AM - 12:00 AM</span>
              </li>

              <li className="flex justify-between">
                <span>Sunday</span>
                <span>10:00 AM - 11:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-white/10 text-center text-white/30 text-sm">
          <p>
            &copy; 2026 Savoria. All rights reserved. Crafted with passion.
          </p>
        </div>
      </div>
    </footer>
  );
}