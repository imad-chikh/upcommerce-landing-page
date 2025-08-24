// Pricing related types
export interface PricingTier {
  id: string;
  name: string;
  price: {
    monthly: number;
    yearly: number;
  };
  description: string;
  features: string[];
  popular?: boolean;
  cta: string;
}

// Navigation types
export interface NavItem {
  href: string;
  label: string;
}

// Feature types
export interface Feature {
  id: string;
  title: string;
  description: string;
  icon: string;
}

// Contact form types
export interface ContactForm {
  name: string;
  email: string;
  message: string;
}

// Testimonial types
export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  avatar: string;
  rating: number;
}
