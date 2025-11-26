export interface ServerPackage {
  id: string;
  name: string;
  price: number;
  currency: string;
  billingCycle: string;
  ram: string;
  cpu: string;
  disk: string; // Stored as MB in data, maybe converted for display
  slots: string;
  icon: string;
  recommended?: boolean;
  color: string;
}

export interface Feature {
  title: string;
  description: string;
  icon: string;
}

export interface AiRecommendationResponse {
  recommendedPackageId: string;
  reason: string;
}
