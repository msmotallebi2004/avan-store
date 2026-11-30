import { AtelierVectorKey } from '../components/ProductVisual';

export type CategoryId =
  | 'party-dress'
  | 'velvet-lace'
  | 'baby-gown'
  | 'toddler-dress'
  | 'teen-gown'
  | 'satin-dress'
  | 'bolero-cape'
  | 'hair-accessories';

export interface CategoryItem {
  id: CategoryId;
  title: string;
  subtitle: string;
  imageSrc?: string;
  imageObjectPos?: string;
  imageScale?: string;
  vectorKey?: AtelierVectorKey;
}

export interface ProductColor {
  id: string;
  nameFa: string;
  hex: string;
  imageFilter?: string;
}

export interface ProductOption {
  id: string;
  label: string;
}

export interface ProductVariant {
  colorId: string;
  optionId: string;
  price: number;
  stock: number;
}

export interface ProductGallerySlide {
  id: string;
  label: string;
  src?: string;
  alt: string;
  objectPosition?: string;
  scale?: number;
  vectorKey?: AtelierVectorKey;
  vectorView?: 'front' | 'angle' | 'detail' | 'kit';
  colorId?: string;
}

export interface ProductHighlight {
  icon: 'sparkles' | 'scissors' | 'ruler' | 'heart' | 'shield' | 'layers' | 'shirt' | 'award';
  text: string;
}

export interface ProductSpecRow {
  label: string;
  value: string;
}

export interface ProductFaqItem {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  sku: string;
  nameFa: string;
  nameEn: string;
  brand: 'AVAN Atelier' | 'Rosette Kids' | 'Velvet Bloom' | 'Petit Silk' | 'Luna Junior';
  category: CategoryId;
  shortSummary: string;
  description: string;
  discountPercent: number;
  isSpecialOffer?: boolean;
  isNewArrival?: boolean;
  bestsellerRank?: number;
  requiresSelectionOnCard?: boolean;
  colors: ProductColor[];
  optionsLabel: string;
  options: ProductOption[];
  variants: ProductVariant[];
  gallery: ProductGallerySlide[];
  highlights: ProductHighlight[];
  specs: ProductSpecRow[];
  faqs: ProductFaqItem[];
  relatedIds: string[];
}

export interface BrandPartner {
  id: string;
  name: 'AVAN Atelier' | 'Rosette Kids' | 'Velvet Bloom' | 'Petit Silk' | 'Luna Junior';
  taglineFa: string;
  monogram: string;
}

export interface MagazineArticle {
  id: string;
  title: string;
  categoryLabel: string;
  readTime: string;
  summary: string;
  bullets: string[];
  imageSrc?: string;
  vectorKey?: AtelierVectorKey;
  targetCategory: CategoryId;
}

export const STUDIO_IMAGES = {
  hero: '/src/assets/images/hero_avan_dresses_1796053961553.jpg',
  princess: '/src/assets/images/dress_princess_rosegold_1796053961433.jpg',
  velvet: '/src/assets/images/dress_velvet_burgundy_1796053962385.jpg',
  baby: '/src/assets/images/dress_baby_ivory_1796053963164.jpg',
  satin: '/src/assets/images/dress_satin_champagne_1796053963237.jpg',
  teen: '/src/assets/images/dress_teen_mauve_1796053964177.jpg',
};

export const CATEGORIES: CategoryItem[] = [
  {
    id: 'party-dress',
    title: 'پرنسسی و توری',
    subtitle: 'پیراهن‌های پف‌دار جشن (۳ تا ۱۲ سال)',
    imageSrc: STUDIO_IMAGES.princess,
    imageObjectPos: '50% 42%',
  },
  {
    id: 'velvet-lace',
    title: 'مخمل و دانتل',
    subtitle: 'استایل رسمی مهمانی و فصلی',
    imageSrc: STUDIO_IMAGES.velvet,
    imageObjectPos: '50% 42%',
  },
  {
    id: 'baby-gown',
    title: 'مجلسی نوزادی',
    subtitle: 'سایز لطیف ۳ تا ۲۴ ماه',
    imageSrc: STUDIO_IMAGES.baby,
    imageObjectPos: '50% 46%',
  },
  {
    id: 'toddler-dress',
    title: 'مهمانی خردسال',
    subtitle: 'برش عروسکی ۱ تا ۶ سال',
    imageSrc: STUDIO_IMAGES.hero,
    imageObjectPos: '20% 48%',
    imageScale: 'scale-125',
  },
  {
    id: 'teen-gown',
    title: 'مجلسی نوجوان',
    subtitle: 'مدل‌های شیک ۸ تا ۱۵ سال',
    imageSrc: STUDIO_IMAGES.teen,
    imageObjectPos: '56% 42%',
    imageScale: 'scale-125',
  },
  {
    id: 'satin-dress',
    title: 'ساتن و حریر',
    subtitle: 'درخشش ملایم جشن تولد',
    imageSrc: STUDIO_IMAGES.satin,
    imageObjectPos: '50% 44%',
  },
  {
    id: 'bolero-cape',
    title: 'کت و بولرو',
    subtitle: 'تکمیل‌کننده بالاتنه مجلسی',
    vectorKey: 'bolero-cape',
  },
  {
    id: 'hair-accessories',
    title: 'تاج و اکسسوری',
    subtitle: 'تل مرواریدی، گل‌سر و دستکش',
    vectorKey: 'hair-accessories',
  },
];

export const BRAND_PARTNERS: BrandPartner[] = [
  { id: 'AVAN Atelier', name: 'AVAN Atelier', taglineFa: 'کلکسیون اختصاصی آوان', monogram: 'AV' },
  { id: 'Rosette Kids', name: 'Rosette Kids', taglineFa: 'پیراهن‌های توری و عروسکی', monogram: 'RK' },
  { id: 'Velvet Bloom', name: 'Velvet Bloom', taglineFa: 'مخمل و دانتل فصلی', monogram: 'VB' },
  { id: 'Petit Silk', name: 'Petit Silk', taglineFa: 'مجلسی نوزادی ۳ تا ۲۴ ماه', monogram: 'PS' },
  { id: 'Luna Junior', name: 'Luna Junior', taglineFa: 'ماکسی و مجلسی نوجوان', monogram: 'LJ' },
];

