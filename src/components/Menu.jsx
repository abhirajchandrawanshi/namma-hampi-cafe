import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/* ─── Menu Data ─────────────────────────────────────────────────────────── */
const menuCategories = [
  {
    id: 'juices',
    label: 'Fresh Fruit Juices',
    icon: '🍹',
    items: [
      {
        id: 'j1',
        name: 'Mosambi',
        desc: 'Refreshingly sweet and naturally energizing citrus delight',
        price: '₹60',
        image: '/images/menu/Mosambi_juice.jpg',
        tag: 'Fresh',
      },
      {
        id: 'j2',
        name: 'Orange',
        desc: 'Classic citrus burst packed with freshness',
        price: '₹70',
        image: '/images/menu/orange_juice.png',
        tag: 'Vitamin C',
      },
      {
        id: 'j3',
        name: 'Pineapple',
        desc: 'Tropical sweetness with a tangy twist',
        price: '₹60',
        image: '/images/menu/Pineapple_juice.jpg',
        tag: 'Tropical',
      },
      {
        id: 'j4',
        name: 'Watermelon',
        desc: 'Cool, hydrating, and perfect for hot days',
        price: '₹60',
        image: '/images/menu/watermelon_juice.jpg',
        tag: 'Hydrating',
      },
      {
        id: 'j5',
        name: 'Mixed Fruit',
        desc: 'A vibrant blend of seasonal fruity goodness',
        price: '₹70',
        image: '/images/menu/Mixed Fruit.jpeg',
        tag: 'Popular',
      },
      {
        id: 'j6',
        name: 'Pomegranate',
        desc: 'Rich, antioxidant-packed royal refreshment',
        price: '₹80',
        image: '/images/menu/Pomegranate.jpg',
        tag: 'Healthy',
      },
      {
        id: 'j7',
        name: 'Arabian Pulpy Grape',
        desc: 'Deep grape flavor with a pulpy texture',
        price: '₹60',
        image: '/images/menu/Arabian Pulpy Grape.jpg',
        tag: 'Pulpy',
      },
      {
        id: 'j8',
        name: 'Grape',
        desc: 'Smooth and naturally sweet grape refreshment',
        price: '₹60',
        image: '/images/menu/Grape.jpg',
        tag: null,
      },
      {
        id: 'j9',
        name: 'Musk Melon',
        desc: 'Light, sweet, and soothing summer drink',
        price: '₹60',
        image: '/images/menu/Musk Melon.jpg',
        tag: null,
      },
      {
        id: 'j10',
        name: 'Fresh Lime',
        desc: 'Simple, zesty, and ultra refreshing',
        price: '₹45',
        image: '/images/menu/Fresh Lime.jpg',
        tag: 'Zesty',
      },
      {
        id: 'j11',
        name: 'Ginger Lime',
        desc: 'A spicy citrus kick for bold taste lovers',
        price: '₹45',
        image: '/images/menu/Ginger Lime.jpg',
        tag: 'Spicy',
      },
      {
        id: 'j12',
        name: 'Mint Lime',
        desc: 'Cool mint meets tangy lime freshness',
        price: '₹45',
        image: '/images/menu/Mint Lime.jpg',
        tag: 'Cool',
      },
      {
        id: 'j13',
        name: 'Lemon Soda',
        desc: 'Fizzy, tangy, and super refreshing',
        price: '₹50',
        image: '/images/menu/Lemon Soda.jpg',
        tag: 'Fizzy',
      },
      {
        id: 'j14',
        name: 'Masala Soda',
        desc: 'Spiced soda with an Indian twist',
        price: '₹45',
        image: '/images/menu/Masala Soda.jpg',
        tag: 'Spiced',
      },
      {
        id: 'j15',
        name: 'Buttermilk',
        desc: 'Traditional cooling drink for ultimate comfort',
        price: '₹20',
        image: '/images/menu/Buttermilk.jpg',
        tag: 'Classic',
      },
    ],
  },
  {
    id: 'shakes',
    label: 'Milkshakes',
    icon: '🥤',
    items: [
      {
        id: 's1',
        name: 'Chocolate Milkshake',
        desc: 'Rich, creamy, and indulgently chocolaty',
        price: '₹80',
        image: '/images/menu/Chocolate Milkshake.jpg',
        tag: 'Indulgent',
      },
      {
        id: 's2',
        name: 'Oreo Milkshake',
        desc: 'Crunchy Oreo blended into creamy perfection',
        price: '₹70',
        image: '/images/menu/Oreo Milkshake.jpg',
        tag: 'Crunchy',
      },
      {
        id: 's3',
        name: 'KitKat Milkshake',
        desc: 'Chocolatey crunch with a smooth finish',
        price: '₹70',
        image: '/images/menu/KitKat Milkshake.jpg',
        tag: 'Crunchy',
      },
      {
        id: 's4',
        name: 'Strawberry Milkshake',
        desc: 'Sweet, fruity, and delightfully creamy',
        price: '₹80',
        image: '/images/menu/Strawberry Milkshake.jpg',
        tag: 'Fruity',
      },
      {
        id: 's5',
        name: 'Cold Coffee',
        desc: 'Chilled coffee with a smooth, bold flavor',
        price: '₹70',
        image: '/images/menu/Cold Coffee.jpg',
        tag: 'Bestseller',
      },
      {
        id: 's6',
        name: 'Apple Shake',
        desc: 'Unique fruity shake with a refreshing twist',
        price: '₹70',
        image: '/images/menu/Apple Shake.jpg',
        tag: null,
      },
      {
        id: 's7',
        name: 'Chikoo Shake',
        desc: 'Naturally sweet and rich Indian classic',
        price: '₹70',
        image: '/images/menu/Chikoo Shake.jpg',
        tag: null,
      },
      {
        id: 's8',
        name: 'Mango Shake (Seasonal)',
        desc: 'King of fruits in a creamy delicious form',
        price: '₹70',
        image: '/images/menu/Mango Shake.jpg',
        tag: 'Seasonal',
      },
      {
        id: 's9',
        name: 'Banana Shake',
        desc: 'Thick, creamy, and naturally sweet',
        price: '₹50',
        image: '/images/menu/Banana Shake.jpg',
        tag: 'Thick',
      },
      {
        id: 's10',
        name: 'Papaya Shake',
        desc: 'Healthy, smooth, and lightly sweet',
        price: '₹50',
        image: '/images/menu/Papaya Shake.jpg',
        tag: 'Healthy',
      },
      {
        id: 's11',
        name: 'Jackfruit Shake',
        desc: 'Exotic flavor with a tropical richness',
        price: '₹80',
        image: '/images/menu/Jackfruit Shake.jpg',
        tag: 'Exotic',
      },
    ],
  },
  {
    id: 'hot-beverages',
    label: 'Hot Beverages',
    icon: '☕',
    items: [
      {
        id: 'h1',
        name: 'Filter Coffee',
        desc: 'A rich, aromatic traditional coffee brewed with perfection',
        price: '₹30',
        image: '/images/menu/Filter coffee.jpg',
        tag: 'Traditional',
      },
      {
        id: 'h2',
        name: 'Kadak Chai',
        desc: 'Strong and refreshing milk tea with a bold ginger-cardamom kick',
        price: '₹25',
        image: '/images/menu/Kadak Chai.jpg',
        tag: 'Popular',
      },
      {
        id: 'h3',
        name: 'Lime Tea',
        desc: 'A light, zesty tea infused with fresh lime for a citrusy lift',
        price: '₹25',
        image: '/images/menu/Lime tea.jpg',
        tag: null,
      },
      {
        id: 'h4',
        name: 'Green Tea',
        desc: 'Healthy and calming tea with pure herbal notes',
        price: '₹25',
        image: '/images/menu/Green Tea.jpg',
        tag: 'Healthy',
      },
    ],
  },
  {
    id: 'sandwiches',
    label: 'Sandwiches',
    icon: '🥪',
    items: [
      {
        id: 'sw1',
        name: 'Paneer Sandwich',
        desc: 'Grilled sandwich stuffed with spiced paneer and fresh veggies',
        price: '₹90',
        image: '/images/menu/Paneer Sandwich.jpg',
        tag: 'Filling',
      },
      {
        id: 'sw2',
        name: 'Corn Sandwich',
        desc: 'Sweet corn and buttery cheese melted between golden toasted bread',
        price: '₹80',
        image: '/images/menu/Corn Sandwich.jpg',
        tag: null,
      },
      {
        id: 'sw3',
        name: 'Paneer & Corn Sandwich',
        desc: 'The ultimate combo of paneer and corn for a hearty bite',
        price: '₹100',
        image: '/images/menu/Paneer Sandwich.jpg',
        tag: 'Best Combo',
      },
    ],
  },
  {
    id: 'maggie',
    label: 'Maggie',
    icon: '🍜',
    items: [
      {
        id: 'm1',
        name: 'Plain Maggie',
        desc: 'The classic comfort of perfectly cooked masala noodles',
        price: '₹50',
        image: '/images/menu/plan maggie.jpg',
        tag: 'Classic',
      },
      {
        id: 'm2',
        name: 'Cheese Maggie',
        desc: 'Masala Maggie loaded with a generous layer of melted cheese',
        price: '₹70',
        image: '/images/menu/Cheese Maggie.jpg',
        tag: 'Cheesy',
      },
      {
        id: 'm3',
        name: 'Paneer Maggie',
        desc: 'Delicious noodles complemented by soft, spiced paneer cubes',
        price: '₹80',
        image: '/images/menu/Paneer Maggie.jpg',
        tag: null,
      },
      {
        id: 'm4',
        name: 'Corn Maggie',
        desc: 'Maggie topped with sweet corn for an extra burst of flavor',
        price: '₹70',
        image: '/images/menu/Corn Maggie.jpg',
        tag: null,
      },
    ],
  },
  {
    id: 'bun-items',
    label: 'Bun Items',
    icon: '🥖',
    items: [
      {
        id: 'b1',
        name: 'Bun Maska',
        desc: 'Soft bun slathered with a thick layer of premium butter',
        price: '₹50',
        image: '/images/menu/Bun Maska.jpg',
        tag: 'Must Try',
      },
      {
        id: 'b2',
        name: 'Bun Butter Jam',
        desc: 'A sweet and salty delight of butter and fruit jam on a soft bun',
        price: '₹60',
        image: '/images/menu/Bun Butter Jam.jpg',
        tag: 'Kids Choice',
      },
      {
        id: 'b3',
        name: 'Bun Gulkhand',
        desc: 'Traditional rose petal preserve with butter for a unique sweet taste',
        price: '₹70',
        image: '/images/menu/Bun Gulkhand.jpg',
        tag: 'Signature',
      },
    ],
  },
];

