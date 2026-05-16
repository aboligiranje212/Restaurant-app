import { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { HiSearch } from 'react-icons/hi';
import { useCart } from '../Context/createContext';
import FoodCard from '../components/FoodCard';
import CartButton from '../components/CartButton';
import Footer from '../components/Footer';
import menuData, { categories } from '../data/menuData';

const dietFilters = [
  { key: 'all', label: 'All', color: 'bg-white text-gray-600 border-gray-200' },
  { key: 'veg', label: 'Veg', color: 'bg-green-50 text-green-700 border-green-200' },
  { key: 'nonveg', label: 'Non-Veg', color: 'bg-red-50 text-red-700 border-red-200' },
];

export default function MenuPage() {
  const [searchParams] = useSearchParams();
  const { tableNumber, setTableNumber } = useCart();

  const tableFromUrl = searchParams.get('table');

  useEffect(() => {
    if (tableFromUrl) {
      setTableNumber(tableFromUrl);
    }
  }, [tableFromUrl, setTableNumber]);

  const displayTable = tableNumber || 'N/A';

  const [activeCategory, setActiveCategory] = useState('All');
  const [activeDiet, setActiveDiet] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(() => {
    return menuData.filter((item) => {
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
      const matchesDiet =
        activeDiet === 'all' ||
        (activeDiet === 'veg' && item.veg) ||
        (activeDiet === 'nonveg' && !item.veg);
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesDiet && matchesSearch;
    });
  }, [activeCategory, activeDiet, searchQuery]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="gradient-dark pt-24 pb-12 sm:pt-28 sm:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/20 text-primary text-sm font-medium mb-4 border border-primary/30">
            Table {displayTable}
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold text-white mb-3">
            Our Menu
          </h1>
          <p className="text-white/50 text-lg">Choose from our carefully curated selection</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Bar */}
        <div className="relative max-w-md mx-auto mb-8">
          <HiSearch className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search dishes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-white border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
          />
        </div>

        {/* Diet Filter */}
        <div className="flex justify-center gap-2 mb-4">
          {dietFilters.map((filter) => (
            <button
              key={filter.key}
              onClick={() => setActiveDiet(filter.key)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium border transition-all duration-200 ${
                activeDiet === filter.key
                  ? 'gradient-primary text-white border-transparent shadow-md shadow-primary/25'
                  : `${filter.color} hover:shadow-sm`
              }`}
            >
              {filter.key !== 'all' && (
                <span
                  className={`w-2.5 h-2.5 rounded-full ${
                    filter.key === 'veg' ? 'bg-green-500' : 'bg-red-500'
                  } ${activeDiet === filter.key ? 'bg-white' : ''}`}
                />
              )}
              {filter.label}
            </button>
          ))}
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                activeCategory === category
                  ? 'gradient-primary text-white shadow-md shadow-primary/25'
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Results count */}
        <p className="text-sm text-gray-400 mb-4">
          Showing {filteredItems.length} {filteredItems.length === 1 ? 'dish' : 'dishes'}
        </p>

        {/* Food Grid */}
        {filteredItems.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-24">
            {filteredItems.map((item) => (
              <FoodCard key={item.id} item={item} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="w-24 h-24 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-4">
              <HiSearch className="w-10 h-10 text-gray-300" />
            </div>
            <p className="text-lg font-semibold text-gray-900 mb-1">No dishes found</p>
            <p className="text-gray-500">Try a different search or filter</p>
          </div>
        )}
      </div>

      <CartButton />
      <Footer />
    </div>
  );
}
