export interface PricingCardProps {
  title: string;
  price: string;
  description: string;
  features: string[];
  isPopular?: boolean;
  buttonText: string;
  buttonHref: string;
  accentColor?: string;
  textColor?: string;
  backgroundColor?: string;
  featureIconColor?: string;
  hideScrollOnDesktop?: boolean;
}
