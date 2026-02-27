import { Link } from "react-router-dom";
import type { Product } from "@/data/products";
import { Flame } from "lucide-react";
import { getCategoryImage } from "@/data/categoryImages";

const spiceBadge = (level: string) => {
  const map = {
    mild: "bg-leaf/15 text-leaf border-leaf/20",
    medium: "bg-primary/15 text-primary border-primary/20",
    hot: "bg-accent/15 text-accent border-accent/20",
  };
  return map[level as keyof typeof map] || map.mild;
};

const ProductCard = ({ product }: { product: Product }) => {
  const image = getCategoryImage(product.categorySlug);

  return (
    <Link to={`/products/${product.id}`} className="group block">
      <div className="bg-card rounded-2xl border border-border overflow-hidden card-hover shadow-sm">
        <div className="aspect-[4/3] relative overflow-hidden">
          <img
            src={image}
            alt={product.name}
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent" />
          {product.isBestSeller && (
            <span className="absolute top-3 left-3 bg-primary text-primary-foreground text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
              ★ Best Seller
            </span>
          )}
          <div className="absolute bottom-3 left-3 right-3">
            <span className={`inline-flex items-center gap-1 text-[10px] font-semibold px-2.5 py-1 rounded-full border backdrop-blur-sm bg-card/80 ${spiceBadge(product.spiceLevel)}`}>
              <Flame className="w-3 h-3" />
              {product.spiceLevel.charAt(0).toUpperCase() + product.spiceLevel.slice(1)}
            </span>
          </div>
        </div>
        <div className="p-5 space-y-2.5">
          <h3 className="font-display font-semibold text-sm leading-tight group-hover:text-primary transition-colors duration-300">
            {product.name}
          </h3>
          <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">{product.description}</p>
          <div className="flex items-center gap-1.5 flex-wrap pt-1">
            {product.bestFor.slice(0, 3).map(b => (
              <span key={b} className="text-[10px] font-medium bg-muted text-muted-foreground px-2.5 py-1 rounded-full">{b}</span>
            ))}
          </div>
          <div className="pt-2 flex items-center justify-between">
            <span className="text-xs font-semibold text-primary group-hover:translate-x-1 transition-transform duration-300 inline-flex items-center gap-1">
              View Details <span className="text-sm">→</span>
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
