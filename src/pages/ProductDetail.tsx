import { useParams, Link } from "react-router-dom";
import { getProductById, getCategoryBySlug } from "@/data/products";
import { getCategoryImage } from "@/data/categoryImages";
import { ArrowLeft, Flame, MessageCircle, Mail, Package } from "lucide-react";

const ProductDetail = () => {
  const { id } = useParams<{ id: string }>();
  const product = getProductById(id || "");

  if (!product) {
    return (
      <div className="container py-32 text-center">
        <span className="text-6xl block mb-4">🔍</span>
        <h1 className="font-display text-2xl font-bold mb-4">Product Not Found</h1>
        <Link to="/products" className="text-primary hover:underline font-medium">← Back to Products</Link>
      </div>
    );
  }

  const category = getCategoryBySlug(product.categorySlug);
  const image = getCategoryImage(product.categorySlug);
  const whatsappMsg = encodeURIComponent(`Hi! I'd like to enquire about ${product.name}.`);
  const emailSubject = encodeURIComponent(`Enquiry: ${product.name}`);

  return (
    <div className="pt-24 pb-16">
      <div className="container max-w-5xl">
        <Link to="/products" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-8 font-medium">
          <ArrowLeft className="w-4 h-4" /> Back to Products
        </Link>

        <div className="grid md:grid-cols-2 gap-10 lg:gap-14">
          {/* Image */}
          <div className="relative">
            <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl shadow-foreground/10">
              <img src={image} alt={product.name} className="w-full h-full object-cover" />
            </div>
            {product.isBestSeller && (
              <span className="absolute top-4 left-4 bg-primary text-primary-foreground text-xs font-bold px-4 py-1.5 rounded-full shadow-lg uppercase tracking-wider">
                ★ Best Seller
              </span>
            )}
          </div>

          {/* Details */}
          <div className="space-y-6">
            {category && (
              <Link to={`/products?category=${category.slug}`} className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary bg-primary/10 px-3 py-1.5 rounded-full hover:bg-primary/20 transition-colors">
                {category.icon} {category.name}
              </Link>
            )}
            <h1 className="font-display text-2xl md:text-4xl font-bold leading-tight">{product.name}</h1>
            <p className="text-muted-foreground leading-relaxed">{product.description}</p>

            <div className="flex items-center gap-2.5 flex-wrap">
              <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-1.5 rounded-full border ${
                product.spiceLevel === "mild" ? "bg-leaf/10 text-leaf border-leaf/20" :
                product.spiceLevel === "medium" ? "bg-primary/10 text-primary border-primary/20" :
                "bg-accent/10 text-accent border-accent/20"
              }`}>
                <Flame className="w-3.5 h-3.5" /> {product.spiceLevel.charAt(0).toUpperCase() + product.spiceLevel.slice(1)}
              </span>
              {product.bestFor.map(b => (
                <span key={b} className="text-xs font-medium bg-muted text-muted-foreground px-3 py-1.5 rounded-full">Best for {b}</span>
              ))}
            </div>

            {product.howToUse && (
              <div className="bg-warm rounded-2xl p-6">
                <h3 className="font-display font-bold text-sm mb-4 flex items-center gap-2">
                  <Package className="w-4 h-4 text-primary" /> How to Use
                </h3>
                <ol className="space-y-3">
                  {product.howToUse.map((step, i) => (
                    <li key={i} className="text-sm text-muted-foreground flex gap-3">
                      <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-bold flex items-center justify-center shrink-0">{i + 1}</span>
                      <span className="pt-0.5">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {product.storage && (
              <div className="border-l-2 border-primary/30 pl-4">
                <h3 className="font-display font-bold text-sm mb-1">Storage</h3>
                <p className="text-sm text-muted-foreground">{product.storage}</p>
              </div>
            )}

            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <a
                href={`https://wa.me/?text=${whatsappMsg}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-leaf text-accent-foreground font-semibold rounded-full hover:shadow-lg hover:shadow-leaf/25 transition-all text-sm"
              >
                <MessageCircle className="w-4 h-4" /> WhatsApp Enquiry
              </a>
              <a
                href={`mailto:hello@qwickchef.com?subject=${emailSubject}`}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 border-2 border-border font-semibold rounded-full hover:bg-muted transition-all text-sm"
              >
                <Mail className="w-4 h-4" /> Email Enquiry
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