export const MAGAZINE_ARTICLES: MagazineArticle[] = [
  {
    id: 'guide-size-3m-15y',
    title: 'راهنمای انتخاب سایز ۳ ماه تا ۱۵ سال',
    categoryLabel: 'جدول سایز',
    readTime: '۴ دقیقه مطالعه',
    summary:
      'برای خرید اینترنتی لباس مجلسی دخترانه، اندازه‌گیری دقیق دور سینه، سرشانه و قد دامن بسیار مطمئن‌تر از اکتفا به سن تقویمی است.',
    bullets: [
      'برای نوزادان ۳ تا ۲۴ ماه، همیشه حدود ۲ سانتی‌متر آزادی در حلقه آستین و کمر در نظر بگیرید تا حرکت راحت بماند.',
      'در سایزهای ۲ تا ۷ سال، قد دامن مجلسی معمولاً تا زیر زانو یا روی مچ متغیر است؛ قد کودک از شانه تا زانو را با متر بررسی کنید.',
      'برای دختران نوجوان ۸ تا ۱۵ سال، کمرهای کمربنددار یا پشت‌کش تنظیم‌پذیر تن‌خور دقیق‌تری ایجاد می‌کنند.',
    ],
    imageSrc: STUDIO_IMAGES.princess,
    targetCategory: 'party-dress',
  },
  {
    id: 'guide-baby-fabric',
    title: 'انتخاب پارچه لطیف برای پوست حساس کودک',
    categoryLabel: 'جنس و دوخت',
    readTime: '۳ دقیقه مطالعه',
    summary:
      'زیبایی تور، پولک یا دانتل زمانی ارزشمند است که لایه درونی لباس با پوست کودک مهربان باشد و موجب تعریق یا خارش نشود.',
    bullets: [
      'آستر صددرصد نخ‌پنبه یا وال نخی در تماس مستقیم با بدن از ایجاد حساسیت زیر پارچه‌های توری و ارگانزا جلوگیری می‌کند.',
      'درزهای داخلی پاکدوزی‌شده و زیپ مخفی با محافظ بالای یقه مانع خراش پوست ظریف گردن می‌شوند.',
      'برای مهمانی‌های پاییز و زمستان، مخمل پنبه‌ای لطیف در کنار کت بولرو جایگزین مناسبی برای لایه‌های ضخیم و دست‌وپاگیر است.',
    ],
    imageSrc: STUDIO_IMAGES.baby,
    targetCategory: 'baby-gown',
  },
  {
    id: 'guide-accessories-match',
    title: 'نکات ست‌کردن پیراهن مجلسی با اکسسوری',
    categoryLabel: 'استایل مهمانی',
    readTime: '۳ دقیقه مطالعه',
    summary:
      'هماهنگی رنگ روبان کمر با تل مو، تاج ظریف یا بولرو مجلسی، بدون شلوغ‌کردن لباس، جلوه‌ای یکدست و آراسته در مهمانی و عکاسی می‌سازد.',
    bullets: [
      'اگر بالاتنه پیراهن کارشده یا گلدوزی دارد، تل مرواریدی ساده یا پاپیون هم‌رنگ کمربند بهترین انتخاب است.',
      'برای لباس‌های آستین‌پفی و بدون آستین در سالن‌های خنک، بولرو شیری یا هم‌رنگ آستر تعادل زیبایی می‌سازد.',
      'در رده سنی نوجوان ۸ تا ۱۵ سال، اکسسوری‌های مینیمال طلایی یا نقره‌ای وقار لباس ماکسی را دوچندان می‌کنند.',
    ],
    vectorKey: 'hair-accessories',
    targetCategory: 'hair-accessories',
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'demo-dress-a1',
    sku: 'AVN-PR-A1',
    nameFa: 'پیراهن مجلسی پرنسسی آوان مدل رزگلد A1',
    nameEn: 'AVAN RoseGold Tulle Princess Gown',
    brand: 'AVAN Atelier',
    category: 'party-dress',
    shortSummary:
      'پیراهن مهمانی توری چندلایه با آستین پفی، یقه گلدوزی‌شده، کمربند ساتن طلایی و آستر تمام‌نخی ضدحساسیت.',
    description:
      'پیراهن شاخص کلکسیون آوان برای جشن تولد و مراسم رسمی طراحی شده است. دامن تور ابریشمی چندلایه ایستایی طبیعی و سبک دارد، آستر نخی تنفس‌پذیر لطافت کامل را برای پوست دختربچه‌ها حفظ می‌کند و پاپیون ساتن طلایی در پشت و کمر با قابلیت گره‌خوردن تنظیم‌پذیر است.',
    discountPercent: 15,
    isSpecialOffer: true,
    isNewArrival: true,
    bestsellerRank: 1,
    requiresSelectionOnCard: true,
    colors: [
      { id: 'blush-rose', nameFa: 'صورتی پودری و طلایی', hex: '#EAB8C0' },
      { id: 'champagne-cream', nameFa: 'کرم شامپاینی', hex: '#E5D3B3', imageFilter: 'sepia(0.28) saturate(0.85) brightness(1.04)' },
      { id: 'dusty-lavender', nameFa: 'یاسی ملایم', hex: '#C7B4CE', imageFilter: 'hue-rotate(255deg) saturate(0.75)' },
    ],
    optionsLabel: 'سایز (رده سنی)',
    options: [
      { id: '2-3y', label: '۲ تا ۳ سال' },
      { id: '4-5y', label: '۴ تا ۵ سال' },
      { id: '6-8y', label: '۶ تا ۸ سال' },
      { id: '9-11y', label: '۹ تا ۱۱ سال' },
    ],
    variants: [
      { colorId: 'blush-rose', optionId: '2-3y', price: 2450000, stock: 5 },
      { colorId: 'blush-rose', optionId: '4-5y', price: 2650000, stock: 6 },
      { colorId: 'blush-rose', optionId: '6-8y', price: 2950000, stock: 4 },
      { colorId: 'blush-rose', optionId: '9-11y', price: 3250000, stock: 2 },
      { colorId: 'champagne-cream', optionId: '2-3y', price: 2450000, stock: 3 },
      { colorId: 'champagne-cream', optionId: '4-5y', price: 2650000, stock: 4 },
      { colorId: 'champagne-cream', optionId: '6-8y', price: 2950000, stock: 0 },
      { colorId: 'champagne-cream', optionId: '9-11y', price: 3250000, stock: 0 },
      { colorId: 'dusty-lavender', optionId: '2-3y', price: 2550000, stock: 2 },
      { colorId: 'dusty-lavender', optionId: '4-5y', price: 2750000, stock: 0 },
      { colorId: 'dusty-lavender', optionId: '6-8y', price: 3050000, stock: 3 },
      { colorId: 'dusty-lavender', optionId: '9-11y', price: 3350000, stock: 0 },
    ],
    gallery: [
      {
        id: 'a1-main',
        label: 'نمای کامل پیراهن',
        src: STUDIO_IMAGES.princess,
        alt: 'پیراهن مجلسی پرنسسی آوان مدل رزگلد A1',
        objectPosition: '50% 48%',
        scale: 1,
      },
      {
        id: 'a1-collar',
        label: 'جزئیات یقه گلدوزی و آستین پفی',
        src: STUDIO_IMAGES.princess,
        alt: 'نمای نزدیک یقه و آستین پفی پیراهن آوان',
        objectPosition: '50% 28%',
        scale: 1.65,
      },
      {
        id: 'a1-bow',
        label: 'کمربند پاپیون ساتن طلایی',
        src: STUDIO_IMAGES.princess,
        alt: 'جزئیات کمربند پاپیونی و دکمه‌های مرواریدی',
        objectPosition: '51% 42%',
        scale: 1.85,
      },
      {
        id: 'a1-tulle',
        label: 'چین و بافت دامن توری چندلایه',
        src: STUDIO_IMAGES.princess,
        alt: 'نمای نزدیک دامن تور ابریشمی',
        objectPosition: '50% 66%',
        scale: 1.55,
      },
    ],
    highlights: [
      { icon: 'sparkles', text: 'تور ابریشمی لطیف چندلایه با ریزش سبک و پف متعادل' },
      { icon: 'heart', text: 'آستر ۱۰۰٪ نخ‌پنبه خنک و بدون حساسیت برای پوست کودک' },
      { icon: 'scissors', text: 'یقه گلدوزی‌دوزی‌شده، دکمه تزئینی و زیپ مخفی پشت' },
      { icon: 'ruler', text: 'کمربند ساتن قابل تنظیم برای فیت شدن دقیق دور کمر' },
    ],
    specs: [
      { label: 'جنس رویه', value: 'تور ابریشمی فرانسوی و ساتن مات کره' },
      { label: 'جنس آستر داخلی', value: '۱۰۰٪ نخ‌پنبه لطیف ضدحساسیت' },
      { label: 'دامنه سایز موجود', value: '۲ تا ۱۱ سال (در چهار سایز مجزا)' },
      { label: 'نحوه بسته شدن', value: 'زیپ مخفی پشت + روبان قابل تنظیم کمر' },
      { label: 'قد دامن', value: 'میدی (زیر زانو)' },
      { label: 'نگهداری و شست‌وشو', value: 'شست‌وشوی ملایم دستی با آب سرد یا خشکشویی' },
    ],
    faqs: [
      {
        question: 'آیا تور دامن پیراهن باعث خارش پاهای کودک می‌شود؟',
        answer: 'خیر، زیر تمام لایه‌های تور یک آستر نخی کامل دوخته شده تا پوست در تماس با تور قرار نگیرد.',
      },
      {
        question: 'اگر کودک بین دو سایز باشد کدام را انتخاب کنیم؟',
        answer: 'به دلیل وجود کمربند تنظیم‌پذیر در کمر، انتخاب سایز بزرگ‌تر آزادی حرکت و زمان استفاده بیشتری فراهم می‌کند.',
      },
      {
        question: 'چگونه حالت ناموجود را در این صفحه بررسی کنیم؟',
        answer: 'برای مشاهده حالت ناموجود، ترکیب رنگ کرم شامپاینی با سایز ۶ تا ۸ سال یا یاسی با سایز ۴ تا ۵ سال را انتخاب کنید.',
      },
    ],
    relatedIds: ['avan-bolero-pearl', 'avan-crown-set', 'avan-velvet-ruby', 'avan-satin-champagne'],
  },
  {
    id: 'avan-velvet-ruby',
    sku: 'AVN-VL-R20',
    nameFa: 'پیراهن مخمل و دانتل مجلسی یاقوتی',
    nameEn: 'Velvet Bloom Ruby Lace Dress',
    brand: 'Velvet Bloom',
    category: 'velvet-lace',
    shortSummary:
      'مخمل ابریشمی زرشکی یاقوتی با یقه و سرآستین دانتل شیری و پاپیون مخملی کمر مناسب مهمانی‌های پاییز و زمستان.',
    description:
      'ترکیب کلاسیک مخمل لطیف با دانتل فرانسوی شیری‌رنگ، وقار و گرمای مطبوعی برای جشن‌های خانوادگی و شب یلدا یا مهمانی‌های رسمی فصول خنک می‌سازد.',
    discountPercent: 12,
    isSpecialOffer: true,
    isNewArrival: true,
    bestsellerRank: 2,
    requiresSelectionOnCard: true,
    colors: [
      { id: 'ruby-velvet', nameFa: 'زرشکی یاقوتی', hex: '#7A1C2E' },
      { id: 'plum-velvet', nameFa: 'آلبالویی تیره', hex: '#4C1D3D', imageFilter: 'hue-rotate(305deg) contrast(1.04)' },
    ],
    optionsLabel: 'سایز (رده سنی)',
    options: [
      { id: '2-3y', label: '۲ تا ۳ سال' },
      { id: '4-6y', label: '۴ تا ۶ سال' },
      { id: '7-9y', label: '۷ تا ۹ سال' },
      { id: '10-12y', label: '۱۰ تا ۱۲ سال' },
    ],
    variants: [
      { colorId: 'ruby-velvet', optionId: '2-3y', price: 2180000, stock: 7 },
      { colorId: 'ruby-velvet', optionId: '4-6y', price: 2380000, stock: 5 },
      { colorId: 'ruby-velvet', optionId: '7-9y', price: 2580000, stock: 4 },
      { colorId: 'ruby-velvet', optionId: '10-12y', price: 2790000, stock: 3 },
      { colorId: 'plum-velvet', optionId: '2-3y', price: 2180000, stock: 3 },
      { colorId: 'plum-velvet', optionId: '4-6y', price: 2380000, stock: 0 },
      { colorId: 'plum-velvet', optionId: '7-9y', price: 2580000, stock: 2 },
      { colorId: 'plum-velvet', optionId: '10-12y', price: 2790000, stock: 0 },
    ],
    gallery: [
      {
        id: 'vl-main',
        label: 'نمای کامل پیراهن مخمل',
        src: STUDIO_IMAGES.velvet,
        alt: 'پیراهن مخمل و دانتل مجلسی یاقوتی',
        objectPosition: '50% 48%',
        scale: 1,
      },
      {
        id: 'vl-lace',
        label: 'یقه دانتل فرانسوی و پاپیون',
        src: STUDIO_IMAGES.velvet,
        alt: 'جزئیات یقه دانتل و پاپیون مخمل کمر',
        objectPosition: '50% 34%',
        scale: 1.7,
      },
      {
        id: 'vl-pleats',
        label: 'چین منظم و درخشش مخمل',
        src: STUDIO_IMAGES.velvet,
        alt: 'بافت مخمل و چین دامن',
        objectPosition: '50% 64%',
        scale: 1.55,
      },
    ],
    highlights: [
      { icon: 'layers', text: 'مخمل کشی نرم با گرماژ مناسب پاییز و زمستان' },
      { icon: 'sparkles', text: 'یقه و سرآستین مزین به دانتل برجسته شیری' },
      { icon: 'heart', text: 'آستر نخی کامل برای راحتی در تحرک و بازی' },
    ],
    specs: [
      { label: 'جنس رویه', value: 'مخمل ابریشمی لطیف با دانتل کتان' },
      { label: 'آستر', value: 'نخ‌پنبه یک‌تکه' },
      { label: 'دامنه سنی', value: '۲ تا ۱۲ سال' },
      { label: 'فصل پیشنهادی', value: 'پاییز، زمستان و اوایل بهار' },
    ],
    faqs: [
      {
        question: 'آیا پرز مخمل پس از شست‌وشو می‌ریزد یا تغییر حالت می‌دهد؟',
        answer: 'در صورت شست‌وشوی ملایم با آب سرد و بدون چنگ‌زدن یا اتوی مستقیم روی خواب مخمل، لطافت پارچه حفظ می‌شود.',
      },
    ],
    relatedIds: ['demo-dress-a1', 'avan-bolero-pearl', 'avan-crown-set', 'avan-teen-mauve'],
  },
  {
    id: 'avan-baby-ivory',
    sku: 'AVN-BB-03M',
    nameFa: 'ست مجلسی نوزادی ارگانزا و مروارید (با تل ست)',
    nameEn: 'Petit Silk Baby Ivory Set (3–24M)',
    brand: 'Petit Silk',
    category: 'baby-gown',
    shortSummary:
      'طراحی ویژه نوزادان ۳ تا ۲۴ ماه با ارگانزای ابریشمی گلدوزی‌شده، دامن نرم پنبه‌ای و تل گل‌دار هماهنگ.',
    description:
      'برای نخستین مهمانی‌ها و جشن‌های عکاسی نوزاد، لطافت و ایمنی در اولویت است. این ست شامل پیراهن ارگانزای گلدوزی‌شده با آستر پنبه‌ای و تل کشی بسیار نرم بدون فشار روی سر نوزاد است.',
    discountPercent: 10,
    isSpecialOffer: true,
    isNewArrival: true,
    bestsellerRank: 3,
    requiresSelectionOnCard: true,
    colors: [
      { id: 'ivory-pearl', nameFa: 'شیری مرواریدی', hex: '#F3EBDD' },
      { id: 'soft-blush', nameFa: 'صورتی نوزادی', hex: '#F4C9D0', imageFilter: 'hue-rotate(335deg) saturate(1.3)' },
    ],
    optionsLabel: 'سایز نوزادی',
    options: [
      { id: '3-6m', label: '۳ تا ۶ ماه' },
      { id: '6-12m', label: '۶ تا ۱۲ ماه' },
      { id: '12-18m', label: '۱۲ تا ۱۸ ماه' },
      { id: '18-24m', label: '۱۸ تا ۲۴ ماه' },
    ],
    variants: [
      { colorId: 'ivory-pearl', optionId: '3-6m', price: 1680000, stock: 8 },
      { colorId: 'ivory-pearl', optionId: '6-12m', price: 1750000, stock: 6 },
      { colorId: 'ivory-pearl', optionId: '12-18m', price: 1850000, stock: 4 },
      { colorId: 'ivory-pearl', optionId: '18-24m', price: 1920000, stock: 3 },
      { colorId: 'soft-blush', optionId: '3-6m', price: 1680000, stock: 4 },
      { colorId: 'soft-blush', optionId: '6-12m', price: 1750000, stock: 0 },
      { colorId: 'soft-blush', optionId: '12-18m', price: 1850000, stock: 2 },
      { colorId: 'soft-blush', optionId: '18-24m', price: 1920000, stock: 0 },
    ],
    gallery: [
      {
        id: 'bb-main',
        label: 'نمای کامل ست نوزادی و تل',
        src: STUDIO_IMAGES.baby,
        alt: 'ست مجلسی نوزادی ارگانزا و مروارید',
        objectPosition: '50% 50%',
        scale: 1,
      },
      {
        id: 'bb-embroidery',
        label: 'گلدوزی بالاتنه و یقه گرد',
        src: STUDIO_IMAGES.baby,
        alt: 'گلدوزی ظریف طلایی روی بالاتنه نوزادی',
        objectPosition: '50% 30%',
        scale: 1.7,
      },
      {
        id: 'bb-headband',
        label: 'تل کشی نرم همراه لباس',
        src: STUDIO_IMAGES.baby,
        alt: 'تل گل‌دار ست لباس نوزادی',
        objectPosition: '78% 85%',
        scale: 1.9,
      },
    ],
    highlights: [
      { icon: 'heart', text: 'طراحی ایمن ویژه نوزاد ۳ تا ۲۴ ماه بدون قطعات تیز یا آزاردهنده' },
      { icon: 'sparkles', text: 'همراه با تل نرم کشی ست‌شده با گلدوزی لباس' },
      { icon: 'shield', text: 'آستر تمام‌نخ ارگانیک مناسب پوست حساس نوزاد' },
    ],
    specs: [
      { label: 'رده سنی', value: '۳ تا ۲۴ ماه (۴ سایز استاندارد نوزادی)' },
      { label: 'اقلام همراه', value: 'پیراهن مجلسی + تل کشی نوزادی' },
      { label: 'جنس لایه داخلی', value: '۱۰۰٪ پنبه نرم تنفس‌پذیر' },
      { label: 'نحوه بسته شدن', value: 'دکمه‌های ظریف پشت کمر برای تعویض آسان' },
    ],
    faqs: [
      {
        question: 'آیا تل همراه ست برای سر نوزاد ۳ ماهه تنگ نیست؟',
        answer: 'کش به کار رفته در تل از نوع کش حریر بسیار منعطف است که متناسب با دور سر نوزاد تنظیم می‌شود.',
      },
    ],
    relatedIds: ['avan-baby-romper-silk', 'avan-crown-set', 'avan-toddler-blush', 'demo-dress-a1'],
  },
  {
    id: 'avan-satin-champagne',
    sku: 'AVN-ST-CH40',
    nameFa: 'پیراهن ساتن پلیسه و پاپیون شامپاینی',
    nameEn: 'Rosette Kids Champagne Satin Dress',
    brand: 'Rosette Kids',
    category: 'satin-dress',
    shortSummary:
      'ساتن ابریشمی با پیلی‌های منظم، پاپیون ساختاریافته کمر و دوخت تمیز مناسب جشن تولد و مهمانی رسمی.',
    description:
      'برای دخترانی که درخشش کلاسیک ساتن را به تورهای پرحجم ترجیح می‌دهند؛ پیلی‌های عمیق دامن حرکت زیبایی هنگام راه‌رفتن ایجاد می‌کنند و کمر پاپیون‌دار فرم ساعت‌شنی ظریفی می‌سازد.',
    discountPercent: 18,
    isSpecialOffer: true,
    isNewArrival: true,
    bestsellerRank: 4,
    requiresSelectionOnCard: true,
    colors: [
      { id: 'champagne-gold', nameFa: 'طلایی شامپاینی', hex: '#D4B483' },
      { id: 'rose-champagne', nameFa: 'رزگلد ملایم', hex: '#D8A2A6', imageFilter: 'hue-rotate(330deg) saturate(1.25)' },
    ],
    optionsLabel: 'سایز (رده سنی)',
    options: [
      { id: '4-5y', label: '۴ تا ۵ سال' },
      { id: '6-8y', label: '۶ تا ۸ سال' },
      { id: '9-11y', label: '۹ تا ۱۱ سال' },
      { id: '12-13y', label: '۱۲ تا ۱۳ سال' },
    ],
    variants: [
      { colorId: 'champagne-gold', optionId: '4-5y', price: 2290000, stock: 6 },
      { colorId: 'champagne-gold', optionId: '6-8y', price: 2490000, stock: 5 },
      { colorId: 'champagne-gold', optionId: '9-11y', price: 2690000, stock: 4 },
      { colorId: 'champagne-gold', optionId: '12-13y', price: 2890000, stock: 2 },
      { colorId: 'rose-champagne', optionId: '4-5y', price: 2290000, stock: 3 },
      { colorId: 'rose-champagne', optionId: '6-8y', price: 2490000, stock: 0 },
      { colorId: 'rose-champagne', optionId: '9-11y', price: 2690000, stock: 3 },
      { colorId: 'rose-champagne', optionId: '12-13y', price: 2890000, stock: 0 },
    ],
    gallery: [
      {
        id: 'st-main',
        label: 'نمای کامل پیراهن ساتن',
        src: STUDIO_IMAGES.satin,
        alt: 'پیراهن ساتن پلیسه شامپاینی',
        objectPosition: '50% 48%',
        scale: 1,
      },
      {
        id: 'st-bow',
        label: 'پاپیون ساختاریافته کمر',
        src: STUDIO_IMAGES.satin,
        alt: 'جزئیات پاپیون ساتن و یقه گرد',
        objectPosition: '50% 34%',
        scale: 1.7,
      },
      {
        id: 'st-pleats',
        label: 'پیلی‌های منظم دامن ساتن',
        src: STUDIO_IMAGES.satin,
        alt: 'بافت ساتن و پیلی‌های عمیق دامن',
        objectPosition: '50% 62%',
        scale: 1.6,
      },
    ],
    highlights: [
      { icon: 'sparkles', text: 'ساتن مات ابریشمی با ایستایی منظم و ضدچروک نسبی' },
      { icon: 'scissors', text: 'پیلی‌های دوقلوی دامن برای چرخش و فرم زیبا' },
      { icon: 'heart', text: 'آستر پنبه‌ای با لایه تور زیرین سبک برای حجم طبیعی' },
    ],
    specs: [
      { label: 'جنس رویه', value: 'ساتن دوشس ابریشمی' },
      { label: 'رده سنی', value: '۴ تا ۱۳ سال' },
      { label: 'مدل یقه', value: 'گرد کلاسیک با حلقه آستین راحت' },
      { label: 'نحوه شست‌وشو', value: 'خشکشویی یا بخارشوی با دمای ملایم' },
    ],
    faqs: [
      {
        question: 'آیا می‌توان زیر این پیراهن از کت بولرو استفاده کرد؟',
        answer: 'بله، به دلیل آستین حلقه‌ای تمیز، با انواع بولرو شیری و مرواریدی به‌خوبی ست می‌شود.',
      },
    ],
    relatedIds: ['avan-bolero-pearl', 'demo-dress-a1', 'avan-teen-mauve', 'avan-crown-set'],
  },
  {
    id: 'avan-teen-mauve',
    sku: 'AVN-TN-15Y',
    nameFa: 'پیراهن ماکسی حریر نوجوان مدل آتلیه',
    nameEn: 'Luna Junior Mauve Chiffon Gown (8–15Y)',
    brand: 'Luna Junior',
    category: 'teen-gown',
    shortSummary:
      'پیراهن مجلسی قد بلند ویژه دختران ۸ تا ۱۵ سال با حریر ریزش‌دار، آستین پروانه‌ای و نوار گلدوزی طلایی.',
    description:
      'طراحی‌شده اختصاصی برای دختران نوجوان ۸ تا ۱۵ سال تا در عروسی‌ها و مهمانی‌های رسمی، ظاهری متین، امروزی و هم‌قد سن خود داشته باشند؛ با بالاتنه پیلی‌دار، نوار کمر طلایی و دامن حریر سبک.',
    discountPercent: 10,
    isSpecialOffer: true,
    isNewArrival: true,
    bestsellerRank: 5,
    requiresSelectionOnCard: true,
    colors: [
      { id: 'dusty-mauve', nameFa: 'مخملی موو (رز چرک)', hex: '#A57B87' },
      { id: 'vintage-rose', nameFa: 'گلابه‌تی تیره', hex: '#8F5869', imageFilter: 'contrast(1.06) saturate(1.15)' },
    ],
    optionsLabel: 'سایز نوجوان',
    options: [
      { id: '8-9y', label: '۸ تا ۹ سال' },
      { id: '10-11y', label: '۱۰ تا ۱۱ سال' },
      { id: '12-13y', label: '۱۲ تا ۱۳ سال' },
      { id: '14-15y', label: '۱۴ تا ۱۵ سال' },
    ],
    variants: [
      { colorId: 'dusty-mauve', optionId: '8-9y', price: 3150000, stock: 5 },
      { colorId: 'dusty-mauve', optionId: '10-11y', price: 3350000, stock: 6 },
      { colorId: 'dusty-mauve', optionId: '12-13y', price: 3550000, stock: 4 },
      { colorId: 'dusty-mauve', optionId: '14-15y', price: 3750000, stock: 3 },
      { colorId: 'vintage-rose', optionId: '8-9y', price: 3150000, stock: 3 },
      { colorId: 'vintage-rose', optionId: '10-11y', price: 3350000, stock: 0 },
      { colorId: 'vintage-rose', optionId: '12-13y', price: 3550000, stock: 2 },
      { colorId: 'vintage-rose', optionId: '14-15y', price: 3750000, stock: 0 },
    ],
    gallery: [
      {
        id: 'tn-main',
        label: 'نمای تمام‌قد پیراهن نوجوان',
        src: STUDIO_IMAGES.teen,
        alt: 'پیراهن ماکسی حریر نوجوان مدل آتلیه',
        objectPosition: '56% 48%',
        scale: 1.18,
      },
      {
        id: 'tn-bodice',
        label: 'جزئیات بالاتنه و کمر گلدوزی طلایی',
        src: STUDIO_IMAGES.teen,
        alt: 'نمای نزدیک بالاتنه پیلی‌دار و آستین پروانه‌ای',
        objectPosition: '56% 24%',
        scale: 2.1,
      },
      {
        id: 'tn-skirt',
        label: 'ریزش دامن حریر و نوار طلایی',
        src: STUDIO_IMAGES.teen,
        alt: 'ریزش بلند حریر روی دامن ماکسی نوجوان',
        objectPosition: '56% 68%',
        scale: 1.75,
      },
    ],
    highlights: [
      { icon: 'ruler', text: 'الگوی اختصاصی اندام نوجوان ۸ تا ۱۵ سال (نه کودکانه و نه بزرگسال)' },
      { icon: 'sparkles', text: 'نوار گلدوزی طلایی روی کمر و آستین پروانه‌ای ریزش‌دار' },
      { icon: 'layers', text: 'حریر ژورژت دولایه با آستر هم‌رنگ بدون نیاز به زیرپوش اضافه' },
    ],
    specs: [
      { label: 'جنس رویه', value: 'حریر ژورژت لطیف با خرجکار گلدوزی' },
      { label: 'آستر', value: 'ساتن کرپ مات خنک' },
      { label: 'رده سنی', value: '۸ تا ۱۵ سال' },
      { label: 'قد لباس', value: 'ماکسی (روی قوزک پا)' },
    ],
    faqs: [
      {
        question: 'آیا یقه لباس برای دختران نوجوان مناسب و پوشیده است؟',
        answer: 'بله، الگوی یقه با برش متعادل نوجوان طراحی شده و کاملاً استاندارد مهمانی‌های خانوادگی است.',
      },
    ],
    relatedIds: ['avan-satin-champagne', 'avan-bolero-pearl', 'avan-crown-set', 'demo-dress-a1'],
  },
  {
    id: 'avan-bolero-pearl',
    sku: 'AVN-BL-P12',
    nameFa: 'کت بولرو مجلسی مرواریددوزی آوان',
    nameEn: 'AVAN Pearl Trim Party Bolero',
    brand: 'AVAN Atelier',
    category: 'bolero-cape',
    shortSummary:
      'کت کوتاه مجلسی تکمیل‌کننده پیراهن‌های آستین‌پفی و بدون آستین با حاشیه مروارید و بند ظریف جلو.',
    description:
      'بولرو مجلسی آوان برای کامل‌کردن استایل مهمانی در سالن‌های خنک یا فصل بهار و پاییز طراحی شده است و با پیراهن‌های توری، ساتن و مخمل هماهنگی کامل دارد.',
    discountPercent: 0,
    isNewArrival: true,
    bestsellerRank: 6,
    requiresSelectionOnCard: false,
    colors: [
      { id: 'ivory-silk', nameFa: 'شیری کرم', hex: '#F5EFE6' },
      { id: 'blush-pink', nameFa: 'صورتی چرک روشن', hex: '#E6B9C0' },
    ],
    optionsLabel: 'سایز (رده سنی)',
    options: [
      { id: '2-5y', label: '۲ تا ۵ سال' },
      { id: '6-10y', label: '۶ تا ۱۰ سال' },
      { id: '11-15y', label: '۱۱ تا ۱۵ سال' },
    ],
    variants: [
      { colorId: 'ivory-silk', optionId: '2-5y', price: 890000, stock: 10 },
      { colorId: 'ivory-silk', optionId: '6-10y', price: 960000, stock: 8 },
      { colorId: 'ivory-silk', optionId: '11-15y', price: 1050000, stock: 5 },
      { colorId: 'blush-pink', optionId: '2-5y', price: 890000, stock: 6 },
      { colorId: 'blush-pink', optionId: '6-10y', price: 960000, stock: 4 },
      { colorId: 'blush-pink', optionId: '11-15y', price: 1050000, stock: 0 },
    ],
    gallery: [
      {
        id: 'bl-front',
        label: 'نمای کامل کت بولرو',
        vectorKey: 'bolero-cape',
        vectorView: 'front',
        alt: 'کت بولرو مجلسی مرواریددوزی آوان',
      },
      {
        id: 'bl-detail',
        label: 'جزئیات مرواریددوزی یقه',
        vectorKey: 'bolero-cape',
        vectorView: 'detail',
        alt: 'جزئیات حاشیه مروارید و بند جلو',
      },
      {
        id: 'bl-match',
        label: 'ست پیشنهادی با پیراهن ساتن',
        src: STUDIO_IMAGES.satin,
        alt: 'هماهنگی بولرو با پیراهن مجلسی ساتن',
        objectPosition: '50% 34%',
        scale: 1.4,
      },
    ],
    highlights: [
      { icon: 'sparkles', text: 'مرواریددوزی دست‌دوز روی یقه جلو' },
      { icon: 'heart', text: 'آستر ساتن نرم روی درزها بدون تماس خشن با بازو' },
      { icon: 'layers', text: 'مناسب ست‌کردن با تمام پیراهن‌های مجلسی ۲ تا ۱۵ سال' },
    ],
    specs: [
      { label: 'جنس پارچه', value: 'کرپ کش لطیف مجلسی با آستر ساتن' },
      { label: 'دامنه سنی', value: '۲ تا ۱۵ سال (در سه رده سایز)' },
      { label: 'نوع بسته شدن', value: 'بند و مروارید تک‌دکمه جلو' },
    ],
    faqs: [
      {
        question: 'آیا بولرو روی آستین‌های پفی هم قرار می‌گیرد؟',
        answer: 'حلقه آستین این مدل کمی آزاد طراحی شده تا برای پیراهن‌های حلقه‌ای و آستین‌کوتاه کاملاً راحت باشد.',
      },
    ],
    relatedIds: ['demo-dress-a1', 'avan-satin-champagne', 'avan-teen-mauve', 'avan-crown-set'],
  },
  {
    id: 'avan-crown-set',
    sku: 'AVN-AC-CR1',
    nameFa: 'ست تاج گل، تل مخمل و پاپیون مجلسی آوان',
    nameEn: 'AVAN Pearl & Velvet Hair Accessory Set',
    brand: 'AVAN Atelier',
    category: 'hair-accessories',
    shortSummary:
      'پک کامل اکسسوری مو شامل تل مرواریدی ظریف و پاپیون مخمل روبان‌دار مناسب ۳ ماه تا ۱۵ سال.',
    description:
      'برای تکمیل استایل مجلسی بدون نیاز به جست‌وجوی جداگانه؛ تل مرواریدی انعطاف‌پذیر سر را نمی‌فشارد و گیره پاپیون مخملی با رنگ‌های کلکسیون آوان هماهنگ است.',
    discountPercent: 15,
    isNewArrival: true,
    requiresSelectionOnCard: true,
    colors: [
      { id: 'blush-gold', nameFa: 'صورتی و طلایی', hex: '#C87988' },
      { id: 'ruby-velvet', nameFa: 'زرشکی مخملی', hex: '#7A283B' },
    ],
    optionsLabel: 'نوع پکیج',
    options: [
      { id: 'baby-soft', label: 'نسخه کشی نوزادی (۳ تا ۲۴ ماه)' },
      { id: 'kids-teen', label: 'نسخه تل و گیره (۲ تا ۱۵ سال)' },
    ],
    variants: [
      { colorId: 'blush-gold', optionId: 'baby-soft', price: 480000, stock: 14 },
      { colorId: 'blush-gold', optionId: 'kids-teen', price: 540000, stock: 12 },
      { colorId: 'ruby-velvet', optionId: 'baby-soft', price: 480000, stock: 8 },
      { colorId: 'ruby-velvet', optionId: 'kids-teen', price: 540000, stock: 0 },
    ],
    gallery: [
      {
        id: 'ac-front',
        label: 'نمای کامل ست تل و پاپیون',
        vectorKey: 'hair-accessories',
        vectorView: 'front',
        alt: 'ست تاج گل و پاپیون مخمل آوان',
      },
      {
        id: 'ac-angle',
        label: 'جزئیات مروارید روی تل',
        vectorKey: 'hair-accessories',
        vectorView: 'angle',
        alt: 'نمای نزدیک تل مرواریدی',
      },
      {
        id: 'ac-baby',
        label: 'نمای ست روی لباس مجلسی',
        src: STUDIO_IMAGES.baby,
        alt: 'ست تل در کنار پیراهن مجلسی',
        objectPosition: '76% 85%',
        scale: 1.7,
      },
    ],
    highlights: [
      { icon: 'sparkles', text: 'مرواریدهای سبک با نصب ایمن و مقاوم' },
      { icon: 'heart', text: 'روکش روبان نرم در قسمت پشت گوش بدون ایجاد فشار' },
    ],
    specs: [
      { label: 'اجزای پک', value: '۱ عدد تل مرواریدی + ۱ عدد گیره پاپیون مخمل' },
      { label: 'مناسب رده سنی', value: '۳ ماه تا ۱۵ سال (در دو سایز انتخابی)' },
    ],
    faqs: [
      {
        question: 'تفاوت نسخه نوزادی و ۲ تا ۱۵ سال در چیست؟',
        answer: 'نسخه نوزادی دارای بند کشی بسیار نرم حریر است، در حالی که نسخه ۲ تا ۱۵ سال با شاسی تل منعطف و گیره پوشیده‌شده عرضه می‌شود.',
      },
    ],
    relatedIds: ['demo-dress-a1', 'avan-baby-ivory', 'avan-velvet-ruby', 'avan-bolero-pearl'],
  },
  {
    id: 'avan-toddler-blush',
    sku: 'AVN-TD-B04',
    nameFa: 'پیراهن عروسکی پاپیون‌دار خردسال مدل شکوفه',
    nameEn: 'Rosette Kids Blossom Tulle Dress',
    brand: 'Rosette Kids',
    category: 'toddler-dress',
    shortSummary:
      'پیراهن مهمانی توری پلکانی با شکوفه‌های برجسته و بند رکابی چین‌دار ویژه خردسال ۱ تا ۶ سال.',
    description:
      'مدلی شاداب و سبک برای جشن‌های بهار و تابستان و مراسم تولد کودکان ۱ تا ۶ سال؛ دامن تور چندطبقه با گل‌های ریز گلدوزی‌شده در حرکت جلوه‌ای چشم‌نواز دارد.',
    discountPercent: 0,
    isNewArrival: true,
    requiresSelectionOnCard: false,
    colors: [
      { id: 'petal-blush', nameFa: 'صورتی گلبرگی', hex: '#E8A5AE' },
    ],
    optionsLabel: 'سایز خردسال',
    options: [
      { id: '1-2y', label: '۱ تا ۲ سال' },
      { id: '3-4y', label: '۳ تا ۴ سال' },
      { id: '5-6y', label: '۵ تا ۶ سال' },
    ],
    variants: [
      { colorId: 'petal-blush', optionId: '1-2y', price: 2150000, stock: 6 },
      { colorId: 'petal-blush', optionId: '3-4y', price: 2290000, stock: 7 },
      { colorId: 'petal-blush', optionId: '5-6y', price: 2450000, stock: 4 },
    ],
    gallery: [
      {
        id: 'td-main',
        label: 'نمای کامل پیراهن شکوفه',
        src: STUDIO_IMAGES.hero,
        alt: 'پیراهن عروسکی پاپیون‌دار خردسال مدل شکوفه',
        objectPosition: '18% 52%',
        scale: 1.55,
      },
      {
        id: 'td-bodice',
        label: 'جزئیات بند چین‌دار و کمر',
        src: STUDIO_IMAGES.hero,
        alt: 'بالاتنه چین‌دار توری پیراهن شکوفه',
        objectPosition: '21% 32%',
        scale: 2.3,
      },
      {
        id: 'td-skirt',
        label: 'شکوفه‌دوزی روی لایه‌های تور',
        src: STUDIO_IMAGES.hero,
        alt: 'گلدوزی شکوفه‌های صورتی روی تور',
        objectPosition: '20% 68%',
        scale: 2.2,
      },
    ],
    highlights: [
      { icon: 'sparkles', text: 'دامن تور پلکانی با شکوفه‌دوزی برجسته' },
      { icon: 'heart', text: 'خنک و سبک برای مهمانی‌های بهاره و تابستانی' },
    ],
    specs: [
      { label: 'جنس رویه', value: 'تور ابریشمی نرم با گلدوزی سه‌بعدی' },
      { label: 'رده سنی', value: '۱ تا ۶ سال' },
      { label: 'آستر', value: 'وال نخی لطیف' },
    ],
    faqs: [
      {
        question: 'آیا گل‌های روی دامن قابل شست‌وشو هستند؟',
        answer: 'بله، تمام شکوفه‌ها با دوخت مستحکم متصل شده‌اند و در شست‌وشوی ملایم دستی ثابت می‌مانند.',
      },
    ],
    relatedIds: ['demo-dress-a1', 'avan-crown-set', 'avan-baby-ivory', 'avan-bolero-pearl'],
  },
  {
    id: 'avan-velvet-classic',
    sku: 'AVN-VL-C10',
    nameFa: 'پیراهن مجلسی کلاسیک یقه دانتل دخترانه (۶ تا ۱۴ سال)',
    nameEn: 'Velvet Bloom Classic Collar Gown',
    brand: 'Velvet Bloom',
    category: 'velvet-lace',
    shortSummary:
      'پیراهن آستین‌بلند مخمل کبریتی لطیف با یقه انگلیسی دانتل و دکمه‌های مرواریدی ویژه ۶ تا ۱۴ سال.',
    description:
      'انتخابی موقر برای مهمانی‌های رسمی پاییز و زمستان در سنین مدرسه و نوجوانی. آستین بلند و پارچه مخمل باکیفیت بدون نیاز به کت اضافه قابل استفاده است.',
    discountPercent: 10,
    isNewArrival: false,
    requiresSelectionOnCard: false,
    colors: [
      { id: 'terracotta-rose', nameFa: 'عنابی مخملی', hex: '#7D3C3A' },
    ],
    optionsLabel: 'سایز (رده سنی)',
    options: [
      { id: '6-8y', label: '۶ تا ۸ سال' },
      { id: '9-11y', label: '۹ تا ۱۱ سال' },
      { id: '12-14y', label: '۱۲ تا ۱۴ سال' },
    ],
    variants: [
      { colorId: 'terracotta-rose', optionId: '6-8y', price: 2590000, stock: 5 },
      { colorId: 'terracotta-rose', optionId: '9-11y', price: 2790000, stock: 4 },
      { colorId: 'terracotta-rose', optionId: '12-14y', price: 2990000, stock: 3 },
    ],
    gallery: [
      {
        id: 'vc-main',
        label: 'نمای کامل پیراهن آستین‌بلند',
        src: STUDIO_IMAGES.hero,
        alt: 'پیراهن مجلسی کلاسیک یقه دانتل دخترانه',
        objectPosition: '82% 52%',
        scale: 1.55,
      },
      {
        id: 'vc-collar',
        label: 'یقه دانتل و دکمه مرواریدی',
        src: STUDIO_IMAGES.hero,
        alt: 'جزئیات یقه دانتل و دکمه‌های سینه',
        objectPosition: '80% 31%',
        scale: 2.35,
      },
      {
        id: 'vc-skirt',
        label: 'چین منظم دامن مخمل',
        src: STUDIO_IMAGES.hero,
        alt: 'دامن پیلی‌خورده مخمل',
        objectPosition: '80% 68%',
        scale: 2.1,
      },
    ],
    highlights: [
      { icon: 'layers', text: 'آستین‌بلند مناسب هوای خنک بدون نیاز به رویه اضافه' },
      { icon: 'sparkles', text: 'دکمه‌های مرواریدی و یقه دانتل کلاسیک' },
    ],
    specs: [
      { label: 'جنس رویه', value: 'مخمل کبریتی ابریشمی ریزبافت' },
      { label: 'رده سنی', value: '۶ تا ۱۴ سال' },
      { label: 'آستین', value: 'بلند با سرآستین کش‌دوزی مخفی' },
    ],
    faqs: [
      {
        question: 'آیا دکمه‌های جلوی پیراهن باز می‌شوند؟',
        answer: 'دکمه‌ها تزئینی هستند و باز و بسته کردن لباس از طریق زیپ مخفی پشت انجام می‌شود.',
      },
    ],
    relatedIds: ['avan-velvet-ruby', 'avan-teen-mauve', 'avan-crown-set', 'demo-dress-a1'],
  },
  {
    id: 'avan-baby-romper-silk',
    sku: 'AVN-BB-S18',
    nameFa: 'پیراهن مجلسی ساتن و گلدوزی طلایی (۱ تا ۸ سال)',
    nameEn: 'Petit Silk Golden Embroidery Dress',
    brand: 'Petit Silk',
    category: 'satin-dress',
    shortSummary:
      'پیراهن آستین‌پفی شیری با حاشیه گلدوزی طلایی و پاپیون پهن ساتن در کمر.',
    description:
      'ترکیب رنگ شیری و طلایی گرم، انتخابی همه‌پسند برای جشن عقد و عروسی، جشن دندانی و عکاسی خانوادگی است.',
    discountPercent: 0,
    isNewArrival: false,
    requiresSelectionOnCard: false,
    colors: [
      { id: 'ivory-gold', nameFa: 'شیری و طلایی', hex: '#DFC592' },
    ],
    optionsLabel: 'سایز (رده سنی)',
    options: [
      { id: '1-2y', label: '۱ تا ۲ سال' },
      { id: '3-5y', label: '۳ تا ۵ سال' },
      { id: '6-8y', label: '۶ تا ۸ سال' },
    ],
    variants: [
      { colorId: 'ivory-gold', optionId: '1-2y', price: 2250000, stock: 5 },
      { colorId: 'ivory-gold', optionId: '3-5y', price: 2450000, stock: 6 },
      { colorId: 'ivory-gold', optionId: '6-8y', price: 2650000, stock: 4 },
    ],
    gallery: [
      {
        id: 'sg-main',
        label: 'نمای کامل پیراهن شیری طلایی',
        src: STUDIO_IMAGES.hero,
        alt: 'پیراهن مجلسی ساتن و گلدوزی طلایی',
        objectPosition: '50% 48%',
        scale: 1.65,
      },
      {
        id: 'sg-bow',
        label: 'پاپیون پهن ساتن طلایی',
        src: STUDIO_IMAGES.hero,
        alt: 'پاپیون ساتن طلایی کمر و آستین پفی',
        objectPosition: '50% 41%',
        scale: 2.35,
      },
      {
        id: 'sg-hem',
        label: 'حاشیه گلدوزی پایین دامن',
        src: STUDIO_IMAGES.hero,
        alt: 'گلدوزی طلایی حاشیه دامن',
        objectPosition: '50% 62%',
        scale: 2.2,
      },
    ],
    highlights: [
      { icon: 'sparkles', text: 'حاشیه گلدوزی طلایی در پایین دامن و سرآستین پفی' },
      { icon: 'heart', text: 'آستر نخی کامل با پاپیون جداشونده کمر' },
    ],
    specs: [
      { label: 'جنس رویه', value: 'ساتن کرپ ابریشمی با گلدوزی نخ متالیک نرم' },
      { label: 'رده سنی', value: '۱ تا ۸ سال' },
      { label: 'آستر', value: '۱۰۰٪ پنبه' },
    ],
    faqs: [
      {
        question: 'آیا پاپیون کمر برای شست‌وشو جدا می‌شود؟',
        answer: 'بله، کمربند ساتن به صورت جداگانه بسته می‌شود و هنگام شست‌وشو قابل بازکردن است.',
      },
    ],
    relatedIds: ['avan-baby-ivory', 'avan-satin-champagne', 'avan-bolero-pearl', 'demo-dress-a1'],
  },
];

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function getProductMinPriceInfo(product: Product): {
  basePrice: number;
  finalPrice: number;
  hasStock: boolean;
} {
  const inStockVariants = product.variants.filter((v) => v.stock > 0);
  const pool = inStockVariants.length > 0 ? inStockVariants : product.variants;
  const minBase = Math.min(...pool.map((v) => v.price));
  const discount = product.discountPercent;
  const finalPrice =
    discount > 0 ? Math.round((minBase * (100 - discount)) / 100) : minBase;
  return {
    basePrice: minBase,
    finalPrice,
    hasStock: inStockVariants.length > 0,
  };
}
