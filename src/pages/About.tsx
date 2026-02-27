import aboutImage from "@/assets/about-hero.jpg";

const About = () => (
  <div>
    {/* Hero */}
    <section className="relative h-64 md:h-80 flex items-center justify-center">
      <img src={aboutImage} alt="Traditional Indian cooking" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 hero-overlay" />
      <div className="relative z-10 text-center">
        <h1 className="font-display text-4xl md:text-5xl font-bold text-primary-foreground">About Qwick Chef</h1>
      </div>
    </section>

    <section className="py-16">
      <div className="container max-w-3xl space-y-12">
        <div>
          <h2 className="font-display text-2xl font-bold mb-4">Our Story</h2>
          <p className="text-muted-foreground leading-relaxed">
            Qwick Chef was born from a passion for authentic Indian flavors. We believe that everyone deserves chef-quality meals at home, without spending hours in the kitchen. Our team of culinary experts has curated traditional recipes from across India's diverse regions — from the fiery Chettinad kitchens of Tamil Nadu to the rich Nawabi biryanis of Arcot — and crafted them into convenient, ready-to-use pastes and masalas.
          </p>
        </div>

        <div>
          <h2 className="font-display text-2xl font-bold mb-4">Quality Promise</h2>
          <p className="text-muted-foreground leading-relaxed">
            Every Qwick Chef product is made with hand-picked spices, sourced directly from farms across India. We use only wood-pressed oils — never refined — to preserve the natural goodness and authentic taste. Our small-batch production ensures consistent quality in every jar.
          </p>
        </div>

        <div className="bg-warm rounded-xl p-8">
          <h2 className="font-display text-2xl font-bold mb-4">Why Wood-Pressed Oil?</h2>
          <div className="space-y-3 text-muted-foreground">
            <p>Wood-pressed (cold-pressed) oil is extracted using traditional wooden ghani methods, without heat or chemicals. This preserves:</p>
            <ul className="list-disc list-inside space-y-2">
              <li><strong>Natural nutrients</strong> — vitamins, antioxidants, and essential fatty acids remain intact</li>
              <li><strong>Authentic flavor</strong> — the oil carries a rich, natural aroma that enhances every dish</li>
              <li><strong>Purity</strong> — no hexane, no bleaching, no deodorizing — just pure oil</li>
              <li><strong>Tradition</strong> — the same method used by generations of Indian families</li>
            </ul>
          </div>
        </div>

        <div>
          <h2 className="font-display text-2xl font-bold mb-4">Sourcing</h2>
          <p className="text-muted-foreground leading-relaxed">
            Our spices come from the finest growing regions: Kashmiri chillies from the valleys of Kashmir, pepper from the hills of Wayanad, turmeric from Erode, and coriander from Rajasthan. We work directly with farmers to ensure fair prices and premium quality.
          </p>
        </div>
      </div>
    </section>
  </div>
);

export default About;
