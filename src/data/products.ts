export type SpiceLevel = "mild" | "medium" | "hot";
export type BestFor = "Chicken" | "Mutton" | "Paneer" | "Veg" | "Seafood" | "Egg" | "Rice";

export interface Product {
  id: string;
  name: string;
  category: string;
  categorySlug: string;
  description: string;
  spiceLevel: SpiceLevel;
  tags: string[];
  bestFor: BestFor[];
  howToUse?: string[];
  storage?: string;
  isBestSeller?: boolean;
}

export interface Category {
  name: string;
  slug: string;
  description: string;
  icon: string;
}

export const categories: Category[] = [
  { name: "Biryani Pastes", slug: "biryani-pastes", description: "Authentic wood-pressed oil based biryani pastes for regional biryani styles", icon: "🍚" },
  { name: "Heirloom Masala Pastes", slug: "heirloom-masala-pastes", description: "Traditional family-recipe masala pastes in wood-pressed oil", icon: "🫕" },
  { name: "Traditional Masalas", slug: "traditional-masalas", description: "Time-tested spice blends for classic Indian dishes", icon: "🌶️" },
  { name: "Authentic Marinades", slug: "authentic-marinades", description: "Ready-to-use marinades for grills, fries, and roasts", icon: "🍗" },
  { name: "North Indian Masalas", slug: "north-indian-masalas", description: "Premium North Indian spice blends for rich curries", icon: "🥘" },
  { name: "Premium Spice Powders", slug: "premium-spice-powders", description: "Pure, freshly ground single-origin spice powders", icon: "✨" },
  { name: "International Pastes", slug: "international-pastes", description: "Global curry pastes for world cuisine at home", icon: "🌍" },
];

