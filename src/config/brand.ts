export interface BrandPalette {
  primary: string;
  secondary: string;
  background: string;
  surface: string;
  text: string;
  muted: string;
  border: string;
  dark: string;
  primarySoft: string;
  secondarySoft: string;
  success: string;
  danger: string;
}

export interface BrandConfig {
  nameFa: string;
  nameEn: string;
  domain: string;
  slogan: string;
  logoUrl: string;
  logoMarkUrl: string;
  logoBackdrop: string;
  palette: BrandPalette;
  hero: {
    headline: string;
    subtitle: string;
    ctaLabel: string;
  };
  disclaimerNotice: string;
}

const BRAND_NAME_FA = 'آوان';
const BRAND_NAME_EN = 'AVAN';

export const BRAND_CONFIG: BrandConfig = {
  nameFa: BRAND_NAME_FA,
  nameEn: BRAND_NAME_EN,
  domain: 'لباس مهمانی مجلسی دخترانه · سایز ۳ ماه تا ۱۵ سال',
  slogan: 'لباس مجلسی دخترت را از ما ببر',
  logoUrl: '/assets/aistudio/788744212_17985121437049414_5432138911307790187_n_a0299325.jpg',
  logoMarkUrl: '/assets/aistudio/788744212_17985121437049414_5432138911307790187_n_a0299325.jpg',
  logoBackdrop: '#F8D8DA',
  palette: {
    primary: '#8C6726',
    secondary: '#C87988',
    background: '#FCF8F8',
    surface: '#FFFFFF',
    text: '#231B1E',
    muted: '#6E5F64',
    border: '#EFE2E4',
    dark: '#2B1D22',
    primarySoft: '#FBF5E9',
    secondarySoft: '#FDF0F2',
    success: '#059669',
    danger: '#DC2626',
  },
  hero: {
    headline: `شکوه مهمانی، به سبک ${BRAND_NAME_FA}`,
    subtitle: 'لباس مجلسی دخترت را از ما ببر — کلکسیون ویژه از ۳ ماه تا ۱۵ سال',
    ctaLabel: 'کشف پیشنهادها',
  },
  disclaimerNotice: 'پیش‌نمایش طراحی؛ محصولات، قیمت‌ها و شرایط خرید نمونه‌اند.',
};

export function applyBrandCssVariables(config: BrandConfig = BRAND_CONFIG): void {
  const root = document.documentElement;
  const { palette } = config;
  root.style.setProperty('--brand-primary', palette.primary);
  root.style.setProperty('--brand-secondary', palette.secondary);
  root.style.setProperty('--brand-background', palette.background);
  root.style.setProperty('--brand-surface', palette.surface);
  root.style.setProperty('--brand-text', palette.text);
  root.style.setProperty('--brand-muted', palette.muted);
  root.style.setProperty('--brand-border', palette.border);
  root.style.setProperty('--brand-dark', palette.dark);
  root.style.setProperty('--brand-primary-soft', palette.primarySoft);
  root.style.setProperty('--brand-secondary-soft', palette.secondarySoft);
  root.style.setProperty('--brand-success', palette.success);
  root.style.setProperty('--brand-danger', palette.danger);
}
