import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useStore } from '../StoreContext';

const Product: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { addToCart } = useStore();
  const [purchaseType, setPurchaseType] = useState<'one-time' | 'subscribe'>('one-time');

  // Simplified product data based on provided copy
  const productData: Record<string, any> = {
    'daily-glow': {
      id: 'daily-glow',
      name: 'The Daily Glow',
      tagline: 'Serum-strength ingredients. Moisturizer-level hydration.',
      price: 48,
      subscriptionPrice: 40.80,
      description: 'The Daily Glow is a serum and moisturizer in one — because your morning shouldn\'t need six bottles. Vitamin C to brighten. Niacinamide to calm. Peptides to firm. All in a single, velvety step.',
      howToUse: 'Apply to clean skin morning and night. That\'s it. No serum needed underneath. No extra steps. One product, done.',
      results: [
        { time: 'Day 7', effect: 'Brighter, more rested-looking skin.' },
        { time: 'Week 2', effect: 'Fine lines softened. Texture smoother.' },
        { time: 'Week 4', effect: 'Dark marks visibly faded. Skin tone more even.' },
      ],
      ingredients: 'Water, Ascorbyl Tetraisopalmitate (Vitamin C), Niacinamide, Squalane, Ceramide NP, Ceramide AP, Ceramide EOP, Palmitoyl Tripeptide-1, Palmitoyl Tetrapeptide-7, Glycerin, Propanediol, Sodium Hyaluronate, Aloe Barbadensis Leaf Juice, Panthenol, Tocopherol (Vitamin E), Bergamot Fruit Oil, Caprylic/Capric Triglyceride, Xanthan Gum, Ethylhexylglycerin, Phenoxyethanol.'
    },
    'cream-finish': {
      id: 'cream-finish',
      name: 'Cream Finish Moisturizer',
      tagline: 'For nights when you want extra hydration.',
      price: 36,
      subscriptionPrice: 30.60,
      description: 'A richer, cushiony moisturizer designed for nighttime recovery or for skin that needs an extra layer of comfort.',
      howToUse: 'Apply as the final step in your evening routine, or layer over The Daily Glow for maximum hydration.',
      results: [],
      ingredients: 'Water, Shea Butter, Glycerin, Squalane, Ceramides...'
    },
    'complete-ritual': {
      id: 'complete-ritual',
      name: 'The Complete Ritual',
      tagline: 'Your 2-in-1 for daytime. A richer moisturizer for nighttime.',
      price: 71,
      subscriptionPrice: 60.35,
      description: 'The ultimate simplicity. Total control over your skin\'s hydration levels, day and night.',
      howToUse: 'Morning: Apply The Daily Glow. Evening: Apply The Daily Glow followed by Cream Finish Moisturizer.',
      results: [],
      ingredients: 'See individual products.'
    }
  };

  const product = productData[id || 'daily-glow'] || productData['daily-glow'];

  const handleAdd = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: purchaseType === 'subscribe' ? product.subscriptionPrice : product.price,
      quantity: 1,
      isSubscription: purchaseType === 'subscribe'
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-20 lg:py-32">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
        {/* Product Images */}
        <div className="space-y-4 sticky top-32">
          <div className="aspect-[3/4] bg-brand-offwhite flex items-center justify-center italic text-brand-rose/30 uppercase tracking-widest overflow-hidden group">
             <div className="group-hover:scale-105 transition-transform duration-1000">[Main Product Shot]</div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div className="aspect-square bg-brand-offwhite/50 border border-[#e5e5e5] hover:border-brand-gold cursor-pointer transition-colors"></div>
            <div className="aspect-square bg-brand-offwhite/50 border border-[#e5e5e5] hover:border-brand-gold cursor-pointer transition-colors"></div>
            <div className="aspect-square bg-brand-offwhite/50 border border-[#e5e5e5] hover:border-brand-gold cursor-pointer transition-colors"></div>
          </div>
        </div>

        {/* Product Info */}
        <div className="space-y-12">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-5xl font-serif font-light uppercase tracking-widest">{product.name}</h1>
            <p className="text-xl text-brand-taupe italic font-light font-serif">{product.tagline}</p>
            <p className="text-2xl font-light">${product.price.toFixed(2)}</p>
          </div>

          <div className="space-y-6">
            <p className="text-[#5a5a5a] leading-relaxed text-lg">
              {product.description}
            </p>
            
            {/* Purchase Options */}
            <div className="p-6 border border-[#e5e5e5] rounded-sm space-y-4 bg-white/50">
              <label 
                className={`flex items-center justify-between p-4 cursor-pointer border rounded-sm transition-all ${purchaseType === 'one-time' ? 'border-[#2d2d2d] bg-[#2d2d2d]/5' : 'border-[#e5e5e5] hover:border-[#2d2d2d]/30'}`}
                onClick={() => setPurchaseType('one-time')}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${purchaseType === 'one-time' ? 'border-[#2d2d2d]' : 'border-[#ccc]'}`}>
                    {purchaseType === 'one-time' && <div className="w-2 h-2 rounded-full bg-[#2d2d2d]"></div>}
                  </div>
                  <span className="text-xs uppercase tracking-widest font-medium">One-time purchase</span>
                </div>
                <span className="text-sm font-medium">${product.price.toFixed(2)}</span>
              </label>

              <label 
                className={`flex items-center justify-between p-4 cursor-pointer border rounded-sm transition-all ${purchaseType === 'subscribe' ? 'border-brand-terracotta bg-brand-terracotta/5' : 'border-[#e5e5e5] hover:border-brand-terracotta/30'}`}
                onClick={() => setPurchaseType('subscribe')}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${purchaseType === 'subscribe' ? 'border-brand-terracotta' : 'border-[#ccc]'}`}>
                    {purchaseType === 'subscribe' && <div className="w-2 h-2 rounded-full bg-brand-terracotta"></div>}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs uppercase tracking-widest font-medium">Subscribe & Save (15%)</span>
                    <span className="text-[10px] text-brand-terracotta uppercase tracking-widest mt-1">Free shipping included</span>
                  </div>
                </div>
                <span className="text-sm font-medium text-brand-terracotta">${product.subscriptionPrice.toFixed(2)}</span>
              </label>
              
              <button 
                onClick={handleAdd}
                className="w-full bg-[#2d2d2d] text-white py-5 uppercase tracking-widest text-sm font-bold hover:bg-brand-taupe transition-colors"
              >
                Add to Cart — ${purchaseType === 'subscribe' ? product.subscriptionPrice.toFixed(2) : product.price.toFixed(2)}
              </button>
            </div>
          </div>

          {/* Details Accodion Style */}
          <div className="divide-y divide-[#e5e5e5] border-y border-[#e5e5e5]">
            <details className="group py-6" open>
              <summary className="list-none flex justify-between items-center cursor-pointer uppercase tracking-[0.2em] text-xs font-bold">
                How to Use
                <span className="group-open:rotate-180 transition-transform">↓</span>
              </summary>
              <div className="pt-6 text-sm text-[#5a5a5a] leading-relaxed">
                {product.howToUse}
              </div>
            </details>
            
            {product.results.length > 0 && (
              <details className="group py-6">
                <summary className="list-none flex justify-between items-center cursor-pointer uppercase tracking-[0.2em] text-xs font-bold">
                  Visible Results
                  <span className="group-open:rotate-180 transition-transform">↓</span>
                </summary>
                <div className="pt-6 space-y-4">
                  {product.results.map((r: any) => (
                    <div key={r.time} className="flex gap-4">
                      <span className="font-bold text-xs uppercase tracking-widest text-brand-gold min-w-[60px]">{r.time}</span>
                      <p className="text-sm text-[#5a5a5a]">{r.effect}</p>
                    </div>
                  ))}
                </div>
              </details>
            )}

            <details className="group py-6">
              <summary className="list-none flex justify-between items-center cursor-pointer uppercase tracking-[0.2em] text-xs font-bold">
                Ingredients
                <span className="group-open:rotate-180 transition-transform">↓</span>
              </summary>
              <div className="pt-6 text-[10px] uppercase tracking-widest text-[#8a8a8a] leading-loose">
                {product.ingredients}
              </div>
            </details>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Product;
