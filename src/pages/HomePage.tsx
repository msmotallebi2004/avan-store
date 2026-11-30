import React from 'react';
import {
  ArrowLeft,
  Sparkles,
  Flame,
  TrendingUp,
  BookOpen,
  X,
  SlidersHorizontal,
} from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import {
  CATEGORIES,
  CategoryId,
  PRODUCTS,
  Product,
  BRAND_PARTNERS,
  MAGAZINE_ARTICLES,
  MagazineArticle,
  STUDIO_IMAGES,
  getProductMinPriceInfo,
} from '../data/storeData';
import { formatToman, toPersianDigits } from '../utils/format';
import { ProductVisual } from '../components/ProductVisual';
import { ProductCard } from '../components/ProductCard';

interface HomePageProps {
  activeCategory: CategoryId | 'all';
  activeGroup: 'none' | 'baby-toddler' | 'teen-accessories';
  activeBrand: string | null;
  onSelectCategory: (category: CategoryId | 'all') => void;
  onSelectBrand: (brand: string | null) => void;
  onResetFilters: () => void;
  onNavigateProduct: (productId: string) => void;
  onQuickAdd: (product: Product) => void;
  onOpenArticle: (article: MagazineArticle) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  activeCategory,
  activeGroup,
  activeBrand,
  onSelectCategory,
  onSelectBrand,
  onResetFilters,
  onNavigateProduct,
  onQuickAdd,
  onOpenArticle,
}) => {
  const specialOffers = PRODUCTS.filter((p) => p.isSpecialOffer).slice(0, 5);
  const newArrivals = PRODUCTS.filter((p) => p.isNewArrival).slice(0, 8);
  const bestsellers = PRODUCTS.filter((p) => typeof p.bestsellerRank === 'number').sort(
    (a, b) => (a.bestsellerRank ?? 99) - (b.bestsellerRank ?? 99)
  );

  const hasActiveFilter =
    activeCategory !== 'all' || activeGroup !== 'none' || activeBrand !== null;

  const filteredProducts = PRODUCTS.filter((p) => {
    if (activeBrand && p.brand !== activeBrand) return false;
    if (activeCategory !== 'all' && p.category !== activeCategory) return false;
    if (activeGroup === 'baby-toddler') {
      return ['baby-gown', 'toddler-dress', 'party-dress'].includes(p.category);
    }
    if (activeGroup === 'teen-accessories') {
      return ['teen-gown', 'satin-dress', 'bolero-cape', 'hair-accessories'].includes(p.category);
    }
    return true;
  });

  const activeFilterTitle = (() => {
    if (activeBrand) return `مدل‌های مجموعه ${activeBrand}`;
    if (activeCategory !== 'all') {
      return `دسته: ${CATEGORIES.find((c) => c.id === activeCategory)?.title ?? ''}`;
    }
    if (activeGroup === 'baby-toddler') return 'مدل‌های نوزادی و خردسال (۳ ماه تا ۷ سال)';
    if (activeGroup === 'teen-accessories') return 'مدل‌های نوجوان (۸ تا ۱۵ سال) و اکسسوری';
    return '';
  })();

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <main className="w-full px-3 sm:px-6 pb-4">
      <div className="max-w-[1280px] mx-auto space-y-10 sm:space-y-12">
        {/* الف) دسته‌بندی‌های دایره‌ای (۸ دسته با حلقه رنگی برند) */}
        <section aria-label="دسته‌بندی‌های فروشگاه" className="pt-2">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base sm:text-lg font-bold text-[var(--brand-text)]">
              دسته‌بندی لباس‌های مجلسی
            </h2>
            {hasActiveFilter && (
              <button
                type="button"
                onClick={onResetFilters}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--brand-primary)] hover:underline cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                <span>نمایش همه</span>
              </button>
            )}
          </div>

          <div className="flex lg:grid lg:grid-cols-8 gap-4 sm:gap-5 overflow-x-auto lg:overflow-visible no-scrollbar pb-2 lg:pb-0 snap-x">
            {CATEGORIES.map((cat) => {
              const isSelected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onSelectCategory(isSelected ? 'all' : cat.id)}
                  className="group shrink-0 w-[86px] sm:w-[98px] lg:w-auto flex flex-col items-center text-center gap-2.5 snap-start cursor-pointer focus-visible:outline-none"
                >
                  <div
                    className={`w-[78px] h-[78px] sm:w-[88px] sm:h-[88px] rounded-full p-[3px] transition-all duration-200 ${
                      isSelected ? 'scale-105 shadow-md' : 'group-hover:scale-105'
                    }`}
                    style={{
                      background: isSelected
                        ? 'linear-gradient(135deg, var(--brand-primary), var(--brand-secondary))'
                        : 'linear-gradient(135deg, color-mix(in srgb, var(--brand-primary) 75%, white), color-mix(in srgb, var(--brand-secondary) 80%, white))',
                    }}
                  >
                    <div className="w-full h-full rounded-full bg-white p-1 overflow-hidden">
                      <ProductVisual
                        src={cat.imageSrc}
                        alt={cat.title}
                        objectPosition={cat.imageObjectPos}
                        vectorKey={cat.vectorKey}
                        className="w-full h-full rounded-full"
                        imgClassName={cat.imageScale ?? ''}
                      />
                    </div>
                  </div>
                  <span
                    className={`text-xs sm:text-[13px] font-semibold leading-tight transition-colors ${
                      isSelected
                        ? 'text-[var(--brand-primary)] font-bold'
                        : 'text-[var(--brand-text)] group-hover:text-[var(--brand-primary)]'
                    }`}
                  >
                    {cat.title}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* بخش نتایج فیلترشده در صورت انتخاب دسته یا مجموعه */}
        {hasActiveFilter && (
          <section
            id="filtered-catalog"
            aria-label="محصولات فیلترشده"
            className="bg-[var(--brand-surface)] rounded-3xl border border-[var(--brand-border)] p-5 sm:p-6 shadow-xs"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 mb-5 pb-4 border-b border-[#F4E9EB]">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[var(--brand-primary-soft)] text-[var(--brand-primary)] flex items-center justify-center">
                  <SlidersHorizontal className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-[var(--brand-text)]">
                    {activeFilterTitle}
                  </h2>
                  <p className="text-xs text-[var(--brand-muted)] tabular-nums">
                    {toPersianDigits(filteredProducts.length)} مدل منطبق با انتخاب شما
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onResetFilters}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[var(--brand-border)] text-xs font-semibold text-[var(--brand-text)] hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)] transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
                <span>حذف فیلتر</span>
              </button>
            </div>

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onNavigateProduct={onNavigateProduct}
                    onQuickAdd={onQuickAdd}
                  />
                ))}
              </div>
            ) : (
              <div className="py-10 text-center text-sm text-[var(--brand-muted)]">
                مدلی در این فیلتر ثبت نشده است.
              </div>
            )}
          </section>
        )}

        {/* ب) بنر اصلی (Hero Banner) */}
        <section
          aria-label={`بنر اصلی ${BRAND_CONFIG.nameFa}`}
          className="relative overflow-hidden rounded-[28px] sm:rounded-[32px] text-white shadow-lg"
          style={{
            background:
              'linear-gradient(125deg, var(--brand-dark) 0%, #3E222B 52%, #59333F 100%)',
          }}
        >
          {/* Ambient Brand Graphics */}
          <div
            className="pointer-events-none absolute -top-28 -right-20 w-80 h-80 rounded-full opacity-35 blur-3xl"
            style={{ background: 'var(--brand-primary)' }}
          />
          <div
            className="pointer-events-none absolute -bottom-24 left-1/3 w-72 h-72 rounded-full opacity-30 blur-3xl"
            style={{ background: 'var(--brand-secondary)' }}
          />
          <div className="pointer-events-none absolute top-6 left-6 w-28 h-28 rounded-full border border-white/15" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* HTML Hero Content */}
            <div className="lg:col-span-6 p-7 sm:p-10 lg:p-12 flex flex-col justify-center items-start gap-5">
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-wide text-[#F7D5D8]">
                <Sparkles className="w-4 h-4 text-[#E3BC73]" />
                <span>
                  {BRAND_CONFIG.nameFa} · {BRAND_CONFIG.domain}
                </span>
              </div>

              <h1
                className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold leading-[1.3] text-white"
                style={{ textWrap: 'balance' }}
              >
                {BRAND_CONFIG.hero.headline}
              </h1>

              <p className="text-sm sm:text-base text-[#F7E8EA]/95 leading-7 max-w-md">
                {BRAND_CONFIG.hero.subtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => scrollToSection('special-offers')}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl font-bold text-sm text-white shadow-md hover:brightness-110 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  style={{
                    background:
                      'linear-gradient(135deg, var(--brand-primary), var(--brand-secondary))',
                  }}
                >
                  <span>{BRAND_CONFIG.hero.ctaLabel}</span>
                  <ArrowLeft className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onNavigateProduct('demo-dress-a1')}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-2xl border border-white/25 bg-white/10 hover:bg-white/15 text-sm font-semibold text-white transition-colors cursor-pointer"
                >
                  <span>مشاهده پیراهن شاخص {BRAND_CONFIG.nameFa}</span>
                </button>
              </div>
            </div>

            {/* Hero Composite Visual */}
            <div className="lg:col-span-6 relative min-h-[250px] sm:min-h-[330px] lg:min-h-[410px]">
              <img
                src={STUDIO_IMAGES.hero}
                alt={`کلکسیون لباس مجلسی دخترانه ${BRAND_CONFIG.nameFa}`}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center lg:h-full"
              />
              <div
                className="pointer-events-none absolute inset-0 lg:bg-gradient-to-l lg:from-[#3E222B] lg:via-[#3E222B]/25 lg:to-transparent bg-gradient-to-t from-[#3E222B]/80 via-transparent to-transparent"
                aria-hidden="true"
              />
            </div>
          </div>
        </section>

        {/* ج) پیشنهادهای ویژه (بخش تیره با ۵ کارت سفید دورگرد) */}
        <section
          id="special-offers"
          aria-label="پیشنهادهای ویژه"
          className="relative overflow-hidden rounded-[28px] sm:rounded-[32px] p-5 sm:p-7 lg:p-8"
          style={{
            background:
              'linear-gradient(145deg, var(--brand-dark) 0%, #3A2029 65%, #512C37 100%)',
          }}
        >
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div className="flex items-center gap-3">
              <div
                className="w-11 h-11 rounded-2xl flex items-center justify-center text-white shadow-sm"
                style={{
                  background:
                    'linear-gradient(135deg, var(--brand-primary), var(--brand-secondary))',
                }}
              >
                <Flame className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg sm:text-xl font-extrabold text-white">
                  پیشنهادهای ویژه {BRAND_CONFIG.nameFa}
                </h2>
                <p className="text-xs text-[#EED9DD] mt-0.5">
                  منتخب مدل‌های مجلسی تخفیف‌دار از ۳ ماه نوزادی تا ۱۵ سال نوجوان
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => scrollToSection('new-arrivals')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-xs font-semibold text-white transition-colors cursor-pointer"
            >
              <span>مشاهده تازه‌رسیده‌ها</span>
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4">
            {specialOffers.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onNavigateProduct={onNavigateProduct}
                onQuickAdd={onQuickAdd}
                compact
              />
            ))}
          </div>
        </section>

        {/* د) سه بنر تبلیغاتی اختصاصی */}
        <section aria-label="بنرهای تبلیغاتی اختصاصی" className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5">
          {/* بنر ۱: پیراهن‌های توری و پرنسسی */}
          <div
            onClick={() => onSelectCategory('party-dress')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && onSelectCategory('party-dress')}
            className="group relative overflow-hidden rounded-3xl p-6 text-white min-h-[225px] flex flex-col justify-between cursor-pointer transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]"
            style={{
              background:
                'linear-gradient(135deg, #6E4E19 0%, var(--brand-primary) 100%)',
            }}
          >
            <div className="relative z-10 max-w-[58%] space-y-2">
              <span className="text-[11px] font-semibold text-[#FCECD2] block">
                کلکسیون پرنسسی و توری
              </span>
              <h3 className="text-lg sm:text-xl font-extrabold leading-snug">
                درخشش در هر جشن و مهمانی
              </h3>
              <p className="text-xs text-[#F9E7CB]/90 leading-5">
                تور ابریشمی چندلایه با آستر نخ‌پنبه خنک
              </p>
              <span className="inline-flex items-center gap-1 pt-2 text-xs font-bold text-white group-hover:gap-2 transition-all">
                <span>مشاهده پیراهن‌های پرنسسی</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </span>
            </div>
            <div className="absolute left-3 bottom-3 w-32 h-28 sm:w-36 sm:h-32 rounded-2xl overflow-hidden border border-white/25 shadow-lg bg-white">
              <ProductVisual
                src={STUDIO_IMAGES.princess}
                alt="پیراهن پرنسسی توری"
                className="w-full h-full"
                imgClassName="group-hover:scale-105"
              />
            </div>
          </div>

          {/* بنر ۲: مجلسی نوزادی ۳ تا ۲۴ ماه */}
          <div
            onClick={() => onSelectCategory('baby-gown')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && onSelectCategory('baby-gown')}
            className="group relative overflow-hidden rounded-3xl p-6 text-white min-h-[225px] flex flex-col justify-between cursor-pointer transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]"
            style={{
              background:
                'linear-gradient(135deg, var(--brand-dark) 0%, #4E2B37 100%)',
            }}
          >
            <div className="relative z-10 max-w-[58%] space-y-2">
              <span className="text-[11px] font-semibold text-[#F7D5D8] block">
                سایز ۳ تا ۲۴ ماه
              </span>
              <h3 className="text-lg sm:text-xl font-extrabold leading-snug">
                لطافت بی‌نظیر برای کوچولوها
              </h3>
              <p className="text-xs text-[#EED9DD] leading-5">
                ست‌های نوزادی ارگانزا همراه با تل نرم
              </p>
              <span className="inline-flex items-center gap-1 pt-2 text-xs font-bold text-[#F7D5D8] group-hover:gap-2 transition-all">
                <span>مشاهده مجلسی نوزادی</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </span>
            </div>
            <div className="absolute left-3 top-1/2 -translate-y-1/2 w-32 h-32 rounded-full overflow-hidden border-2 border-[#F7D5D8]/60 shadow-lg bg-white">
              <ProductVisual
                src={STUDIO_IMAGES.baby}
                alt="ست مجلسی نوزادی"
                className="w-full h-full"
                imgClassName="group-hover:scale-105"
              />
            </div>
          </div>

          {/* بنر ۳: مجلسی نوجوان ۸ تا ۱۵ سال */}
          <div
            onClick={() => onSelectCategory('teen-gown')}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && onSelectCategory('teen-gown')}
            className="group relative overflow-hidden rounded-3xl p-6 min-h-[225px] flex flex-col justify-between border border-[var(--brand-border)] cursor-pointer transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]"
            style={{
              background:
                'linear-gradient(135deg, #FBEFF1 0%, #FBF6EC 65%, #FFFFFF 100%)',
            }}
          >
            <div className="relative z-10 max-w-[58%] space-y-2">
              <span className="text-[11px] font-bold text-[var(--brand-primary)] block">
                سایز ۸ تا ۱۵ سال
              </span>
              <h3 className="text-lg sm:text-xl font-extrabold text-[var(--brand-text)] leading-snug">
                وقار و زیبایی برای دختران نوجوان
              </h3>
              <p className="text-xs text-[var(--brand-muted)] leading-5">
                پیراهن‌های ماکسی حریر و ساتن با برش نوجوان
              </p>
              <span className="inline-flex items-center gap-1 pt-2 text-xs font-bold text-[var(--brand-primary)] group-hover:gap-2 transition-all">
                <span>مشاهده کلکسیون نوجوان</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </span>
            </div>
            <div className="absolute left-3 bottom-3 w-32 h-28 sm:w-36 sm:h-32 rounded-2xl overflow-hidden border border-[#E7C6CB] shadow-sm bg-white">
              <ProductVisual
                src={STUDIO_IMAGES.teen}
                alt="پیراهن مجلسی نوجوان"
                objectPosition="56% 40%"
                scale={1.25}
                className="w-full h-full"
                imgClassName="group-hover:scale-135"
              />
            </div>
          </div>
        </section>

        {/* هـ) تازه‌رسیده‌ها (۸ محصول نمونه) */}
        <section id="new-arrivals" aria-label="تازه‌رسیده‌ها">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-lg sm:text-xl font-extrabold text-[var(--brand-text)]">
                تازه‌رسیده‌ها
              </h2>
              <p className="text-xs text-[var(--brand-muted)] mt-0.5">
                جدیدترین مدل‌های لباس مهمانی و اکسسوری {BRAND_CONFIG.nameFa} در تمام رده‌های سنی
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateProduct('demo-dress-a1')}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--brand-primary)] hover:underline cursor-pointer"
            >
              <span>معرفی پیراهن شاخص A1</span>
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {newArrivals.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onNavigateProduct={onNavigateProduct}
                onQuickAdd={onQuickAdd}
              />
            ))}
          </div>
        </section>

        {/* و) پرفروش‌های دمو (بخش فشرده با شماره رتبه، تصویر و نام) */}
        <section
          id="bestsellers"
          aria-label="پرفروش‌های دمو"
          className="bg-[var(--brand-surface)] rounded-3xl border border-[var(--brand-border)] p-5 sm:p-7 shadow-2xs"
        >
          <div className="flex items-center gap-2.5 mb-5">
            <div className="w-9 h-9 rounded-xl bg-[var(--brand-primary-soft)] text-[var(--brand-primary)] flex items-center justify-center">
              <TrendingUp className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-extrabold text-[var(--brand-text)]">
                پرفروش‌های دمو
              </h2>
              <p className="text-xs text-[var(--brand-muted)]">
                منتخب محبوب‌ترین پیراهن‌ها و ست‌های مجلسی برای دسترسی سریع
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            {bestsellers.map((product, index) => {
              const { finalPrice } = getProductMinPriceInfo(product);
              const slide = product.gallery[0];
              return (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => onNavigateProduct(product.id)}
                  className="group flex items-center gap-3.5 p-3 rounded-2xl border border-[#F4E9EB] bg-[#FCF8F8] hover:bg-white hover:border-[var(--brand-primary)]/45 hover:shadow-sm transition-all text-right cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]"
                >
                  <span className="w-8 h-8 rounded-xl bg-[var(--brand-primary-soft)] text-[var(--brand-primary)] font-extrabold text-sm flex items-center justify-center shrink-0 tabular-nums group-hover:bg-[var(--brand-primary)] group-hover:text-white transition-colors">
                    {toPersianDigits(product.bestsellerRank ?? index + 1)}
                  </span>

                  <div className="w-14 h-14 rounded-xl overflow-hidden shrink-0 border border-[var(--brand-border)] bg-white">
                    <ProductVisual
                      src={slide?.src}
                      alt={product.nameFa}
                      objectPosition={slide?.objectPosition}
                      scale={slide?.scale}
                      vectorKey={slide?.vectorKey}
                      accentColor={product.colors[0]?.hex}
                      className="w-full h-full"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-bold text-[var(--brand-text)] truncate group-hover:text-[var(--brand-primary)] transition-colors">
                      {product.nameFa}
                    </h3>
                    <p className="text-xs text-[var(--brand-muted)] mt-1 tabular-nums">
                      {formatToman(finalPrice)} تومان
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* ز) مجموعه‌ها و برندهای طراحی (بدون ادعای نمایندگی) */}
        <section aria-label="برندها و خطوط طراحی">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-base sm:text-lg font-extrabold text-[var(--brand-text)]">
                خطوط طراحی و کالکشن‌های {BRAND_CONFIG.nameFa}
              </h2>
              <p className="text-xs text-[var(--brand-muted)] mt-0.5">
                برای مشاهده مدل‌های نمونه هر خط طراحی، روی کارت آن کلیک کنید
              </p>
            </div>
            {activeBrand && (
              <button
                type="button"
                onClick={() => onSelectBrand(null)}
                className="text-xs font-semibold text-[var(--brand-primary)] hover:underline cursor-pointer"
              >
                لغو انتخاب مجموعه
              </button>
            )}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-4">
            {BRAND_PARTNERS.map((brand) => {
              const isActive = activeBrand === brand.name;
              return (
                <button
                  key={brand.id}
                  type="button"
                  onClick={() => onSelectBrand(isActive ? null : brand.name)}
                  className={`flex items-center gap-3 p-4 rounded-2xl border text-right transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] ${
                    isActive
                      ? 'bg-[var(--brand-primary-soft)] border-[var(--brand-primary)] shadow-xs'
                      : 'bg-[var(--brand-surface)] border-[var(--brand-border)] hover:border-[var(--brand-primary)]/50'
                  }`}
                >
                  <span
                    className={`w-11 h-11 rounded-xl flex items-center justify-center font-latin font-extrabold text-sm shrink-0 ${
                      isActive
                        ? 'bg-[var(--brand-primary)] text-white'
                        : 'bg-[#FAF3F4] text-[var(--brand-primary)]'
                    }`}
                  >
                    {brand.monogram}
                  </span>
                  <div className="min-w-0">
                    <span className="block font-latin text-sm font-bold text-[var(--brand-text)]">
                      {brand.name}
                    </span>
                    <span className="block text-[11px] text-[var(--brand-muted)] truncate mt-0.5">
                      {brand.taglineFa}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* ح) مجلهٔ برند (۳ کارت تصویری) */}
        <section id="magazine" aria-label={`مجله ${BRAND_CONFIG.nameFa}`}>
          <div className="flex items-center gap-2.5 mb-5">
            <div className="w-9 h-9 rounded-xl bg-[var(--brand-primary-soft)] text-[var(--brand-primary)] flex items-center justify-center">
              <BookOpen className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-extrabold text-[var(--brand-text)]">
                مجله و راهنمای {BRAND_CONFIG.nameFa}
              </h2>
              <p className="text-xs text-[var(--brand-muted)]">
                نکات کاربردی برای انتخاب سایز، پارچه لطیف و ست مهمانی دخترانه
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {MAGAZINE_ARTICLES.map((article) => (
              <article
                key={article.id}
                onClick={() => onOpenArticle(article)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && onOpenArticle(article)}
                className="group bg-[var(--brand-surface)] rounded-2xl border border-[var(--brand-border)] overflow-hidden hover:-translate-y-0.5 hover:shadow-md transition-all cursor-pointer flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]"
              >
                <div>
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#FAF2F3]">
                    <ProductVisual
                      src={article.imageSrc}
                      alt={article.title}
                      vectorKey={article.vectorKey}
                      className="w-full h-full"
                      imgClassName="group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5 space-y-2">
                    <div className="flex items-center gap-2 text-xs text-[var(--brand-muted)]">
                      <span className="font-semibold text-[var(--brand-primary)]">
                        {article.categoryLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>
                    <h3 className="text-base font-bold text-[var(--brand-text)] group-hover:text-[var(--brand-primary)] transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-xs text-[var(--brand-muted)] leading-6 line-clamp-2">
                      {article.summary}
                    </p>
                  </div>
                </div>
                <div className="px-5 pb-4 pt-1 flex items-center gap-1 text-xs font-bold text-[var(--brand-primary)]">
                  <span>مطالعه خلاصه راهنما</span>
                  <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
};