/* ─── Animation Variants ────────────────────────────────────────────────── */
const listVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, y: -16, transition: { duration: 0.2 } },
};

const headingUnderline = {
  hidden: { scaleX: 0, originX: 0 },
  visible: { scaleX: 1, transition: { duration: 0.55, ease: 'easeOut', delay: 0.2 } },
};

/* ─── MenuItem Row ──────────────────────────────────────────────────────── */
const MenuItem = ({ item, isLast }) => {
  return (
    <motion.div variants={itemVariants}>

      <div className="single_menu">

        {/* IMAGE */}
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
        />

        {/* CONTENT */}
        <div className="menu_content">
          <div className="flex justify-between items-start border-b border-dotted border-cafe-300 pb-1 mb-2">
            <h4 className="font-serif text-xl font-semibold text-cafe-900 leading-tight">
              {item.name}
            </h4>
            <span className="text-cafe-600 font-bold ml-4">{item.price}</span>
          </div>

          <p className="text-cafe-700 text-sm leading-relaxed mb-3">{item.desc}</p>

          <div className="flex justify-between items-center mt-auto">
            {item.tag ? (
              <span className="menu_tag">{item.tag}</span>
            ) : <div />}
          </div>
        </div>

      </div>

      {/* ✅ Divider OUTSIDE flex (IMPORTANT) */}
      {!isLast && <div className="menu-divider" />}
    </motion.div>
  );
};

