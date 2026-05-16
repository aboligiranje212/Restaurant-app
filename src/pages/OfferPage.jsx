import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  HiTag,
  HiClock,
  HiFire,
  HiGift,
  HiStar,
  HiArrowRight,
  HiSparkles,
} from 'react-icons/hi';
import Footer from '../components/Footer';
import CartButton from '../components/CartButton';

const offers = [
  {
    id: 1,
    title: 'Happy Hour',
    subtitle: 'Buy 1 Get 1 Free',
    description: 'On all drinks and appetizers every weekday from 4 PM to 7 PM. Kick back after a long day with your favorite drinks on us.',
    discount: '50%',
    validTill: 'Ongoing',
    timing: 'Mon-Fri, 4-7 PM',
    type: 'happy-hour',
    icon: HiClock,
    color: 'from-amber-500 to-orange-600',
    badge: 'Popular',
  },
  {
    id: 2,
    title: 'Weekend Brunch Combo',
    subtitle: 'Flat 30% Off',
    description: 'Enjoy our special weekend brunch with a curated 3-course meal. Includes a starter, main course, and a dessert of your choice.',
    discount: '30%',
    validTill: 'Every Sat & Sun',
    timing: '10 AM - 2 PM',
    type: 'weekend',
    icon: HiStar,
    color: 'from-emerald-500 to-teal-600',
    badge: 'Weekend Special',
  },
  {
    id: 3,
    title: 'Family Feast',
    subtitle: 'Save 500 on orders above 1500',
    description: 'Gather the family for a grand feast. Order any combination of dishes worth 1500 or more and get a flat 500 off your bill.',
    discount: '500',
    validTill: 'Limited Time',
    timing: 'All Day',
    type: 'family',
    icon: HiGift,
    color: 'from-rose-500 to-pink-600',
    badge: 'Best Value',
  },
  {
    id: 4,
    title: 'Spicy Nights',
    subtitle: 'Free Dessert on Main Course',
    description: 'Order any main course and get a complimentary dessert. From Gulab Jamun to Chocolate Lava Cake, the sweet ending is on us.',
    discount: 'Free',
    validTill: 'This Week',
    timing: 'After 8 PM',
    type: 'night',
    icon: HiFire,
    color: 'from-violet-500 to-indigo-600',
    badge: 'New',
  },
  {
    id: 5,
    title: 'Lunch Express',
    subtitle: '20% Off on Quick Lunch',
    description: 'Pressed for time? Our express lunch combos are served within 15 minutes or less, with a 20% discount on your meal.',
    discount: '20%',
    validTill: 'Ongoing',
    timing: '12 PM - 3 PM',
    type: 'lunch',
    icon: HiTag,
    color: 'from-sky-500 to-blue-600',
    badge: 'Quick',
  },
  {
    id: 6,
    title: 'Birthday Celebration',
    subtitle: 'Complimentary Cake & Decor',
    description: 'Celebrate your special day with us! Get a complimentary birthday cake, table decoration, and a 15% discount on the entire bill.',
    discount: '15%',
    validTill: 'On Your Birthday',
    timing: 'All Day',
    type: 'birthday',
    icon: HiSparkles,
    color: 'from-fuchsia-500 to-pink-600',
    badge: 'Special',
  },
];

const filterTabs = [
  { key: 'all', label: 'All Offers' },
  { key: 'happy-hour', label: 'Happy Hour' },
  { key: 'weekend', label: 'Weekend' },
  { key: 'family', label: 'Family' },
  { key: 'night', label: 'Night' },
  { key: 'lunch', label: 'Lunch' },
];

export default function OffersPage() {
  const [activeFilter, setActiveFilter] = useState('all');

  const filtered = activeFilter === 'all'
    ? offers
    : offers.filter((o) => o.type === activeFilter);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="gradient-dark pt-24 pb-12 sm:pt-28 sm:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/20 text-primary text-sm font-medium mb-4 border border-primary/30">
            <HiTag className="w-4 h-4" />
            Limited Time Deals
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white mb-3">
            Offers & Specials
          </h1>
          <p className="text-white/50 text-lg max-w-xl mx-auto">
            Exclusive deals to make your dining experience even more delightful
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {filterTabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveFilter(tab.key)}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                activeFilter === tab.key
                  ? 'gradient-primary text-white shadow-md shadow-primary/25'
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Offers Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 pb-24">
          {filtered.map((offer) => {
            const Icon = offer.icon;
            return (
              <div
                key={offer.id}
                className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-300 hover:-translate-y-1"
              >
                {/* Card Top Gradient */}
                <div className={`relative h-40 bg-gradient-to-br ${offer.color} p-6 flex flex-col justify-between`}>
                  <div className="flex items-start justify-between">
                    <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <span className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-sm text-white text-xs font-medium">
                      {offer.badge}
                    </span>
                  </div>
                  <div>
                    <p className="text-white/80 text-sm font-medium">{offer.subtitle}</p>
                    <h3 className="text-white text-xl font-bold">{offer.title}</h3>
                  </div>
                  {/* Discount Badge */}
                  <div className="absolute top-4 right-4 mt-10">
                    <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border-2 border-white/30">
                      <span className="text-white font-bold text-sm leading-tight text-center">
                        {offer.discount}
                        <br />
                        <span className="text-[10px] font-medium opacity-80">OFF</span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6">
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {offer.description}
                  </p>
                  <div className="flex items-center justify-between text-xs text-gray-400 mb-5">
                    <span className="flex items-center gap-1.5">
                      <HiClock className="w-3.5 h-3.5" />
                      {offer.timing}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-gray-50 text-gray-500 font-medium">
                      {offer.validTill}
                    </span>
                  </div>
                  <Link
                    to="/menu"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:text-primary-dark transition-colors group/link"
                  >
                    Order Now
                    <HiArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA Banner */}
        <div className="relative overflow-hidden rounded-3xl gradient-primary p-8 sm:p-12 mb-12">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-white/20 -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-white/20 translate-y-1/2 -translate-x-1/2" />
          </div>
          <div className="relative z-10 text-center max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-display font-bold text-white mb-3">
              Never Miss a Deal
            </h2>
            <p className="text-white/80 mb-6">
              Visit this page regularly for the latest offers. Deals update weekly with new surprises!
            </p>
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-white text-primary font-semibold hover:bg-white/90 transition-colors shadow-lg"
            >
              Browse Full Menu
              <HiArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>

      <CartButton />
      <Footer />
    </div>
  );
}
