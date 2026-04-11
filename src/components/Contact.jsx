import { MapPin, Phone, Mail, Send } from 'lucide-react';
import { motion } from 'framer-motion';

const Contact = () => {
  return (
    <section id="contact" className="py-24 relative">
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-transparent to-transparent pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="text-center mb-16">
          <span className="text-cafe-500 font-medium tracking-wider uppercase text-sm mb-2 block">Reach Out</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-cafe-900">Get in Touch</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
          
          {/* Info & Map */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-10"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="flex flex-col items-center text-center p-6 bg-cafe-50 rounded-2xl border border-cafe-100 h-full">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-cafe-600 mb-4 shadow-sm shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <h4 className="font-serif font-semibold text-cafe-900 mb-2">Address</h4>
                <p className="text-sm text-cafe-600 leading-relaxed">Namma Hampi Cafe,<br/>Hampi, Karnataka 583239</p>
              </div>
              
              <div className="flex flex-col items-center text-center p-6 bg-cafe-50 rounded-2xl border border-cafe-100 h-full">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-cafe-600 mb-4 shadow-sm shrink-0">
                  <Phone className="w-6 h-6" />
                </div>
                <h4 className="font-serif font-semibold text-cafe-900 mb-2">Phone</h4>
                <div className="text-sm text-cafe-600 space-y-1">
                  <p>97415 67489</p>
                  <p>92435 86832</p>
                  <p>70903 61905</p>
                </div>
              </div>

              <div className="flex flex-col items-center text-center p-6 bg-cafe-50 rounded-2xl border border-cafe-100 h-full">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-cafe-600 mb-4 shadow-sm shrink-0">
                  <Mail className="w-6 h-6" />
                </div>
                <h4 className="font-serif font-semibold text-cafe-900 mb-2">Email</h4>
                <p className="text-sm text-cafe-600 break-words max-w-full">visit@nammahampi.cafe</p>
                <p className="text-xs text-cafe-500 mt-2 italic text-center">We reply fast</p>
              </div>
            </div>

            {/* Interactive Map Visualizer */}
            <a 
              href="https://maps.app.goo.gl/uZ3kn9Kb1Mazszvp6?g_st=iw" 
              target="_blank" 
              rel="noopener noreferrer"
              className="block w-full h-[300px] bg-cafe-200 rounded-3xl overflow-hidden relative shadow-inner group cursor-pointer"
            >
              <img 
                src="https://images.unsplash.com/photo-1524661135-423995f22d0b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Click to see on Google Maps" 
                className="w-full h-full object-cover grayscale contrast-125 opacity-90 transition-all duration-500 group-hover:scale-110 group-hover:grayscale-0 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-cafe-900/20 group-hover:bg-cafe-900/10 transition-colors duration-500 flex items-center justify-center">
                 <div className="bg-white px-8 py-4 rounded-full flex items-center gap-3 shadow-2xl font-bold text-cafe-900 transform transition-transform duration-500 group-hover:scale-105 group-active:scale-95">
                   <MapPin className="w-6 h-6 text-cafe-600" /> 
                   <span>See on Maps</span>
                 </div>
              </div>
            </a>
          </motion.div>

          {/* Form */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="bg-white p-8 md:p-10 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.08)] border border-cafe-100"
          >
            <h3 className="text-2xl font-serif font-bold text-cafe-900 mb-6">Send a Message</h3>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-cafe-700 mb-2">Your Name</label>
                  <input type="text" id="name" className="w-full px-4 py-3 rounded-xl border border-cafe-200 focus:outline-none focus:ring-2 focus:ring-cafe-500/50 bg-cafe-50/50 transition-all font-sans" placeholder="John Doe" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-cafe-700 mb-2">Your Email</label>
                  <input type="email" id="email" className="w-full px-4 py-3 rounded-xl border border-cafe-200 focus:outline-none focus:ring-2 focus:ring-cafe-500/50 bg-cafe-50/50 transition-all font-sans" placeholder="john@example.com" />
                </div>
              </div>
              
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-cafe-700 mb-2">Subject</label>
                <input type="text" id="subject" className="w-full px-4 py-3 rounded-xl border border-cafe-200 focus:outline-none focus:ring-2 focus:ring-cafe-500/50 bg-cafe-50/50 transition-all font-sans" placeholder="How can we help?" />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-cafe-700 mb-2">Message</label>
                <textarea id="message" rows="4" className="w-full px-4 py-3 rounded-xl border border-cafe-200 focus:outline-none focus:ring-2 focus:ring-cafe-500/50 bg-cafe-50/50 transition-all font-sans resize-none" placeholder="Write your message here..."></textarea>
              </div>

              <button className="flex items-center justify-center w-full gap-2 bg-cafe-800 hover:bg-cafe-900 text-white font-medium py-4 px-8 rounded-xl transition-all shadow-lg hover:shadow-xl group">
                Send Message <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </button>
            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
