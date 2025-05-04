// Mock data for the chemical shop e-commerce website
export const mockProducts = [
  {
    id: 1,
    name: 'Sodium Hydroxide',
    description: 'High purity sodium hydroxide (NaOH) pellets, 99% pure. Used in soap making, cleaning agents, and pH adjustment.',
    price: 24.99,
    originalPrice: 29.99,
    discount: 17,
    category: 'Base Chemicals',
    brand: 'ChemPure',
    image: 'https://images.pexels.com/photos/3735715/pexels-photo-3735715.jpeg',
    inStock: true,
    hazardLevel: 'high'
  },
  {
    id: 2,
    name: 'Laboratory Glassware Set',
    description: 'Complete set of borosilicate glass beakers, flasks, and cylinders for precision laboratory work.',
    price: 89.99,
    originalPrice: 89.99,
    discount: 0,
    category: 'Lab Equipment',
    brand: 'LabMaster',
    image: 'https://images.pexels.com/photos/11811080/pexels-photo-11811080.jpeg',
    inStock: true,
    hazardLevel: 'low'
  },
  {
    id: 3,
    name: 'Hydrochloric Acid',
    description: 'Reagent grade HCl solution (37%). For industrial cleaning, pH adjustment, and laboratory applications.',
    price: 32.50,
    originalPrice: 39.99,
    discount: 19,
    category: 'Acids',
    brand: 'ChemPure',
    image: 'https://images.pexels.com/photos/3735716/pexels-photo-3735716.jpeg',
    inStock: true,
    hazardLevel: 'high'
  },
  {
    id: 4,
    name: 'Digital pH Meter',
    description: 'Professional grade digital pH meter with automatic calibration. Range: 0-14 pH with ±0.01 accuracy.',
    price: 119.99,
    originalPrice: 119.99,
    discount: 0,
    category: 'Instruments',
    brand: 'LabTech',
    image: 'https://images.pexels.com/photos/3735717/pexels-photo-3735717.jpeg',
    inStock: true,
    hazardLevel: 'low'
  },
  {
    id: 5,
    name: 'Safety Goggles',
    description: 'Chemical splash resistant safety goggles with anti-fog coating. Provides full eye protection in laboratory environments.',
    price: 18.99,
    originalPrice: 24.99,
    discount: 24,
    category: 'Safety Gear',
    brand: 'SafetyFirst',
    image: 'https://images.pexels.com/photos/11811080/pexels-photo-11811080.jpeg',
    inStock: true,
    hazardLevel: 'low'
  },
  {
    id: 6,
    name: 'Methanol',
    description: 'HPLC grade methanol (CH₃OH), 99.9% pure. For chromatography, cleaning, and solvent applications.',
    price: 42.99,
    originalPrice: 42.99,
    discount: 0,
    category: 'Solvents',
    brand: 'ChemPure',
    image: 'https://images.pexels.com/photos/11811080/pexels-photo-11811080.jpeg',
    inStock: false,
    hazardLevel: 'medium'
  },
  {
    id: 7,
    name: 'Laboratory Coat',
    description: 'Chemical resistant lab coat made from 100% cotton with snap buttons and knitted cuffs.',
    price: 34.99,
    originalPrice: 39.99,
    discount: 13,
    category: 'Safety Gear',
    brand: 'SafetyFirst',
    image: 'https://images.pexels.com/photos/8442607/pexels-photo-8442607.jpeg',
    inStock: true,
    hazardLevel: 'low'
  },
  {
    id: 8,
    name: 'Sulfuric Acid',
    description: 'ACS grade sulfuric acid (H₂SO₄), 95-98% concentration. For battery applications and laboratory use.',
    price: 36.50,
    originalPrice: 36.50,
    discount: 0,
    category: 'Acids',
    brand: 'ChemPure',
    image: 'https://images.pexels.com/photos/5842123/pexels-photo-5842123.jpeg',
    inStock: true,
    hazardLevel: 'high'
  },
  {
    id: 9,
    name: 'Nitrile Gloves (Box of 100)',
    description: 'Powder-free nitrile examination gloves. Chemical resistant and suitable for laboratory and medical use.',
    price: 27.50,
    originalPrice: 32.99,
    discount: 17,
    category: 'Safety Gear',
    brand: 'SafetyFirst',
    image: 'https://images.pexels.com/photos/8413088/pexels-photo-8413088.jpeg',
    inStock: true,
    hazardLevel: 'low'
  },
  {
    id: 10,
    name: 'Magnetic Stirrer with Hotplate',
    description: 'Digital magnetic stirrer with hotplate. Temperature range: ambient to 340°C, stirring speed: 100-1500 rpm.',
    price: 249.99,
    originalPrice: 299.99,
    discount: 17,
    category: 'Lab Equipment',
    brand: 'LabTech',
    image: 'https://images.pexels.com/photos/3735717/pexels-photo-3735717.jpeg',
    inStock: true,
    hazardLevel: 'low'
  },
  {
    id: 11,
    name: 'Acetone',
    description: 'ACS reagent grade acetone, 99.5% pure. Ideal for organic synthesis, cleaning, and extraction procedures.',
    price: 29.99,
    originalPrice: 29.99,
    discount: 0,
    category: 'Solvents',
    brand: 'ChemPure',
    image: 'https://images.pexels.com/photos/5842140/pexels-photo-5842140.jpeg',
    inStock: true,
    hazardLevel: 'medium'
  },
  {
    id: 12,
    name: 'Potassium Chloride',
    description: 'High purity potassium chloride (KCl), 99% pure. Used in cell culture, electrolyte solutions, and as a fertilizer component.',
    price: 22.50,
    originalPrice: 22.50,
    discount: 0,
    category: 'Base Chemicals',
    brand: 'ChemPure',
    image: 'https://images.pexels.com/photos/3735715/pexels-photo-3735715.jpeg',
    inStock: true,
    hazardLevel: 'low'
  }
];

export const categories = [
  'All Categories', 'Acids', 'Base Chemicals', 'Solvents', 
  'Lab Equipment', 'Instruments', 'Safety Gear'
];

export const brands = ['All Brands', 'ChemPure', 'LabMaster', 'LabTech', 'SafetyFirst']; 