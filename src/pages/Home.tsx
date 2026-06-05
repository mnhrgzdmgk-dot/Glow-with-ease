import React from 'react';
import { Link } from 'react-router-dom';
import { useStore } from '../StoreContext';

const Home: React.FC = () => {
  const { addToCart } = useStore();

  const products = [
    {
      id: 'daily-glow',
      name: 'The Daily Glow',
      description: '2-in-1 Serum-Moisturizer',
      price: 48,
      image: '/brand/glow_with_ease_logo_icon.png', // Fallback to icon for now
    },
    {
      id: 'cream-finish',
      name: 'Cream Finish Moisturizer',
      description: 'For extra hydration',
      price: 36,
      image: '/brand/glow_with_ease_logo_icon.png',
    },
    {
      id: 'complete-ritual',
      name: 'The Complete Ritual',
      description: 'Both products, save 15%',
      price: 71,
      image: '/brand/glow_with_ease_logo_icon.png',
    }
  ];

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center overflow-hidden bg-brand-cream">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center z-10">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-6xl md:text-8xl leading-tight font-serif font-light italic text-brand-gold">
                Beautiful skin, <br />
                <span className="not-italic text-[#2d2d2d]">effortlessly.</span>
              </h1>
              <p className="text-xl text-[#5a5a5a] max-w-md leading-relaxed font-light">
                The Daily Glow is a serum and moisturizer in one. Fades dark spots. Smooths fine lines. Brings back your radiance — in a single, beautiful step.
              </p>
            </div>
            <div className="space-y-4">
              <Link 
                to="/product/daily-glow"
                className="inline-block bg-[#2d2d2d] text-white px-10 py-4 uppercase tracking-widest text-sm hover:bg-brand-taupe transition-colors"
              >
                Shop The Daily Glow →
              </Link>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#8a8a8a]">
                Visible results in 7 days. Free shipping over $50.
              </p>
            </div>
          </div>
          <div className="hidden md:block aspect-[4/5] bg-brand-offwhite relative overflow-hidden group shadow-2xl">
            <div className="absolute inset-0 bg-brand-blush/10 group-hover:bg-transparent transition-colors duration-700"></div>
            <div className="absolute inset-0 flex items-center justify-center text-brand-rose italic tracking-widest uppercase opacity-40 group-hover:scale-105 transition-transform duration-1000">
              [Editorial Imagery]
            </div>
          </div>
        </div>
        {/* Background Decorative Element */}
        <div className="absolute top-0 right-0 w-1/3 h-full bg-brand-offwhite -z-0"></div>
      </section>

      {/* Value Proposition */}
      <section className="max-w-7xl mx-auto px-6 py-20 border-y border-[#e5e5e5]">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
          <div className="space-y-4 text-center">
            <span className="text-brand-gold text-2xl">✦</span>
            <h3 className="uppercase tracking-[0.15em] text-sm font-bold">One Step, Two Jobs</h3>
            <p className="text-sm text-[#5a5a5a] leading-relaxed">
              Serum + moisturizer in one bottle. No layering. No waiting. Just one product that does the work of two.
            </p>
          </div>
          <div className="space-y-4 text-center">
            <span className="text-brand-gold text-2xl">✦</span>
            <h3 className="uppercase tracking-[0.15em] text-sm font-bold">Ingredients That Earn Their Spot</h3>
            <p className="text-sm text-[#5a5a5a] leading-relaxed">
              Vitamin C brightens. Niacinamide calms. Peptides firm. Squalane hydrates. Every ingredient has a job.
            </p>
          </div>
          <div className="space-y-4 text-center">
            <span className="text-brand-gold text-2xl">✦</span>
            <h3 className="uppercase tracking-[0.15em] text-sm font-bold">Results You Can See</h3>
            <p className="text-sm text-[#5a5a5a] leading-relaxed">
              Brighter in 7 days. Fine lines softened in 2 weeks. Dark marks faded in a month. Real results, not marketing claims.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Collection */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-end mb-12">
          <h2 className="text-4xl font-serif font-light uppercase tracking-widest">The Essentials</h2>
          <Link to="/" className="text-xs uppercase tracking-widest border-b border-black pb-1 hover:text-brand-gold hover:border-brand-gold transition-colors">View All</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {products.map((product) => (
            <div key={product.id} className="group">
              <Link to={`/product/${product.id}`}>
                <div className="aspect-[3/4] bg-brand-offwhite mb-6 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-brand-rose/5 group-hover:bg-transparent transition-colors duration-500"></div>
                  <div className="group-hover:scale-110 transition-transform duration-1000 text-brand-rose/20 uppercase tracking-tighter text-9xl font-bold opacity-10 select-none">
                    GLOW
                  </div>
                </div>
              </Link>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-serif font-light uppercase tracking-widest">
                    <Link to={`/product/${product.id}`} className="hover:text-brand-gold transition-colors">{product.name}</Link>
                  </h3>
                  <p className="text-[#5a5a5a] text-xs uppercase tracking-widest mt-1">{product.description}</p>
                </div>
                <div className="flex justify-between items-center pt-4 border-t border-[#e5e5e5]">
                  <span className="text-lg font-light">${product.price}</span>
                  <button 
                    onClick={() => addToCart({ ...product, quantity: 1 })}
                    className="text-[10px] uppercase tracking-widest bg-[#2d2d2d] text-white px-4 py-2 hover:bg-brand-taupe transition-colors"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonial */}
      <section className="bg-brand-blush/20 py-32 px-6">
        <div className="max-w-3xl mx-auto text-center space-y-8">
          <div className="text-brand-gold text-4xl font-serif">“</div>
          <p className="text-2xl md:text-3xl font-serif italic font-light leading-relaxed">
            I've spent years layering serums and moisturizers. This one product replaced three bottles. And my skin looks better than ever.
          </p>
          <div className="uppercase tracking-[0.3em] text-xs font-bold">— Aisha M., verified buyer</div>
        </div>
      </section>

      {/* About Mini */}
      <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
        <div className="aspect-square bg-brand-taupe/10 relative overflow-hidden shadow-inner">
           <div className="absolute inset-0 flex items-center justify-center italic text-brand-taupe/30">
             [Aesthetic Packaging Shot]
           </div>
        </div>
        <div className="space-y-8">
          <h2 className="text-4xl font-serif font-light uppercase tracking-widest leading-tight">
            Skincare shouldn't <br /> feel like homework.
          </h2>
          <p className="text-[#5a5a5a] leading-relaxed">
            We built Glow With Ease for people who want great skin but don't have time for complicated routines. Every product is built around a simple idea: fewer ingredients, better ingredients, real results.
          </p>
          <Link to="/about" className="inline-block text-xs uppercase tracking-widest border-b border-black pb-1 hover:text-brand-gold hover:border-brand-gold transition-colors">
            Read Our Story →
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
