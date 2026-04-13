export interface PricingTier {
  id: string;
  name: string;
  price: number;
  credits: number | null; // null = unlimited
  stripePriceId: string | null;
  features: string[];
  highlighted: boolean;
}

export const pricingTiers: PricingTier[] = [
  {
    id: "free",
    name: "Free",
    price: 0,
    credits: 5,
    stripePriceId: null,
    features: [
      "5 images per month",
      "Basic background removal",
      "Standard quality output",
      "Watermarked results",
    ],
    highlighted: false,
  },
  {
    id: "pro",
    name: "Pro",
    price: 9.99,
    credits: 100,
    stripePriceId: process.env.STRIPE_PRO_PRICE_ID || "",
    features: [
      "100 images per month",
      "HD background removal",
      "No watermark",
      "Priority processing",
      "Download in PNG with transparency",
    ],
    highlighted: true,
  },
  {
    id: "business",
    name: "Business",
    price: 29.99,
    credits: null,
    stripePriceId: process.env.STRIPE_BUSINESS_PRICE_ID || "",
    features: [
      "Unlimited images",
      "HD background removal",
      "No watermark",
      "Batch processing",
      "API access",
      "Priority support",
    ],
    highlighted: false,
  },
];

export function getTierByPriceId(priceId: string): PricingTier | undefined {
  return pricingTiers.find((tier) => tier.stripePriceId === priceId);
}

export function getTierById(id: string): PricingTier | undefined {
  return pricingTiers.find((tier) => tier.id === id);
}
