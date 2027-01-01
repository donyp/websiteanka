export type FontPresetId =
  | "barlow-jakarta"
  | "space-inter"
  | "sora-dm"
  | "outfit-manrope";

export interface PdfCatalogConfig {
  enabled: boolean;
  title: string;
  description: string;
  fileUrl: string;
  fileName: string;
  fileSizeLabel: string;
  updatedLabel: string;
  ankaLabel?: string;
  ankaUrl?: string;
  megaToolsLabel?: string;
  megaToolsUrl?: string;
}

export interface SiteSettings {
  companyShortName: string;
  companyFullName: string;
  siteTitle: string;
  siteDescription: string;
  brandBadgeTitle: string;
  brandBadgeSubtitle: string;
  logoUrl: string;
  logoWhiteUrl: string;
  fontPreset: FontPresetId;
  primaryNavy: string;
  accentYellow: string;
  ctaBannerTitle: string;
  ctaBannerSubtitle: string;
  ctaBannerButtonText: string;
  ctaBannerButtonHref: string;
  footerDescription: string;
  copyrightText: string;
  socialLinks: {
    facebook: string;
    instagram: string;
    youtube: string;
    tiktok: string;
  };
  pdfCatalog: PdfCatalogConfig;
}

export interface HeroHighlight {
  id: string;
  icon: "shield" | "truck" | "headphones" | "award" | "zap";
  title: string;
  subtitle: string;
}

export interface HeroSlide {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  modelCode: string;
  imageUrl: string;
  linkHref: string;
  order: number;
  active: boolean;
}

export interface HeroConfig {
  heading: string;
  subtitle: string;
  primaryCtaText: string;
  primaryCtaHref: string;
  secondaryCtaText: string;
  secondaryCtaHref: string;
  highlights: HeroHighlight[];
  slides: HeroSlide[];
}

export interface AboutFeature {
  id: string;
  title: string;
  description: string;
}

export interface AboutStat {
  id: string;
  value: string;
  label: string;
  accent: "blue" | "yellow";
}

export interface AboutConfig {
  eyebrow: string;
  heading: string;
  subheading: string;
  leadTitle: string;
  paragraphs: string[];
  ctaText: string;
  ctaHref: string;
  features: AboutFeature[];
  stats: AboutStat[];
  qaCard: {
    title: string;
    description: string;
  };
}

export interface Brand {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  primaryColor: string;
  accentColor: string;
  logoUrl: string;
  order: number;
  active: boolean;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  iconName: string;
  imageUrl: string;
  order: number;
  active: boolean;
}

export interface ProductVariant {
  id: string;
  sizeLabel: string;
  sku: string;
  price: number;
  uom: string;
  cartonQty: string;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  brandId: string;
  categoryId: string;
  description: string;
  specs: string[];
  imageUrl: string;
  gallery?: string[];
  featured: boolean;
  active: boolean;
  createdAt: string;
  variants: ProductVariant[];
}

export type ArticleStatus = "Draft" | "Published" | "Archived";

export interface Author {
  id: string;
  name: string;
  slug: string;
  email: string;
  passwordHash: string;
  roleTitle: string;
  bio: string;
  avatarUrl: string;
  expertise: string[];
  socials: {
    instagram: string;
    linkedin: string;
    website: string;
  };
  active: boolean;
  createdAt: string;
}

export interface EventItem {
  id: string;
  title: string;
  slug: string;
  dateLabel: string;
  period: string;
  rewardTarget: string;
  departure: string;
  authorId?: string;
  status?: ArticleStatus;
  readTime?: string;
  tags?: string[];
  seoTitle?: string;
  seoDescription?: string;
  summary: string;
  content: string;
  imageUrl: string;
  featured: boolean;
  active: boolean;
}

export interface VideoTutorial {
  id: string;
  title: string;
  slug: string;
  platform: "Instagram" | "TikTok" | "YouTube";
  duration: string;
  thumbnailUrl: string;
  videoUrl: string;
  description: string;
  active: boolean;
  createdAt: string;
}

export interface RegionalContact {
  id: string;
  name: string;
  region: string;
  role: string;
  address: string;
  whatsapp: string;
  phone: string;
  email: string;
  order: number;
  active: boolean;
}

export type InquiryStatus = "Baru" | "Diproses" | "Selesai";

export interface CustomerInquiry {
  id: string;
  name: string;
  whatsapp: string;
  email: string;
  category: string;
  message: string;
  attachmentUrl: string;
  attachmentName: string;
  status: InquiryStatus;
  adminNote: string;
  createdAt: string;
}

export interface AdminAccount {
  name: string;
  email: string;
  passwordHash: string;
}

export interface SiteDatabase {
  settings: SiteSettings;
  hero: HeroConfig;
  about: AboutConfig;
  brands: Brand[];
  categories: Category[];
  products: Product[];
  events: EventItem[];
  tutorials: VideoTutorial[];
  contacts: RegionalContact[];
  inquiries: CustomerInquiry[];
  authors: Author[];
  admin: AdminAccount;
}
