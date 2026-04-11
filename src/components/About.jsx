import { motion } from 'framer-motion';
import { MapPin, Award, Heart } from 'lucide-react';

const features = [
  {
    icon: MapPin,
    title: 'Heritage Location',
    desc: 'Nestled in the ruins of ancient Hampi, our café blends history with modern craft.',
  },
  {
    icon: Award,
    title: 'Award-Winning Roasts',
    desc: 'Our beans are sourced from Coorg estates and roasted in-house to perfection.',
  },
  {
    icon: Heart,
    title: 'Made with Love',
    desc: 'Every cup is crafted by passionate baristas who pour their heart into the brew.',
  },
];

const About = () => (
  <section
    id="about"
    className="py-20 md:py-32"
  >
    <div className="max-w-6xl mx-auto px-4 sm:px-6">
      <div className="grid md:grid-cols-2 gap-16 items-center">
        {/* ── Left Column: Text + Features ─────────────────── */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-cafe-500 font-sans text-sm tracking-[0.3em] uppercase mb-3">
            Our Story
          </p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-cafe-900 mb-6">
            Where Heritage
            <br />
            Meets Flavor
          </h2>
          <p className="text-cafe-600 font-sans leading-relaxed mb-8">
            Born in the shadow of Hampi's ancient boulders, Namma Hampi Café is
            more than a coffee shop — it's a celebration of Karnataka's rich
            coffee culture. We source the finest single-origin beans from the
            Western Ghats and roast them with care to bring you an unforgettable
            experience.
          </p>

          <div className="space-y-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="flex gap-4"
              >
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-cafe-500/10 flex items-center justify-center">
                  <f.icon className="w-6 h-6 text-cafe-500" />
                </div>
                <div>
                  <h4 className="font-serif font-semibold text-cafe-800 mb-1">
                    {f.title}
                  </h4>
                  <p className="text-cafe-500 text-sm leading-relaxed">
                    {f.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ── Right Column: Image + Badge ──────────────────── */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80"
              alt="Cafe interior"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>

          {/* Floating badge */}
          <div
            className="absolute -bottom-6 -left-6 rounded-2xl px-6 py-4 border border-cafe-200/60"
            style={{
              background: 'rgba(253, 248, 246, 0.85)',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
              boxShadow: '0 8px 32px rgba(0, 0, 0, 0.08)',
            }}
          >
            <p className="font-serif text-3xl font-bold text-cafe-800">5+</p>
            <p className="text-cafe-500 text-sm">Years of Craft</p>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default About;
