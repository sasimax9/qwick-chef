import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/products", label: "Products" },
  { to: "/contact", label: "Contact" },
  { to: "/bulk-orders", label: "Bulk Orders" },
  { to: "/faq", label: "FAQ" },
];

const Layout = ({ children }: { children: React.ReactNode }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const headerBg = scrolled || !isHome
    ? "bg-secondary/98 backdrop-blur-xl shadow-lg"
    : "bg-transparent";

  const textColor = scrolled || !isHome ? "text-secondary-foreground" : "text-primary-foreground";
  const mutedTextColor = scrolled || !isHome ? "text-secondary-foreground/60" : "text-primary-foreground/70";

  return (
    <div className="min-h-screen flex flex-col">
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${headerBg}`}>
        <div className="container flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center shadow-md group-hover:shadow-lg transition-shadow">
              <span className="text-primary-foreground font-display font-bold text-lg">Q</span>
            </div>
            <div className="flex flex-col">
              <span className={`font-display text-xl font-bold tracking-tight transition-colors ${scrolled || !isHome ? "text-foreground" : "text-primary-foreground"}`}>
                Qwick Chef
              </span>
              <span className={`text-[9px] uppercase tracking-[0.2em] font-medium transition-colors ${mutedTextColor}`}>
                Authentic • Premium
              </span>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map(link => (
              <Link
                key={link.to}
                to={link.to}
                className={`relative px-4 py-2 text-sm font-medium transition-all duration-300 rounded-full ${
                  location.pathname === link.to
                    ? "bg-primary/15 text-primary"
                    : `${mutedTextColor} hover:text-primary`
                }`}
              >
                {link.label}
                {location.pathname === link.to && (
                  <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary" />
                )}
              </Link>
            ))}
            <Link
              to="/products"
              className="ml-3 px-5 py-2 bg-primary text-primary-foreground text-sm font-semibold rounded-full hover:shadow-lg hover:shadow-primary/25 transition-all duration-300"
            >
              Shop Now
            </Link>
          </nav>

          {/* Mobile toggle */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={`lg:hidden p-2.5 rounded-full transition-all ${
              menuOpen ? "bg-accent text-accent-foreground" : `${textColor}`
            }`}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile nav */}
        {menuOpen && (
          <nav className="lg:hidden bg-card/98 backdrop-blur-xl border-t border-border animate-fade-in">
            <div className="container py-4 space-y-1">
              {navLinks.map(link => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMenuOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-xl transition-all ${
                    location.pathname === link.to
                      ? "bg-primary/10 text-primary"
                      : "text-foreground hover:bg-muted"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/products"
                onClick={() => setMenuOpen(false)}
                className="block text-center mt-3 px-5 py-3 bg-primary text-primary-foreground text-sm font-semibold rounded-xl"
              >
                Shop Now
              </Link>
            </div>
          </nav>
        )}
      </header>

      <main className="flex-1">{children}</main>

      <footer className="bg-secondary text-secondary-foreground">
        <div className="container py-16">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
            <div className="md:col-span-1">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                  <span className="text-primary-foreground font-display font-bold text-lg">Q</span>
                </div>
                <span className="font-display text-xl font-bold">Qwick Chef</span>
              </div>
              <p className="text-sm text-secondary-foreground/60 leading-relaxed">
                Authentic pastes & masalas crafted in wood-pressed oil. Chef-style results, right at home.
              </p>
            </div>
            <div>
              <h4 className="font-display font-semibold text-sm uppercase tracking-wider text-primary mb-4">Navigate</h4>
              <div className="space-y-2.5">
                {navLinks.map(link => (
                  <Link key={link.to} to={link.to} className="block text-sm text-secondary-foreground/60 hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-display font-semibold text-sm uppercase tracking-wider text-primary mb-4">Categories</h4>
              <div className="space-y-2.5">
                <Link to="/products?category=biryani-pastes" className="block text-sm text-secondary-foreground/60 hover:text-primary transition-colors">Biryani Pastes</Link>
                <Link to="/products?category=heirloom-masala-pastes" className="block text-sm text-secondary-foreground/60 hover:text-primary transition-colors">Heirloom Masala Pastes</Link>
                <Link to="/products?category=traditional-masalas" className="block text-sm text-secondary-foreground/60 hover:text-primary transition-colors">Traditional Masalas</Link>
                <Link to="/products?category=authentic-marinades" className="block text-sm text-secondary-foreground/60 hover:text-primary transition-colors">Authentic Marinades</Link>
                <Link to="/products?category=international-pastes" className="block text-sm text-secondary-foreground/60 hover:text-primary transition-colors">International Pastes</Link>
              </div>
            </div>
            <div>
              <h4 className="font-display font-semibold text-sm uppercase tracking-wider text-primary mb-4">Get in Touch</h4>
              <div className="space-y-3 text-sm text-secondary-foreground/60">
                <p className="flex items-center gap-2">📞 +91 98765 43210</p>
                <p className="flex items-center gap-2">✉️ hello@qwickchef.com</p>
                <p className="flex items-center gap-2">📍 Chennai, Tamil Nadu</p>
              </div>
              <div className="flex gap-3 mt-5">
                <a href="#" className="w-9 h-9 rounded-full bg-secondary-foreground/10 flex items-center justify-center text-secondary-foreground/50 hover:bg-primary hover:text-primary-foreground transition-all text-xs font-bold">IG</a>
                <a href="#" className="w-9 h-9 rounded-full bg-secondary-foreground/10 flex items-center justify-center text-secondary-foreground/50 hover:bg-primary hover:text-primary-foreground transition-all text-xs font-bold">FB</a>
                <a href="#" className="w-9 h-9 rounded-full bg-secondary-foreground/10 flex items-center justify-center text-secondary-foreground/50 hover:bg-primary hover:text-primary-foreground transition-all text-xs font-bold">YT</a>
              </div>
            </div>
          </div>
          <div className="border-t border-secondary-foreground/10 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-3">
            <p className="text-xs text-secondary-foreground/40">© {new Date().getFullYear()} Qwick Chef. All rights reserved.</p>
            <p className="text-xs text-secondary-foreground/40">Made with ❤️ for authentic Indian flavors</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
