import React from 'react';

const About: React.FC = () => {
  return (
    <div className="pb-20">
      {/* Header */}
      <section className="bg-brand-offwhite py-32 px-6 border-b border-[#e5e5e5]">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h1 className="text-5xl md:text-7xl font-serif font-light italic text-brand-gold">Our Story</h1>
          <p className="text-xl uppercase tracking-[0.2em] font-light">Skincare, simplified.</p>
        </div>
      </section>

      {/* Philosophy */}
      <section className="max-w-3xl mx-auto px-6 py-24 space-y-12">
        <div className="space-y-6">
          <h2 className="text-3xl font-serif font-light uppercase tracking-widest text-[#2d2d2d]">We built Glow With Ease because skincare had gotten too complicated.</h2>
          <p className="text-[#5a5a5a] text-lg leading-relaxed">
            We were tired of the 10-step routines, the expensive sets that didn't work together, and the jargon that required a chemistry degree to understand.
          </p>
          <p className="text-[#5a5a5a] text-lg leading-relaxed">
            Beautiful skin shouldn't be a chore. It should be a ritual—something you look forward to, but that doesn't take up your whole morning.
          </p>
        </div>

        <div className="aspect-video bg-brand-cream relative flex items-center justify-center italic text-brand-rose/40 tracking-widest uppercase overflow-hidden shadow-lg">
           [The Founders / Laboratory Imagery]
        </div>

        <div className="space-y-6">
          <h2 className="text-2xl font-serif font-light uppercase tracking-widest">Fewer ingredients, better ingredients, real results.</h2>
          <p className="text-[#5a5a5a] text-lg leading-relaxed">
            Every Glow With Ease product is formulated with a "multi-tasking first" mindset. Why use three bottles when one can do the job better? 
          </p>
          <p className="text-[#5a5a5a] text-lg leading-relaxed">
            We focus on proven actives like Vitamin C, Niacinamide, and Peptides, paired with deeply hydrating natural bases like Squalane and Ceramides. No synthetic fragrance. No alcohol. No fluff.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="bg-brand-cream/50 py-24 px-6 border-y border-[#e5e5e5]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="space-y-4">
            <h3 className="text-brand-terracotta uppercase tracking-widest text-xs font-bold">01. Transparency</h3>
            <p className="text-sm text-[#5a5a5a] leading-relaxed">
              We list every single ingredient on the front of the bottle. If it's in there, it's there for a reason.
            </p>
          </div>
          <div className="space-y-4">
            <h3 className="text-brand-terracotta uppercase tracking-widest text-xs font-bold">02. Sustainability</h3>
            <p className="text-sm text-[#5a5a5a] leading-relaxed">
              Our packaging is designed to look beautiful on your shelf and be kind to the planet. Glass bottles and minimal plastic, always.
            </p>
          </div>
          <div className="space-y-4">
            <h3 className="text-brand-terracotta uppercase tracking-widest text-xs font-bold">03. Efficiency</h3>
            <p className="text-sm text-[#5a5a5a] leading-relaxed">
              We value your time. Our products absorb in seconds and work in days. No waiting around for your routine to dry.
            </p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="max-w-7xl mx-auto px-6 py-32 text-center space-y-8">
        <h2 className="text-3xl font-serif font-light uppercase tracking-widest">Questions? We're here.</h2>
        <p className="text-[#5a5a5a]">Reach out to us at hello@glowwithease.com</p>
        <button className="bg-[#2d2d2d] text-white px-10 py-4 uppercase tracking-widest text-sm hover:bg-brand-taupe transition-colors">
          Contact Support
        </button>
      </section>
    </div>
  );
};

export default About;
