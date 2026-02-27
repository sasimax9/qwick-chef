import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  { q: "What is wood-pressed oil?", a: "Wood-pressed (cold-pressed) oil is extracted using traditional wooden ghani or kolhu methods, without heat or chemicals. This preserves all natural nutrients, flavors, and aroma, making it healthier and tastier than refined oils." },
  { q: "What is the shelf life of Qwick Chef products?", a: "Our pastes have a shelf life of 6-9 months when stored in a cool, dry place. Once opened, refrigerate and use within 30 days. Dry masalas and spice powders last 12-18 months when stored properly." },
  { q: "How do I use the biryani pastes?", a: "Simply marinate your protein (chicken/mutton) with 2-3 tablespoons of paste per 500g, add to par-boiled rice, and dum cook. Each pack comes with detailed instructions. No additional spices needed!" },
  { q: "Are Qwick Chef products vegetarian-friendly?", a: "Yes! All our pastes and masalas are 100% vegetarian. They work wonderfully with paneer, vegetables, soy chunks, and more. Check the 'Best For' tags on each product for pairing suggestions." },
  { q: "What spice levels do you offer?", a: "We offer three spice levels — Mild (great for kids and those who prefer subtle flavors), Medium (balanced heat), and Hot (for spice lovers). Each product is clearly labeled with its spice level." },
  { q: "Do you offer bulk/wholesale pricing?", a: "Yes! We supply to hotels, restaurants, caterers, and retail stores across India. Visit our Bulk Orders page or WhatsApp us for custom pricing and distribution enquiries." },
  { q: "Are there any artificial flavors or preservatives?", a: "No. Qwick Chef products are made with 100% natural ingredients. We use no artificial flavors, colors, or chemical preservatives. Our wood-pressed oil base itself acts as a natural preservative." },
  { q: "Do you ship across India?", a: "Yes, we ship pan-India. Delivery typically takes 3-7 business days depending on your location. For bulk orders, we also arrange direct logistics." },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div>
      <section className="bg-secondary py-12">
        <div className="container text-center">
          <h1 className="font-display text-3xl md:text-4xl font-bold text-secondary-foreground">Frequently Asked Questions</h1>
          <p className="text-secondary-foreground/70 mt-2">Everything you need to know about Qwick Chef</p>
        </div>
      </section>

      <section className="py-16">
        <div className="container max-w-3xl">
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className="border border-border rounded-lg overflow-hidden">
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left hover:bg-muted/50 transition-colors"
                >
                  <span className="font-display font-semibold text-sm pr-4">{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 text-muted-foreground shrink-0 transition-transform ${openIndex === i ? "rotate-180" : ""}`} />
                </button>
                {openIndex === i && (
                  <div className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed animate-fade-in">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;
