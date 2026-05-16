import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { HiArrowRight, HiStar, HiShieldCheck, HiClock, HiDeviceMobile } from 'react-icons/hi';
import HeroSection from '../components/HeroSection';
import Footer from '../components/Footer';
import menuData from '../data/menuData';
import { useEffect } from 'react';
import { useCart } from '../Context/createContext';

const popularDishes = menuData.filter((item) => item.rating >= 4.6).slice(0, 6);

const features = [
  {
    icon: HiDeviceMobile,
    title: 'Scan & Order',
    description: 'Simply scan the QR code on your table to access the full menu instantly.',
  },
  {
    icon: HiClock,
    title: 'Quick Service',
    description: 'Your order goes straight to the kitchen. No waiting for a waiter to take your order.',
  },
  {
    icon: HiShieldCheck,
    title: 'Contactless',
    description: 'A safe, hygienic dining experience with minimal physical contact.',
  },
];

export default function HomePage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { setTableNumber } = useCart();

  const table = searchParams.get('table');

  useEffect(() => {
    if (table) {
      setTableNumber(table);
      navigate(`/menu?table=${table}`, { replace: true });
    }
  }, [table, navigate, setTableNumber]);

  if (table) return null;

  return (
    <div className="bg-dark">
      <HeroSection />

      {/* About Section */}
      <section id="about" className="py-20 sm:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-[fadeSlideUp_0.6s_ease-out]">
              <span className="text-primary font-semibold text-sm uppercase tracking-wider">
                About Us
              </span>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-gray-900 mt-3 mb-6">
                Where Every Bite <br />
                Tells a <span className="text-primary">Story</span>
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                At Savoria, we believe dining is more than just food. It is an experience
                that engages all your senses. Our chefs craft each dish with passion,
                using the freshest ingredients and time-honored techniques.
              </p>
              <p className="text-gray-600 leading-relaxed mb-8">
                With our innovative QR ordering system, we bring the future of dining
                to your table. No more waiting, no more confusion. Just scan, choose,
                and enjoy.
              </p>
              <Link
                to="/menu"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl gradient-primary text-white font-semibold hover:shadow-lg hover:shadow-primary/25 transition-all duration-300"
              >
                Explore Menu <HiArrowRight />
              </Link>
            </div>

            <div className="relative">
              <img
                src="https://images.pexels.com/photos/1414651/pexels-photo-1414651.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Restaurant interior"
                className="rounded-3xl shadow-2xl w-full object-cover aspect-[4/3]"
              />
              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl p-5 shadow-xl">
                <div className="text-3xl font-bold text-primary">15+</div>
                <div className="text-sm text-gray-500">Years of Excellence</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Dishes */}
      <section className="py-20 sm:py-28 bg-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">
              Chef&apos;s Selection
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white mt-3">
              Popular Dishes
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {popularDishes.map((item) => (
              <div
                key={item.id}
                className="group relative rounded-2xl overflow-hidden hover:-translate-y-1 transition-all duration-300"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full aspect-[4/3] object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <HiStar className="w-4 h-4 text-yellow-400" />
                    <span className="text-yellow-400 text-sm font-medium">{item.rating}</span>
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-1">{item.name}</h3>
                  <p className="text-white/60 text-sm mb-3 line-clamp-2">{item.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-white">{'\u20B9'}{item.price}</span>
                    <span
                      className={`px-2 py-0.5 rounded text-xs font-medium ${
                        item.veg
                          ? 'bg-green-500/20 text-green-400'
                          : 'bg-red-500/20 text-red-400'
                      }`}
                    >
                      {item.veg ? 'Veg' : 'Non-Veg'}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-white/10 text-white font-semibold hover:bg-white/20 transition-all duration-300 border border-white/20"
            >
              View Full Menu <HiArrowRight />
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 sm:py-28 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">
              Why Savoria
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-gray-900 mt-3">
              A Smarter Way to Dine
            </h2>
          </div>

          <div className="grid sm:grid-cols-3 gap-8">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="text-center p-8 rounded-2xl bg-white shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-5">
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-500 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 sm:py-28 relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.pexels.com/photos/2608024/pexels-photo-2608024.jpeg?auto=compress&cs=tinysrgb&w=1920"
            alt="Food spread"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-dark/80" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white mb-6">
            Ready to Order?
          </h2>
          <p className="text-white/60 text-lg mb-8 max-w-xl mx-auto">
            Scan the QR code on your table or browse our menu to start your dining experience.
          </p>
          <Link
            to="/menu"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl gradient-primary text-white font-semibold text-lg hover:shadow-lg hover:shadow-primary/30 transition-all duration-300 hover:-translate-y-0.5"
          >
            Browse Menu <HiArrowRight />
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}