/* ─── Category Section ──────────────────────────────────────────────────── */
const CategorySection = ({ category, isVisible }) => {
  return (
    <div className="ed-menu-category">
      {/* Category Heading */}
      <div className="ed-menu-category-header">
        <span className="ed-menu-category-icon">{category.icon}</span>
        <h2 className="ed-menu-category-title">{category.label}</h2>
      </div>
      <motion.div
        className="ed-menu-category-line"
        variants={headingUnderline}
        initial="hidden"
        animate={isVisible ? 'visible' : 'hidden'}
      />

      {/* Item List */}
      <motion.div
        className="ed-menu-list grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10"
        variants={listVariants}
        initial="hidden"
        animate={isVisible ? 'visible' : 'hidden'}
      >
        {category.items.map((item, idx) => (
          <MenuItem
            key={item.id}
            item={item}
            isLast={idx === category.items.length - 1}
          />
        ))}
      </motion.div>
    </div>
  );
};

/* ─── Main Menu Component ───────────────────────────────────────────────── */
const Menu = () => {
  const [activeTab, setActiveTab] = useState(menuCategories[0].id);
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { 
        if (entry.isIntersecting) setInView(true); 
      },
      { threshold: 0.05, rootMargin: '100px' }
    );
    if (sectionRef.current) {
      observer.observe(sectionRef.current);
      const rect = sectionRef.current.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom >= 0) {
        setInView(true);
      }
    }
    return () => observer.disconnect();
  }, []);

  const visibleCategories =
    activeTab === 'all'
      ? menuCategories
      : menuCategories.filter((c) => c.id === activeTab);

  return (
    <section id="menu" ref={sectionRef} className="ed-menu-section">
      <div className="ed-menu-bg-texture" aria-hidden="true" />

      <div className="ed-menu-ornament ed-menu-ornament-tl" aria-hidden="true">✦</div>
      <div className="ed-menu-ornament ed-menu-ornament-tr" aria-hidden="true">✦</div>

      <div className="ed-menu-container">

        {/* ── Section Header ── */}
        <motion.div
          className="ed-menu-header"
          initial={{ opacity: 0, y: 24 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="ed-menu-eyebrow">What We Serve</span>
          <h1 className="ed-menu-title">Our Menu</h1>
          <div className="ed-menu-title-flourish" aria-hidden="true">
            <span className="ed-flourish-line" />
            <span className="ed-flourish-diamond">◆</span>
            <span className="ed-flourish-line" />
          </div>
          <p className="ed-menu-subtitle">
            Rooted in South India, crafted with care — every sip and bite tells a story of Hampi's warmth.
          </p>
        </motion.div>

        {/* ── Category Tabs ── */}
        <motion.div
          className="ed-menu-tabs"
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.15 }}
        >
          {menuCategories.map((c) => ({ id: c.id, label: c.label, icon: c.icon })).map(
            (tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`ed-menu-tab${activeTab === tab.id ? ' ed-menu-tab-active' : ''}`}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            )
          )}
        </motion.div>

        {/* ── Categories ── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            {visibleCategories.map((cat) => (
              <CategorySection key={cat.id} category={cat} isVisible={inView} />
            ))}
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
};

export default Menu;
