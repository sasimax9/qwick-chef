import { useState } from "react";
import { MessageCircle, Mail } from "lucide-react";

const businessTypes = ["Hotel", "Catering", "Restaurant", "Store", "Distributor", "Other"];

const BulkOrders = () => {
  const [form, setForm] = useState({ name: "", phone: "", city: "", businessType: "", requirements: "" });

  const whatsappMsg = encodeURIComponent(
    `Bulk Order Enquiry\nName: ${form.name}\nPhone: ${form.phone}\nCity: ${form.city}\nBusiness: ${form.businessType}\nRequirements: ${form.requirements}`
  );

  return (
    <div>
      <section className="bg-secondary py-12">
        <div className="container text-center">
          <h1 className="font-display text-3xl md:text-4xl font-bold text-secondary-foreground">Bulk Orders</h1>
          <p className="text-secondary-foreground/70 mt-2">Business enquiries & distribution partnerships</p>
        </div>
      </section>

      <section className="py-16">
        <div className="container max-w-2xl">
          <div className="bg-warm rounded-xl p-6 mb-8 text-center">
            <p className="text-sm text-warm-foreground font-medium">🏢 We support bulk supply and distribution enquiries for hotels, restaurants, caterers, and retail stores.</p>
          </div>

          <form className="space-y-4" onSubmit={e => e.preventDefault()}>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium block mb-1">Name *</label>
                <input type="text" required value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="w-full px-4 py-2.5 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" />
              </div>
              <div>
                <label className="text-sm font-medium block mb-1">Phone *</label>
                <input type="tel" required value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} className="w-full px-4 py-2.5 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" />
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium block mb-1">City *</label>
                <input type="text" required value={form.city} onChange={e => setForm({...form, city: e.target.value})} className="w-full px-4 py-2.5 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-primary/30" />
              </div>
              <div>
                <label className="text-sm font-medium block mb-1">Business Type</label>
                <select value={form.businessType} onChange={e => setForm({...form, businessType: e.target.value})} className="w-full px-4 py-2.5 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-primary/30">
                  <option value="">Select type</option>
                  {businessTypes.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
            </div>
            <div>
              <label className="text-sm font-medium block mb-1">Requirements</label>
              <textarea rows={4} value={form.requirements} onChange={e => setForm({...form, requirements: e.target.value})} placeholder="Tell us about your requirements, quantities, etc." className="w-full px-4 py-2.5 rounded-lg border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none" />
            </div>
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a href={`https://wa.me/?text=${whatsappMsg}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-leaf text-accent-foreground font-semibold rounded-lg hover:opacity-90 transition-opacity flex-1">
                <MessageCircle className="w-4 h-4" /> WhatsApp Now
              </a>
              <a href={`mailto:hello@qwickchef.com?subject=${encodeURIComponent("Bulk Order Enquiry")}`} className="inline-flex items-center justify-center gap-2 px-6 py-3 border-2 border-border font-semibold rounded-lg hover:bg-muted transition-colors flex-1">
                <Mail className="w-4 h-4" /> Email Us
              </a>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
};

export default BulkOrders;
