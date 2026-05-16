import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { HiCheck, HiArrowLeft, HiShoppingCart, HiUser, HiPhone, HiClipboard, HiLocationMarker } from 'react-icons/hi';
import { useCart } from '../Context/createContext';
import Footer from '../components/Footer';

export default function OrderPage() {
  const navigate = useNavigate();
  const { cartItems, subtotal, tax, total, clearCart, tableNumber } = useCart();
  const displayTable = tableNumber || 'N/A';

  const [form, setForm] = useState({
    name: '',
    phone: '',
    instructions: '',
  });
  const [isOrderPlaced, setIsOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) return;

    const id = 'SAV' + Date.now().toString(36).toUpperCase();
    setOrderId(id);
    setIsOrderPlaced(true);
    clearCart();
  };

  if (cartItems.length === 0 && !isOrderPlaced) {
    return (
      <div className="min-h-screen bg-dark flex items-center justify-center pt-20">
        <div className="text-center">
          <div className="w-28 h-28 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-6 border border-white/10">
            <HiShoppingCart className="w-14 h-14 text-white/20" />
          </div>
          <p className="text-xl font-semibold text-white mb-2">Your cart is empty</p>
          <p className="text-white/40 mb-8">Add some items before placing an order</p>
          <button
            onClick={() => navigate('/menu')}
            className="px-8 py-3.5 rounded-xl gradient-primary text-white font-semibold hover:shadow-lg hover:shadow-primary/25 transition-all duration-300"
          >
            Browse Menu
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark pt-24 pb-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back button */}
        <button
          onClick={() => navigate('/menu')}
          className="flex items-center gap-2 text-white/50 hover:text-white transition-colors mb-8 group"
        >
          <HiArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span className="text-sm font-medium">Back to Menu</span>
        </button>

        {/* Page Header */}
        <div className="mb-10">
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-white mb-2">
            Place Your Order
          </h1>
          <div className="flex items-center gap-3 text-white/40">
            <HiLocationMarker className="w-4 h-4 text-primary" />
            <span className="text-sm">Table {displayTable}</span>
            <span className="text-white/20">|</span>
            <span className="text-sm">{cartItems.length} items in cart</span>
          </div>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Form Section */}
          <div className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Customer Details Card */}
              <div className="bg-dark-light rounded-2xl p-6 border border-white/5">
                <h3 className="text-lg font-semibold text-white mb-5 flex items-center gap-2">
                  <HiUser className="w-5 h-5 text-primary" />
                  Customer Details
                </h3>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-white/60 mb-1.5">
                      Customer Name
                    </label>
                    <div className="relative">
                      <HiUser className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="Enter your name"
                        className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/25 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-white/60 mb-1.5">
                      Mobile Number
                    </label>
                    <div className="relative">
                      <HiPhone className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        required
                        placeholder="Enter your mobile number"
                        className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/25 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-white/60 mb-1.5">
                      Table Number
                    </label>
                    <div className="relative">
                      <HiLocationMarker className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-white/30" />
                      <input
                        type="text"
                        value={displayTable}
                        disabled
                        className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white/40 text-sm cursor-not-allowed"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Special Instructions Card */}
              <div className="bg-dark-light rounded-2xl p-6 border border-white/5">
                <h3 className="text-lg font-semibold text-white mb-5 flex items-center gap-2">
                  <HiClipboard className="w-5 h-5 text-primary" />
                  Special Instructions
                </h3>
                <textarea
                  name="instructions"
                  value={form.instructions}
                  onChange={handleChange}
                  rows={3}
                  placeholder="Any dietary requirements, allergies, or preferences..."
                  className="w-full px-4 py-3.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/25 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm resize-none"
                />
              </div>

              {/* Place Order Button */}
              <button
                type="submit"
                className="w-full py-4 rounded-xl gradient-primary text-white font-semibold text-lg hover:shadow-lg hover:shadow-primary/25 transition-all duration-300 hover:-translate-y-0.5"
              >
                Place Order &middot; {'\u20B9'}{total}
              </button>
            </form>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-2">
            <div className="bg-dark-light rounded-2xl border border-white/5 sticky top-24 overflow-hidden">
              {/* Summary Header */}
              <div className="p-5 border-b border-white/5">
                <h3 className="text-lg font-semibold text-white flex items-center gap-2">
                  <HiShoppingCart className="w-5 h-5 text-primary" />
                  Order Summary
                </h3>
              </div>

              {/* Cart Items */}
              <div className="p-5 space-y-3 max-h-64 overflow-y-auto">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex items-center gap-3">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-12 h-12 rounded-lg object-cover flex-shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-white truncate">{item.name}</p>
                      <p className="text-xs text-white/40">x{item.quantity}</p>
                    </div>
                    <span className="text-sm font-semibold text-white">
                      {'\u20B9'}{item.price * item.quantity}
                    </span>
                  </div>
                ))}
              </div>

              {/* Totals */}
              <div className="p-5 border-t border-white/5 space-y-2.5">
                <div className="flex justify-between text-sm text-white/40">
                  <span>Subtotal</span>
                  <span>{'\u20B9'}{subtotal}</span>
                </div>
                <div className="flex justify-between text-sm text-white/40">
                  <span>GST (5%)</span>
                  <span>{'\u20B9'}{tax}</span>
                </div>
                <div className="flex justify-between text-xl font-bold text-white pt-3 border-t border-white/10">
                  <span>Total</span>
                  <span className="text-gradient">{'\u20B9'}{total}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Success Modal */}
      {isOrderPlaced && (
        <>
          <div className="fixed inset-0 bg-black/70 backdrop-blur-md z-50" />
          <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
            <div className="bg-dark-light rounded-3xl p-8 max-w-sm w-full text-center shadow-2xl border border-white/10">
              <div className="w-20 h-20 rounded-full gradient-primary flex items-center justify-center mx-auto mb-6">
                <HiCheck className="w-10 h-10 text-white" />
              </div>
              <h2 className="text-2xl font-display font-bold text-white mb-2">
                Order Placed!
              </h2>
              <p className="text-white/40 mb-6">
                Your order has been sent to the kitchen.
              </p>
              <div className="bg-white/5 rounded-xl p-4 mb-6 border border-white/10">
                <p className="text-sm text-white/40">Order ID</p>
                <p className="text-xl font-bold text-primary">{orderId}</p>
              </div>
              <p className="text-sm text-white/30 mb-6">
                Table {displayTable} &middot; Sit back and enjoy!
              </p>
              <button
                onClick={() => navigate('/menu')}
                className="w-full py-3.5 rounded-xl gradient-primary text-white font-semibold hover:shadow-lg hover:shadow-primary/25 transition-all duration-300"
              >
                Back to Menu
              </button>
            </div>
          </div>
        </>
      )}

      <Footer />
    </div>
  );
}
