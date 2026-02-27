import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { products, categories, getCategoryBySlug } from "@/data/products";
import { getCategoryImage } from "@/data/categoryImages";
import ProductCard from "@/components/ProductCard";
import { Search, SlidersHorizontal, X } from "lucide-react";

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get("category") || "";
  const [search, setSearch] = useState("");
  const [spiceFilter, setSpiceFilter] = useState("");
  const [showFilters, setShowFilters] = useState(false);

  const activeCat = activeCategory ? getCategoryBySlug(activeCategory) : null;

  const filtered = useMemo(() => {
    return products.filter(p => {
      if (activeCategory && p.categorySlug !== activeCategory) return false;
      if (spiceFilter && p.spiceLevel !== spiceFilter) return false;
      if (search && !p.name.toLowerCase().includes(search.toLowerCase()) && !p.description.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    });
  }, [activeCategory, spiceFilter, search]);

  const setCategory = (slug: string) => {
    if (slug) setSearchParams({ category: slug });
    else setSearchParams({});
  };

  const heroImg = activeCategory ? getCategoryImage(activeCategory) : getCategoryImage("traditional-masalas");

  return (
    <div>
      {/* Hero Banner */}
      <section className="relative h-64 md:h-80 flex items-center justify-center">
        <img src={heroImg} alt="Products" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 hero-overlay" />
        <div className="relative z-10 text-center pt-16">
          <h1 className="font-display text-3xl md:text-5xl font-bold text-primary-foreground mb-2">
            {activeCat ? activeCat.name : "Our Products"}
          </h1>
          <p className="text-primary-foreground/60 text-sm max-w-md mx-auto">
            {activeCat ? activeCat.description : "Premium pastes, masalas & spice powders crafted with wood-pressed oil"}
          </p>
        </div>
      </section>

      <section className="py-8 md:py-12">
        <div className="container">
          {/* Top bar */}
          <div className="flex items-center gap-3 mb-8">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={e => setSearch(e.target.value)}
                className="w-full pl-11 pr-4 py-3 rounded-full border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 transition-shadow"
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden p-3 rounded-full border border-border bg-card hover:bg-muted transition-colors"
            >
              <SlidersHorizontal className="w-4 h-4" />
            </button>
            <p className="hidden md:block text-sm text-muted-foreground ml-auto">{filtered.length} product{filtered.length !== 1 ? "s" : ""}</p>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar */}
            <aside className={`lg:w-60 shrink-0 space-y-6 ${showFilters ? "block" : "hidden lg:block"}`}>
              <div>
                <h3 className="font-display font-bold text-xs uppercase tracking-wider text-muted-foreground mb-3">Categories</h3>
                <div className="space-y-0.5">
                  <button
                    onClick={() => setCategory("")}
                    className={`w-full text-left text-sm px-4 py-2.5 rounded-xl transition-all font-medium ${!activeCategory ? "bg-primary text-primary-foreground shadow-md shadow-primary/20" : "hover:bg-muted text-muted-foreground"}`}
                  >
                    All Products
                  </button>
                  {categories.map(cat => (
                    <button
                      key={cat.slug}
                      onClick={() => setCategory(cat.slug)}
                      className={`w-full text-left text-sm px-4 py-2.5 rounded-xl transition-all font-medium ${activeCategory === cat.slug ? "bg-primary text-primary-foreground shadow-md shadow-primary/20" : "hover:bg-muted text-muted-foreground"}`}
                    >
                      {cat.icon} {cat.name}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-display font-bold text-xs uppercase tracking-wider text-muted-foreground mb-3">Spice Level</h3>
                <div className="flex flex-wrap gap-2">
                  {[
                    { value: "", label: "All" },
                    { value: "mild", label: "🟢 Mild" },
                    { value: "medium", label: "🟡 Medium" },
                    { value: "hot", label: "🔴 Hot" },
                  ].map(level => (
                    <button
                      key={level.value}
                      onClick={() => setSpiceFilter(level.value)}
                      className={`text-xs font-medium px-3.5 py-2 rounded-full border transition-all ${spiceFilter === level.value ? "bg-primary text-primary-foreground border-primary shadow-md shadow-primary/20" : "border-border hover:border-primary/30 text-muted-foreground"}`}
                    >
                      {level.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Active filters */}
              {(activeCategory || spiceFilter) && (
                <button
                  onClick={() => { setCategory(""); setSpiceFilter(""); }}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-accent hover:text-accent/80 transition-colors"
                >
                  <X className="w-3 h-3" /> Clear all filters
                </button>
              )}
            </aside>

            {/* Grid */}
            <div className="flex-1">
              <p className="md:hidden text-sm text-muted-foreground mb-4">{filtered.length} product{filtered.length !== 1 ? "s" : ""}</p>
              {filtered.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                  {filtered.map(p => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-20 text-muted-foreground">
                  <span className="text-5xl block mb-4">🔍</span>
                  <p className="text-lg font-display font-semibold mb-2">No products found</p>
                  <p className="text-sm">Try adjusting your filters or search query</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Products;
