export type SubscriptionStatus =
  | "active"
  | "canceled"
  | "past_due"
  | "trialing"
  | "inactive";

export type Tier = "free" | "pro" | "business";

export interface UserCredits {
  credits: number;
  tier: Tier;
  canProcess: boolean;
  resetAt: string;
}

export interface ProcessingResult {
  success: boolean;
  imageUrl?: string;
  error?: string;
  processingTimeMs?: number;
}

export interface UsageEntry {
  id: string;
  action: string;
  creditsUsed: number;
  createdAt: string;
  metadata: Record<string, unknown> | null;
}

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  author: string;
  image?: string;
  tags: string[];
  content: string;
}

export interface BlogPostMeta {
  slug: string;
  title: string;
  description: string;
  date: string;
  author: string;
  image?: string;
  tags: string[];
}
