import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 relative"
          >
            <div className="relative z-10 w-4/5 ml-auto">
              <img 
                src="https://images.unsplash.com/photo-1559925393-8be0ec4767c8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="Cafe Interior" 
                className="rounded-3xl shadow-2xl object-cover h-[500px] w-full"
              />
            </div>
            <div className="absolute top-1/2 -translate-y-1/2 left-0 w-3/5 z-20">
              <img 
                src="https://static.wixstatic.com/media/407ab3_f9d47cba532b4935aa4ca23e11b157cd~mv2.jpg/v1/fill/w_570,h_549,al_c,q_80,enc_avif,quality_auto/407ab3_f9d47cba532b4935aa4ca23e11b157cd~mv2.jpg" 
                alt="Namma Hampi Cafe Craft" 
                className="rounded-3xl shadow-2xl border-4 border-white object-cover h-[300px] w-full"
              />
            </div>
            {/* Decorative element */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-cafe-100 rounded-full blur-3xl -z-10"></div>
            <div className="absolute -bottom-10 left-10 w-40 h-40 bg-cafe-200 rounded-full blur-3xl -z-10"></div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-1/2 space-y-6"
          >
            <span className="text-cafe-500 font-medium tracking-wider uppercase text-sm">Our Story</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-cafe-900 leading-tight">
              More than just a<br/> place to drink coffee.
            </h2>
            <p className="text-lg text-cafe-600 leading-relaxed">
              Hampi filter coffee is a celebration of depth, aroma, and tradition. Brewed slowly through a classic brass filter, it yields a rich decoction that captures the true essence of finely ground coffee beans—bold, smooth, and beautifully balanced.
            </p>
            <p className="text-lg text-cafe-600 leading-relaxed">
              More than a drink, it is a ritual. Poured between tumbler and davara to create its signature froth, and blended with hot milk to perfection, each cup delivers warmth, comfort, and character.
            </p>
            <p className="text-lg text-cafe-600 leading-relaxed">
              In every sip lies a legacy—unhurried, soulful, and unmistakably timeless.
            </p>
            
            <div className="grid grid-cols-2 gap-8 pt-6 border-t border-cafe-100 mt-8">
              <div>
                <h4 className="text-3xl font-serif font-bold text-cafe-800 mb-2">100%</h4>
                <p className="text-cafe-500 text-sm uppercase tracking-wide">Organic Beans</p>
              </div>
              <div>
                <h4 className="text-3xl font-serif font-bold text-cafe-800 mb-2">Artisan</h4>
                <p className="text-cafe-500 text-sm uppercase tracking-wide">Local Roasters</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default About;