export const products: Product[] = [
  // Biryani Pastes
  { id: "bp-1", name: "Qwick Chef Vellai Biryani Paste", category: "Biryani Pastes", categorySlug: "biryani-pastes", description: "A fragrant white biryani paste with aromatic whole spices and wood-pressed oil for the classic Vellai biryani experience.", spiceLevel: "mild", tags: ["Biryani"], bestFor: ["Chicken", "Mutton", "Rice"], isBestSeller: true, howToUse: ["Marinate meat with 2 tbsp paste for 30 mins", "Layer with par-boiled rice", "Seal and cook on dum for 25 mins"], storage: "Store in a cool, dry place. Refrigerate after opening." },
  { id: "bp-2", name: "Qwick Chef Ambur Biryani Paste", category: "Biryani Pastes", categorySlug: "biryani-pastes", description: "Inspired by the legendary Ambur Star Biryani, this paste brings the authentic Tamil Nadu biryani flavor home.", spiceLevel: "medium", tags: ["Biryani"], bestFor: ["Chicken", "Mutton", "Rice"], isBestSeller: true, howToUse: ["Mix paste with meat and yogurt", "Cook meat until tender", "Layer with seeraga samba rice and dum cook"], storage: "Store in a cool, dry place. Refrigerate after opening." },
  { id: "bp-3", name: "Qwick Chef Vaniyambadi Biryani Paste", category: "Biryani Pastes", categorySlug: "biryani-pastes", description: "A robust, spicy biryani paste capturing the essence of Vaniyambadi's famed biryani tradition.", spiceLevel: "hot", tags: ["Biryani"], bestFor: ["Chicken", "Mutton", "Rice"] },
  { id: "bp-4", name: "Qwick Chef Dindigul Biryani Paste", category: "Biryani Pastes", categorySlug: "biryani-pastes", description: "Small-grained rice biryani paste with a distinctive peppery kick, true to Dindigul's signature style.", spiceLevel: "hot", tags: ["Biryani"], bestFor: ["Chicken", "Mutton", "Rice"], isBestSeller: true },
  { id: "bp-5", name: "Qwick Chef Donne Biryani Paste", category: "Biryani Pastes", categorySlug: "biryani-pastes", description: "Karnataka's beloved Donne biryani paste with bold spices and wood-pressed oil.", spiceLevel: "medium", tags: ["Biryani"], bestFor: ["Chicken", "Mutton", "Rice"] },
  { id: "bp-6", name: "Qwick Chef Arcot Biriyani Paste", category: "Biryani Pastes", categorySlug: "biryani-pastes", description: "Nawabi-style biryani paste from the Arcot region, rich with aromatic spices and ghee undertones.", spiceLevel: "medium", tags: ["Biryani"], bestFor: ["Chicken", "Mutton", "Rice"] },

  // Heirloom Masala Pastes
  { id: "hm-1", name: "Qwick Chef Chettinad Curry Paste", category: "Heirloom Masala Pastes", categorySlug: "heirloom-masala-pastes", description: "A fiery Chettinad curry paste with freshly ground spices for authentic Chettinad chicken and mutton curries.", spiceLevel: "hot", tags: ["Curry"], bestFor: ["Chicken", "Mutton"], isBestSeller: true },
  { id: "hm-2", name: "Qwick Chef Chettinad Kolambu Paste", category: "Heirloom Masala Pastes", categorySlug: "heirloom-masala-pastes", description: "Traditional kolambu paste for rich, tangy South Indian gravies.", spiceLevel: "medium", tags: ["Curry"], bestFor: ["Chicken", "Mutton", "Veg", "Seafood"] },
  { id: "hm-3", name: "Qwick Chef Pepper Roast Paste", category: "Heirloom Masala Pastes", categorySlug: "heirloom-masala-pastes", description: "Bold black pepper roast paste for spicy dry-roast dishes.", spiceLevel: "hot", tags: ["Roast"], bestFor: ["Chicken", "Mutton"] },
  { id: "hm-4", name: "Qwick Chef Ghee Roast Masala Paste", category: "Heirloom Masala Pastes", categorySlug: "heirloom-masala-pastes", description: "Mangalorean-style ghee roast paste, rich and aromatic with roasted spices.", spiceLevel: "medium", tags: ["Roast"], bestFor: ["Chicken", "Paneer", "Seafood"], isBestSeller: true },
  { id: "hm-5", name: "Qwick Chef Theeyal Roast Paste", category: "Heirloom Masala Pastes", categorySlug: "heirloom-masala-pastes", description: "Kerala-style theeyal paste with roasted coconut and spices.", spiceLevel: "medium", tags: ["Curry", "Roast"], bestFor: ["Chicken", "Veg", "Seafood"] },
  { id: "hm-6", name: "Qwick Chef Garam Masala Paste", category: "Heirloom Masala Pastes", categorySlug: "heirloom-masala-pastes", description: "Aromatic garam masala in a convenient paste form for instant flavor.", spiceLevel: "mild", tags: ["Curry"], bestFor: ["Chicken", "Mutton", "Paneer", "Veg"] },

  // Traditional Masalas
  { id: "tm-1", name: "Qwick Chef Chettinad Masala", category: "Traditional Masalas", categorySlug: "traditional-masalas", description: "Classic Chettinad spice blend with star anise, kalpasi, and marathi mokku.", spiceLevel: "hot", tags: ["Curry", "Roast"], bestFor: ["Chicken", "Mutton"] },
  { id: "tm-2", name: "Qwick Chef Egg Roast Masala", category: "Traditional Masalas", categorySlug: "traditional-masalas", description: "Kerala-style egg roast masala for the perfect spicy egg curry.", spiceLevel: "medium", tags: ["Curry", "Roast"], bestFor: ["Egg"] },
  { id: "tm-3", name: "Qwick Chef Chicken Roast Masala", category: "Traditional Masalas", categorySlug: "traditional-masalas", description: "Aromatic roast masala for crispy, flavorful chicken roasts.", spiceLevel: "medium", tags: ["Roast"], bestFor: ["Chicken"] },
  { id: "tm-4", name: "Qwick Chef Salna Masala", category: "Traditional Masalas", categorySlug: "traditional-masalas", description: "Tamil Nadu's famous salna masala for parotta and idiyappam accompaniment.", spiceLevel: "medium", tags: ["Curry"], bestFor: ["Chicken", "Mutton", "Veg"] },
  { id: "tm-5", name: "Qwick Chef Andhra Spicy Chicken Masala", category: "Traditional Masalas", categorySlug: "traditional-masalas", description: "Fiery Andhra-style masala with red chillies for bold chicken curries.", spiceLevel: "hot", tags: ["Curry"], bestFor: ["Chicken"] },
  { id: "tm-6", name: "Qwick Chef Kerala Pollichathu Masala", category: "Traditional Masalas", categorySlug: "traditional-masalas", description: "Traditional Kerala masala for fish pollichathu wrapped in banana leaf.", spiceLevel: "medium", tags: ["Curry", "Roast"], bestFor: ["Seafood"] },

  // Authentic Marinades
  { id: "am-1", name: "Qwick Chef Tikka Marinade", category: "Authentic Marinades", categorySlug: "authentic-marinades", description: "Smoky, tangy tikka marinade for restaurant-style tikka at home.", spiceLevel: "medium", tags: ["Marinade"], bestFor: ["Chicken", "Paneer"], isBestSeller: true },
  { id: "am-2", name: "Qwick Chef 65 Marinade", category: "Authentic Marinades", categorySlug: "authentic-marinades", description: "Classic 65-style crispy marinade for chicken, paneer, or gobi 65.", spiceLevel: "medium", tags: ["Marinade"], bestFor: ["Chicken", "Paneer", "Veg"] },
  { id: "am-3", name: "Qwick Chef Tawa Fry Marinade", category: "Authentic Marinades", categorySlug: "authentic-marinades", description: "Quick tawa fry marinade for golden, crispy pan-fried dishes.", spiceLevel: "medium", tags: ["Marinade"], bestFor: ["Chicken", "Seafood"] },
  { id: "am-4", name: "Qwick Chef Veppudu Masala", category: "Authentic Marinades", categorySlug: "authentic-marinades", description: "Andhra-style veppudu masala for spicy stir-fry dishes.", spiceLevel: "hot", tags: ["Marinade"], bestFor: ["Chicken", "Mutton", "Egg"] },
  { id: "am-5", name: "Qwick Chef Chilli Garlic Marinade", category: "Authentic Marinades", categorySlug: "authentic-marinades", description: "Punchy chilli garlic marinade for grills and stir-fries.", spiceLevel: "hot", tags: ["Marinade"], bestFor: ["Chicken", "Seafood", "Paneer"] },
  { id: "am-6", name: "Qwick Chef Grilled Chicken Marinade", category: "Authentic Marinades", categorySlug: "authentic-marinades", description: "Herb-infused grilled chicken marinade for juicy, smoky results.", spiceLevel: "mild", tags: ["Marinade"], bestFor: ["Chicken"] },

  // North Indian Masalas
  { id: "ni-1", name: "Qwick Chef Paneer Butter Masala", category: "North Indian Masalas", categorySlug: "north-indian-masalas", description: "Creamy, buttery masala for the classic paneer butter masala.", spiceLevel: "mild", tags: ["Curry"], bestFor: ["Paneer", "Veg"] },
  { id: "ni-2", name: "Qwick Chef Kitchen King Masala", category: "North Indian Masalas", categorySlug: "north-indian-masalas", description: "All-purpose masala blend for everyday North Indian cooking.", spiceLevel: "mild", tags: ["Curry"], bestFor: ["Chicken", "Paneer", "Veg"] },
  { id: "ni-3", name: "Qwick Chef Pav Bhaji Masala", category: "North Indian Masalas", categorySlug: "north-indian-masalas", description: "Mumbai street-food style pav bhaji masala for buttery, spicy bhaji.", spiceLevel: "medium", tags: ["Curry"], bestFor: ["Veg"] },
  { id: "ni-4", name: "Qwick Chef Biriyani Masala", category: "North Indian Masalas", categorySlug: "north-indian-masalas", description: "Aromatic North Indian biryani masala with whole and ground spices.", spiceLevel: "medium", tags: ["Biryani"], bestFor: ["Chicken", "Mutton", "Rice"] },
  { id: "ni-5", name: "Qwick Chef Garam Masala", category: "North Indian Masalas", categorySlug: "north-indian-masalas", description: "Premium garam masala blend with cardamom, cinnamon, and cloves.", spiceLevel: "mild", tags: ["Curry"], bestFor: ["Chicken", "Mutton", "Paneer", "Veg"] },
  { id: "ni-6", name: "Qwick Chef Chole Masala", category: "North Indian Masalas", categorySlug: "north-indian-masalas", description: "Robust chole masala for authentic Punjabi chana masala.", spiceLevel: "medium", tags: ["Curry"], bestFor: ["Veg"] },
  { id: "ni-7", name: "Qwick Chef Chat Masala", category: "North Indian Masalas", categorySlug: "north-indian-masalas", description: "Tangy, zesty chat masala for snacks, chaats, and salads.", spiceLevel: "mild", tags: ["Curry"], bestFor: ["Veg"] },

  // Premium Spice Powders
  { id: "sp-1", name: "Qwick Chef Kashmiri Chilli Powder", category: "Premium Spice Powders", categorySlug: "premium-spice-powders", description: "Vibrant red Kashmiri chilli powder for rich color with mild heat.", spiceLevel: "mild", tags: ["Curry", "Marinade"], bestFor: ["Chicken", "Mutton", "Paneer", "Veg"] },
  { id: "sp-2", name: "Qwick Chef Red Chilli Powder", category: "Premium Spice Powders", categorySlug: "premium-spice-powders", description: "Pure red chilli powder with balanced heat and flavor.", spiceLevel: "hot", tags: ["Curry", "Marinade"], bestFor: ["Chicken", "Mutton", "Veg"] },
  { id: "sp-3", name: "Qwick Chef Mild Chilly Powder", category: "Premium Spice Powders", categorySlug: "premium-spice-powders", description: "Gently flavored chilli powder for those who prefer less heat.", spiceLevel: "mild", tags: ["Curry"], bestFor: ["Chicken", "Paneer", "Veg"] },
  { id: "sp-4", name: "Qwick Chef Coriander Powder", category: "Premium Spice Powders", categorySlug: "premium-spice-powders", description: "Freshly ground coriander powder with earthy, citrusy notes.", spiceLevel: "mild", tags: ["Curry"], bestFor: ["Chicken", "Mutton", "Paneer", "Veg"] },
  { id: "sp-5", name: "Qwick Chef Turmeric Powder", category: "Premium Spice Powders", categorySlug: "premium-spice-powders", description: "Premium turmeric powder with high curcumin content for golden color.", spiceLevel: "mild", tags: ["Curry"], bestFor: ["Chicken", "Mutton", "Paneer", "Veg", "Seafood"] },
  { id: "sp-6", name: "Qwick Chef Jeera Powder", category: "Premium Spice Powders", categorySlug: "premium-spice-powders", description: "Aromatic roasted cumin powder for gravies and raitas.", spiceLevel: "mild", tags: ["Curry"], bestFor: ["Veg", "Chicken"] },
  { id: "sp-7", name: "Qwick Chef Pepper Powder", category: "Premium Spice Powders", categorySlug: "premium-spice-powders", description: "Freshly ground black pepper powder with sharp, pungent flavor.", spiceLevel: "hot", tags: ["Curry", "Roast"], bestFor: ["Chicken", "Mutton", "Seafood"] },

  // International Pastes
  { id: "ip-1", name: "Qwick Chef Thai Green Curry Paste", category: "International Pastes", categorySlug: "international-pastes", description: "Authentic Thai green curry paste with lemongrass, galangal, and green chillies.", spiceLevel: "medium", tags: ["Curry"], bestFor: ["Chicken", "Seafood", "Veg"] },
  { id: "ip-2", name: "Qwick Chef Thai Red Curry Paste", category: "International Pastes", categorySlug: "international-pastes", description: "Rich Thai red curry paste for creamy coconut-based curries.", spiceLevel: "medium", tags: ["Curry"], bestFor: ["Chicken", "Seafood", "Veg"] },
  { id: "ip-3", name: "Qwick Chef Roasted Chilli Paste", category: "International Pastes", categorySlug: "international-pastes", description: "Smoky roasted chilli paste for Thai-style stir-fries and soups.", spiceLevel: "hot", tags: ["Curry"], bestFor: ["Chicken", "Seafood"] },
  { id: "ip-4", name: "Qwick Chef Smokey Korean BBQ Paste", category: "International Pastes", categorySlug: "international-pastes", description: "Sweet, smoky Korean BBQ paste for grills and stir-fries.", spiceLevel: "medium", tags: ["Marinade"], bestFor: ["Chicken", "Mutton", "Paneer"] },
  { id: "ip-5", name: "Qwick Chef Khao Suey Paste", category: "International Pastes", categorySlug: "international-pastes", description: "Burmese Khao Suey paste for creamy, coconutty noodle curries.", spiceLevel: "mild", tags: ["Curry"], bestFor: ["Chicken", "Veg"] },
  { id: "ip-6", name: "Qwick Chef Rendang Paste", category: "International Pastes", categorySlug: "international-pastes", description: "Indonesian rendang paste for slow-cooked, dry curry with rich flavors.", spiceLevel: "hot", tags: ["Curry"], bestFor: ["Chicken", "Mutton"] },
];

export const getProductsByCategory = (slug: string) => products.filter(p => p.categorySlug === slug);
export const getBestSellers = () => products.filter(p => p.isBestSeller);
export const getProductById = (id: string) => products.find(p => p.id === id);
export const getCategoryBySlug = (slug: string) => categories.find(c => c.slug === slug);
