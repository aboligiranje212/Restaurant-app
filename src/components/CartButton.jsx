import { useCart } from '../Context/createContext';

export default function CartButton() {
  const { itemCount, total, setIsCartOpen } = useCart();

  if (itemCount === 0) return null;

  return (
    <button
      onClick={() => setIsCartOpen(true)}
      className="fixed bottom-6 left-4 right-4 sm:left-auto sm:right-6 sm:w-auto z-40 px-6 py-4 rounded-2xl gradient-primary text-white font-semibold shadow-xl shadow-primary/30 flex items-center justify-between sm:gap-6 hover:shadow-2xl hover:shadow-primary/40 transition-all duration-300"
    >
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-white/20 flex items-center justify-center text-sm font-bold">
          {itemCount}
        </div>
        <span>View Cart</span>
      </div>
      <span className="font-bold">{'\u20B9'}{total}</span>
    </button>
  );
}