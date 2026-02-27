import catBiryani from "@/assets/cat-biryani.jpg";
import catMasalaPaste from "@/assets/cat-masala-paste.jpg";
import catMasalas from "@/assets/cat-masalas.jpg";
import catMarinades from "@/assets/cat-marinades.jpg";
import catNorthIndian from "@/assets/cat-north-indian.jpg";
import catSpicePowders from "@/assets/cat-spice-powders.jpg";
import catInternational from "@/assets/cat-international.jpg";

const categoryImages: Record<string, string> = {
  "biryani-pastes": catBiryani,
  "heirloom-masala-pastes": catMasalaPaste,
  "traditional-masalas": catMasalas,
  "authentic-marinades": catMarinades,
  "north-indian-masalas": catNorthIndian,
  "premium-spice-powders": catSpicePowders,
  "international-pastes": catInternational,
};

export const getCategoryImage = (slug: string): string => {
  return categoryImages[slug] || catMasalas;
};
