import React from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../StoreContext';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const { cartCount, setIsCartOpen, isCartOpen, cart, cartTotal, removeFromCart } = useStore();

  return (
    <div className="min-h-screen bg-brand-cream text-[#2d2d2d] font-sans">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-brand-cream/80 backdrop-blur-md border-b border-[#e5e5e5] px-6 py-4 flex justify-between items-center">
        <Link to="/" className="hover:opacity-60 transition-opacity">
          <img src="/brand/glow_with_ease_logo_wordmark.png" alt="Glow With Ease" className="h-8 object-contain" />
        </Link>
        <div className="flex gap-8 text-sm uppercase tracking-wider">
          <Link to="/" className="hover:opacity-60 transition-opacity">Shop</Link>
          <Link to="/about" className="hover:opacity-60 transition-opacity">About</Link>
          <button 
            onClick={() => setIsCartOpen(true)}
            className="hover:opacity-60 transition-opacity font-bold uppercase tracking-widest"
          >
            Cart ({cartCount})
          </button>
        </div>
      </nav>

      {/* Slide-out Cart */}
      {isCartOpen && (
        <div className="fixed inset-0 z-[100] flex justify-end">
          <div className="absolute inset-0 bg-black/20 backdrop-blur-sm" onClick={() => setIsCartOpen(false)}></div>
          <div className="relative w-full max-w-md bg-white h-full shadow-2xl p-8 flex flex-col">
            <div className="flex justify-between items-center mb-12">
              <h2 className="text-2xl font-serif font-light uppercase tracking-widest">Your Cart</h2>
              <button onClick={() => setIsCartOpen(false)} className="text-sm uppercase tracking-widest hover:opacity-60">Close</button>
            </div>
            
            <div className="flex-grow overflow-y-auto">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col justify-center items-center text-[#5a5a5a]">
                  <p className="italic">Your cart is currently empty.</p>
                  <button 
                    onClick={() => setIsCartOpen(false)}
                    className="mt-4 text-xs uppercase tracking-widest underline"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <div className="space-y-8">
                  {cart.map((item) => (
                    <div key={`${item.id}-${item.isSubscription}`} className="flex gap-4 border-b border-[#e5e5e5] pb-6">
                      <div className="w-20 h-24 bg-brand-offwhite flex-shrink-0">
                        {item.image && <img src={item.image} alt={item.name} className="w-full h-full object-cover" />}
                      </div>
                      <div className="flex-grow">
                        <div className="flex justify-between">
                          <h3 className="uppercase tracking-wider text-sm font-medium">{item.name}</h3>
                          <button onClick={() => removeFromCart(item.id)} className="text-xs text-[#8a8a8a] hover:text-black">Remove</button>
                        </div>
                        {item.isSubscription && <p className="text-xs text-brand-terracotta italic mb-1">Subscription (15% off)</p>}
                        <p className="text-xs text-[#8a8a8a] mb-2">Qty: {item.quantity}</p>
                        <p className="text-sm font-medium">${(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="pt-6 border-t border-[#e5e5e5] space-y-4">
                <div className="flex justify-between uppercase tracking-widest text-sm font-bold">
                  <span>Subtotal</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
                <p className="text-[10px] uppercase tracking-widest text-[#8a8a8a] text-center">Shipping & taxes calculated at checkout</p>
                <button className="w-full bg-[#2d2d2d] text-white py-4 uppercase tracking-widest text-sm hover:bg-brand-taupe transition-colors">
                  Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      <main className="pt-20">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-brand-offwhite py-20 px-6 border-t border-[#e5e5e5]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2 space-y-6">
            <img src="/brand/glow_with_ease_logo_combination.png" alt="Glow With Ease" className="h-16 object-contain" />
            <p className="text-[#5a5a5a] max-w-sm">
              Skincare that works and looks the part. Packaging you'd want on your bathroom shelf.
            </p>
          </div>
          <div className="space-y-4 uppercase tracking-widest text-xs">
            <h4 className="font-bold">Shop</h4>
            <ul className="space-y-2">
              <li><Link to="/" className="hover:opacity-60 transition-opacity">The Daily Glow</Link></li>
              <li><Link to="/" className="hover:opacity-60 transition-opacity">Cream Finish</Link></li>
              <li><Link to="/" className="hover:opacity-60 transition-opacity">Bundles</Link></li>
            </ul>
          </div>
          <div className="space-y-4 uppercase tracking-widest text-xs">
            <h4 className="font-bold">Brand</h4>
            <ul className="space-y-2">
              <li><Link to="/about" className="hover:opacity-60 transition-opacity">Our Story</Link></li>
              <li><Link to="/about" className="hover:opacity-60 transition-opacity">Sustainability</Link></li>
              <li><Link to="/about" className="hover:opacity-60 transition-opacity">Contact</Link></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-[#e5e5e5] flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-[0.2em] text-[#8a8a8a]">
          <p>© 2026 Glow With Ease. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-black">Privacy Policy</a>
            <a href="#" className="hover:text-black">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
