import { Facebook, Instagram, Twitter, Coffee } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-cafe-900 text-cafe-100 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Coffee className="h-8 w-8 text-cafe-400" />
              <span className="font-serif text-2xl font-bold text-white">Namma Hampi Cafe</span>
            </div>
            <p className="text-cafe-300 text-sm leading-relaxed">
              Serving the authentic taste of South India in the heart of Hampi heritage. One cup, one memory at a time.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-cafe-300 text-sm">
              <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#menu" className="hover:text-white transition-colors">Our Menu</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h4 className="font-serif text-lg font-semibold text-white mb-4">Opening Hours</h4>
            <ul className="space-y-2 text-cafe-300 text-sm">
              <li className="flex justify-between"><span>Mon - Sun:</span> <span>8:00 AM - 9:00 PM</span></li>
            </ul>
          </div>

          {/* Contact & Social */}
          <div>
            <h4 className="font-serif text-lg font-semibold text-white mb-4">Visit Us</h4>
            <address className="text-cafe-300 text-sm not-italic mb-4">
              Namma Hampi Cafe,<br />
              Hampi, Karnataka 583239
            </address>
            <div className="flex space-x-4">
              <a href="#" className="h-10 w-10 bg-cafe-800 rounded-full flex items-center justify-center hover:bg-cafe-600 transition-colors text-white">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="h-10 w-10 bg-cafe-800 rounded-full flex items-center justify-center hover:bg-cafe-600 transition-colors text-white">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="h-10 w-10 bg-cafe-800 rounded-full flex items-center justify-center hover:bg-cafe-600 transition-colors text-white">
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-cafe-800 pt-8 flex flex-col md:flex-row justify-between items-center text-cafe-400 text-sm">
          <p>&copy; {new Date().getFullYear()} Namma Hampi Cafe. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
