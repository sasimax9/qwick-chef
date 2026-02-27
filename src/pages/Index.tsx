import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-spices.jpg";
import { Droplets, Leaf, Timer, ShieldCheck, ArrowRight } from "lucide-react";
import { categories, getBestSellers } from "@/data/products";
import { getCategoryImage } from "@/data/categoryImages";
import ProductCard from "@/components/ProductCard";

const highlights = [
  { icon: Droplets, title: "Wood-Pressed Oil", desc: "Traditional extraction for pure, authentic flavor in every paste" },
  { icon: Leaf, title: "Small-Batch Craft", desc: "Handcrafted in small batches for unmatched consistency" },
  { icon: ShieldCheck, title: "100% Natural", desc: "No artificial flavors, colors, or preservatives" },
  { icon: Timer, title: "Quick & Easy", desc: "Chef-style dishes in under 30 minutes" },
];

const testimonials = [
  { name: "Priya S.", location: "Chennai", text: "The Ambur Biryani Paste is a game-changer! My family couldn't believe it was homemade.", rating: 5 },
  { name: "Rajesh K.", location: "Bangalore", text: "We use Qwick Chef products in our restaurant. The consistency and quality is unmatched.", rating: 5 },
  { name: "Meena R.", location: "Mumbai", text: "The Ghee Roast Masala Paste brought me back to my grandmother's kitchen. Absolutely authentic!", rating: 5 },
];

const Index = () => {
  const bestSellers = getBestSellers();

  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center">
        <img src={heroImage} alt="Premium Indian spices and masalas" className="absolute inset-0 w-full h-full object-cover" loading="eager" />
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative z-10 container text-center px-4 py-32">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary-foreground/20 bg-primary-foreground/5 backdrop-blur-sm mb-6 animate-fade-in">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-xs font-medium text-primary-foreground/80 tracking-wider uppercase">Premium Spice Brand</span>
          </div>
          <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold text-primary-foreground mb-6 animate-fade-in leading-[0.9]">
            Qwick<br />
            <span className="text-primary">Chef</span>
          </h1>
          <p className="font-display text-lg md:text-xl text-primary-foreground/80 mb-3 animate-fade-in max-w-lg mx-auto" style={{ animationDelay: "0.1s" }}>
            Authentic Pastes & Masalas in Wood-Pressed Oil
          </p>
          <p className="text-sm text-primary-foreground/50 max-w-md mx-auto mb-10 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            Biryani pastes · Heirloom masala pastes · Traditional masalas · Marinades · Spice powders · International pastes
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in" style={{ animationDelay: "0.3s" }}>
            <Link to="/products" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-full hover:shadow-xl hover:shadow-primary/30 transition-all duration-300 text-sm">
              Shop Products <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/bulk-orders" className="inline-flex items-center justify-center px-8 py-4 border border-primary-foreground/25 text-primary-foreground font-semibold rounded-full hover:bg-primary-foreground/10 transition-all duration-300 backdrop-blur-sm text-sm">
              Contact / Bulk Orders
            </Link>
          </div>
        </div>
        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-primary-foreground/30 flex items-start justify-center p-1.5">
            <div className="w-1.5 h-2.5 rounded-full bg-primary-foreground/50" />
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-20 bg-warm relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
        <div className="container">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
            {highlights.map((h, i) => (
              <div key={i} className="text-center p-6 md:p-8 bg-card rounded-2xl border border-border card-hover group">
                <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <h.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-display font-bold text-sm md:text-base mb-2">{h.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">{h.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20">
        <div className="container">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-2 block">Explore</span>
            <h2 className="font-display text-3xl md:text-5xl font-bold mb-3">Our Categories</h2>
            <p className="text-muted-foreground max-w-md mx-auto">From regional biryanis to international curries — discover flavors for every occasion</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
            {categories.map(cat => (
              <Link
                key={cat.slug}
                to={`/products?category=${cat.slug}`}
                className="group relative rounded-2xl overflow-hidden aspect-[3/4] md:aspect-square"
              >
                <img
                  src={getCategoryImage(cat.slug)}
                  alt={cat.name}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4 md:p-5">
                  <span className="text-2xl block mb-1">{cat.icon}</span>
                  <h3 className="font-display font-bold text-sm md:text-base text-primary-foreground mb-1">{cat.name}</h3>
                  <p className="text-[11px] text-primary-foreground/60 line-clamp-2 leading-relaxed">{cat.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-20 bg-warm">
        <div className="container">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-2 block">Popular Picks</span>
              <h2 className="font-display text-3xl md:text-5xl font-bold">Best Sellers</h2>
            </div>
            <Link to="/products" className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:gap-3 transition-all">
              View All Products <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {bestSellers.slice(0, 6).map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="container">
          <div className="text-center mb-12">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-2 block">Testimonials</span>
            <h2 className="font-display text-3xl md:text-5xl font-bold">What Our Customers Say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="p-8 bg-card rounded-2xl border border-border relative">
                <span className="absolute top-4 right-6 text-6xl font-display text-primary/10 leading-none">"</span>
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <span key={j} className="text-turmeric text-lg">★</span>
                  ))}
                </div>
                <p className="text-sm text-muted-foreground mb-6 leading-relaxed italic">"{t.text}"</p>
                <div>
                  <p className="font-display font-bold text-sm">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-secondary">
        <div className="container text-center">
          <h2 className="font-display text-2xl md:text-4xl font-bold text-secondary-foreground mb-4">Ready to Cook Something Amazing?</h2>
          <p className="text-secondary-foreground/60 mb-8 max-w-md mx-auto">Explore our full range of premium pastes, masalas, and spice powders.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/products" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-semibold rounded-full hover:shadow-xl hover:shadow-primary/30 transition-all text-sm">
              Browse Products <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/bulk-orders" className="inline-flex items-center justify-center px-8 py-4 border border-secondary-foreground/20 text-secondary-foreground font-semibold rounded-full hover:bg-secondary-foreground/5 transition-all text-sm">
              Business Enquiry
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
