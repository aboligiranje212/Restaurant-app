import { HiStar } from 'react-icons/hi';
import { useCart } from '../Context/createContext'

export default function FoodCard({ item }) {
  const { addToCart, cartItems, updateQuantity } = useCart();
  const cartItem = cartItems.find((i) => i.id === item.id);

  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100">
      {/* Image */}
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        {/* Veg/Non-veg badge */}
        <div className="absolute top-3 left-3">
          <span
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold backdrop-blur-md ${
              item.veg
                ? 'bg-green-500/20 text-green-300 border border-green-500/30'
                : 'bg-red-500/20 text-red-300 border border-red-500/30'
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${
                item.veg ? 'bg-green-400' : 'bg-red-400'
              }`}
            />
            {item.veg ? 'Veg' : 'Non-Veg'}
          </span>
        </div>
        {/* Rating */}
        <div className="absolute top-3 right-3">
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-dark/60 text-yellow-400 backdrop-blur-md border border-white/10">
            <HiStar className="w-3.5 h-3.5" />
            {item.rating}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900 mb-1">{item.name}</h3>
        <p className="text-sm text-gray-500 line-clamp-2 mb-3 leading-relaxed">
          {item.description}
        </p>

        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-gray-900">
            {'\u20B9'}{item.price}
          </span>

          {cartItem ? (
            <div className="flex items-center gap-2 bg-primary/10 rounded-xl p-1">
              <button
                onClick={() => updateQuantity(item.id, cartItem.quantity - 1)}
                className="w-8 h-8 rounded-lg bg-white shadow-sm flex items-center justify-center text-primary font-bold hover:bg-primary hover:text-white transition-colors"
              >
                -
              </button>
              <span className="w-6 text-center font-semibold text-primary">
                {cartItem.quantity}
              </span>
              <button
                onClick={() => updateQuantity(item.id, cartItem.quantity + 1)}
                className="w-8 h-8 rounded-lg bg-white shadow-sm flex items-center justify-center text-primary font-bold hover:bg-primary hover:text-white transition-colors"
              >
                +
              </button>
            </div>
          ) : (
            <button
              onClick={() => addToCart(item)}
              className="px-4 py-2 rounded-xl gradient-primary text-white text-sm font-semibold hover:shadow-lg hover:shadow-primary/25 transition-all duration-300 hover:-translate-y-0.5"
            >
              Add
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
