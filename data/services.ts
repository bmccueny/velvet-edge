export interface Service {
  name: string;
  description: string;
  price: string;
  image?: string;
}

export interface ServiceCategory {
  category: string;
  items: Service[];
}

export const serviceData: ServiceCategory[] = [
  {
    category: "Cuts",
    items: [
      { name: "Women's Cut & Style", description: "Precision cut tailored to your face shape, includes shampoo and blowout", price: "75+", image: "/images/cut-1.jpg" },
      { name: "Men's Cut", description: "Sharp, modern cuts from classic fades to textured crops", price: "45+", image: "/images/cut-2.jpg" },
      { name: "Children's Cut", description: "Patient, fun haircuts for kids 12 and under", price: "35+" },
      { name: "Bang Trim", description: "Quick reshape and trim for bangs between appointments", price: "15" },
      { name: "Buzz / Clipper Cut", description: "Clean, uniform clipper cut at any length", price: "30" },
    ],
  },
  {
    category: "Color",
    items: [
      { name: "Full Color", description: "Root-to-tip single-process color for complete transformation", price: "120+", image: "/images/color-1.jpg" },
      { name: "Balayage / Ombré", description: "Hand-painted highlights for a natural, sun-kissed gradient", price: "200+", image: "/images/color-2.jpg" },
      { name: "Highlights / Lowlights", description: "Foil highlights or lowlights for multi-dimensional depth", price: "150+" },
      { name: "Vivid / Fashion Color", description: "Bold, statement colors — electric blue, rose gold, violet, and more", price: "250+" },
      { name: "Color Correction", description: "Expert correction for color mishaps, banding, or uneven tones", price: "300+" },
      { name: "Root Touch-Up", description: "Seamless coverage for new growth between full color sessions", price: "75+" },
    ],
  },
  {
    category: "Treatments",
    items: [
      { name: "Deep Conditioning", description: "Intensive moisture treatment to restore softness and shine", price: "45+", image: "/images/treatment-1.jpg" },
      { name: "Keratin Smoothing", description: "Frizz-fighting keratin treatment for sleek, manageable hair up to 3 months", price: "300+", image: "/images/treatment-2.jpg" },
      { name: "Scalp Treatment", description: "Detox and nourish your scalp with a targeted treatment and massage", price: "55+" },
      { name: "Olaplex Repair", description: "Bond-rebuilding treatment to restore chemically damaged hair", price: "75+" },
    ],
  },
  {
    category: "Styling",
    items: [
      { name: "Blowout", description: "Professional wash and blowdry with volume, bounce, or sleek finish", price: "55+", image: "/images/styling-1.jpg" },
      { name: "Special Occasion", description: "Updo or styled look for weddings, proms, galas, and events", price: "95+", image: "/images/styling-2.jpg" },
      { name: "Braids & Twists", description: "Bohemian braids, French twists, or custom braided styles", price: "75+" },
      { name: "Flat Iron / Curling", description: "Sleek straightening or bouncy curls with heat styling", price: "65+" },
    ],
  },
  {
    category: "Specialty",
    items: [
      { name: "Bridal Package", description: "Trial run plus day-of styling for the bride. Includes consultation and touch-up kit", price: "350+", image: "/images/specialty-1.jpg" },
      { name: "Texture Services", description: "Perms, relaxers, and texture treatments customized for your hair type", price: "175+" },
      { name: "Extensions Consultation", description: "Personalized consultation for tape-in, sew-in, or bonded extensions", price: "Free" },
      { name: "Extensions Install", description: "Full extension installation with premium human hair, blended to perfection", price: "400+" },
    ],
  },
];

export const featuredServices: Service[] = [
  { name: "Women's Cut & Style", description: "Precision cut tailored to your face shape with shampoo and blowout", price: "75+", image: "/images/cut-1.jpg" },
  { name: "Balayage / Ombré", description: "Hand-painted highlights for a natural, sun-kissed gradient", price: "200+", image: "/images/color-2.jpg" },
  { name: "Vivid / Fashion Color", description: "Bold statement colors — electric blue, rose gold, violet, and more", price: "250+", image: "/images/color-1.jpg" },
  { name: "Keratin Smoothing", description: "Frizz-fighting treatment for sleek, manageable hair up to 3 months", price: "300+", image: "/images/treatment-2.jpg" },
  { name: "Blowout", description: "Professional wash and blowdry with volume, bounce, or sleek finish", price: "55+", image: "/images/styling-1.jpg" },
  { name: "Special Occasion", description: "Updo or styled look for weddings, proms, galas, and events", price: "95+", image: "/images/styling-2.jpg" },
  { name: "Bridal Package", description: "Trial run plus day-of styling for the bride with consultation", price: "350+", image: "/images/specialty-1.jpg" },
  { name: "Deep Conditioning", description: "Intensive moisture treatment to restore softness and shine", price: "45+", image: "/images/treatment-1.jpg" },
];
