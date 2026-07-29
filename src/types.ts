export interface CollectionItem {
  id: string;
  title: string;
  category: 'Sarees' | 'Ethnic Wear' | "Men's Wear" | "Women's Wear";
  fabric: string;
  weave: string;
  description: string;
  highlights: string[];
  image: string;
  badge?: string;
}

export interface CategoryCard {
  id: 'Sarees' | 'Ethnic Wear' | "Men's Wear" | "Women's Wear";
  title: string;
  tagline: string;
  description: string;
  image: string;
  itemCount: string;
  featuredFabric: string;
}

export interface StoreInfo {
  name: string;
  tagline: string;
  sinceYear: string;
  address: {
    line1: string;
    line2: string;
    city: string;
    landmark: string;
    pincode: string;
  };
  phone: string;
  whatsapp: string;
  email: string;
  businessHours: {
    weekdays: string;
    sunday: string;
  };
  socials: {
    instagram: string;
    facebook: string;
    youtube: string;
    pinterest: string;
  };
}
