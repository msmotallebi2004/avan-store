import React, { useState, useEffect } from 'react';
import {
  ChevronLeft,
  ZoomIn,
  Check,
  AlertCircle,
  Truck,
  ShieldCheck,
  Plus,
  Minus,
  ShoppingBag,
  Scissors,
  Ruler,
  Heart,
  Layers,
  Shirt,
  Award,
  Sparkles,
  ChevronDown,
  MessageSquareOff,
} from 'lucide-react';
import {
  CATEGORIES,
  CategoryId,
  Product,
  ProductGallerySlide,
  ProductHighlight,
  getProductById,
} from '../data/storeData';
import { calculateFinalPrice, formatToman, toPersianDigits } from '../utils/format';
import { ProductVisual } from '../components/ProductVisual';
import { ProductCard } from '../components/ProductCard';

interface ProductDetailPageProps {
  product: Product;
  onGoHome: () => void;
  onSelectCategory: (category: CategoryId) => void;
  onNavigateProduct: (productId: string) => void;
  onAddToCart: (productId: string, colorId: string, optionId: string, quantity: number) => void;
  onQuickAdd: (product: Product) => void;
  onOpenZoom: (
    slide: ProductGallerySlide,
    title: string,
    imageFilter?: string,
    accentColor?: string
  ) => void;
}

function HighlightIcon({ icon }: { icon: ProductHighlight['icon'] }) {
  const cls = 'w-4 h-4 text-[var(--brand-primary)] shrink-0';
  switch (icon) {
    case 'scissors':
      return <Scissors className={cls} />;
    case 'ruler':
      return <Ruler className={cls} />;
    case 'heart':
      return <Heart className={cls} />;
    case 'layers':
      return <Layers className={cls} />;
    case 'shirt':
      return <Shirt className={cls} />;
    case 'award':
      return <Award className={cls} />;
    case 'shield':
      return <ShieldCheck className={cls} />;
    default:
      return <Sparkles className={cls} />;
  }
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  product,
  onGoHome,
  onSelectCategory,
  onNavigateProduct,
  onAddToCart,
  onQuickAdd,
  onOpenZoom,
}) => {
  const defaultVariant =
    product.variants.find((v) => v.stock > 0) ?? product.variants[0];

  const [selectedColorId, setSelectedColorId] = useState<string>(
    defaultVariant?.colorId ?? product.colors[0]?.id ?? ''
  );
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(
    defaultVariant?.optionId ?? product.options[0]?.id ?? null
  );
  const [activeSlideIndex, setActiveSlideIndex] = useState<number>(0);
  const [quantity, setQuantity] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<'intro' | 'specs' | 'faq'>('intro');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [selectionWarning, setSelectionWarning] = useState<boolean>(false);

  useEffect(() => {
    const firstAvailable =
      product.variants.find((v) => v.stock > 0) ?? product.variants[0];
    setSelectedColorId(firstAvailable?.colorId ?? product.colors[0]?.id ?? '');
    setSelectedOptionId(firstAvailable?.optionId ?? product.options[0]?.id ?? null);
    setActiveSlideIndex(0);
    setQuantity(1);
    setActiveTab('intro');
    setOpenFaqIndex(0);
    setSelectionWarning(false);
  }, [product]);

  const selectedColor =
    product.colors.find((c) => c.id === selectedColorId) ?? product.colors[0];
  const selectedOption = product.options.find((o) => o.id === selectedOptionId) ?? null;

  const activeVariant =
    selectedColorId && selectedOptionId
      ? product.variants.find(
          (v) => v.colorId === selectedColorId && v.optionId === selectedOptionId
        )
      : undefined;

  const fallbackVariant =
    product.variants.find((v) => v.colorId === selectedColorId && v.stock > 0) ??
    product.variants[0];

  const basePrice = activeVariant?.price ?? fallbackVariant?.price ?? 0;
  const finalPrice = calculateFinalPrice(basePrice, product.discountPercent);
  const stockCount = activeVariant ? activeVariant.stock : 0;
  const isCompleteSelection = Boolean(selectedColorId && selectedOptionId);
  const isInStock = isCompleteSelection && stockCount > 0;

  useEffect(() => {
    if (stockCount <= 0) {
      setQuantity(1);
    } else if (quantity > stockCount) {
      setQuantity(stockCount);
    }
  }, [stockCount, quantity]);

  const categoryObj = CATEGORIES.find((c) => c.id === product.category);
  const activeSlide = product.gallery[activeSlideIndex] ?? product.gallery[0];
  const relatedProducts = product.relatedIds
    .map((id) => getProductById(id))
    .filter((item): item is Product => Boolean(item));

  const handleAddAction = () => {
    if (!isCompleteSelection || !selectedOptionId) {
      setSelectionWarning(true);
      return;
    }
    if (!isInStock) return;
    setSelectionWarning(false);
    onAddToCart(product.id, selectedColorId, selectedOptionId, quantity);
  };

  return (
    <main className="w-full px-3 sm:px-6 pb-4">
      <div className="max-w-[1280px] mx-auto space-y-8 sm:space-y-10">
        {/* مسیر راهنما (Breadcrumb) */}
        <nav
          aria-label="مسیر راهنما"
          className="flex flex-wrap items-center gap-1.5 text-xs sm:text-[13px] text-[var(--brand-muted)] pt-1"
        >
          <button
            type="button"
            onClick={onGoHome}
            className="hover:text-[var(--brand-primary)] transition-colors cursor-pointer"
          >
            خانه
          </button>
          <ChevronLeft className="w-3.5 h-3.5 opacity-60" />
          <button
            type="button"
            onClick={() => onSelectCategory(product.category)}
            className="hover:text-[var(--brand-primary)] transition-colors cursor-pointer"
          >
            {categoryObj?.title ?? product.category}
          </button>
          <ChevronLeft className="w-3.5 h-3.5 opacity-60" />
          <span className="font-semibold text-[var(--brand-text)] truncate max-w-[220px] sm:max-w-none">
            {product.nameFa}
          </span>
        </nav>

        {/* بخش بالایی محصول: دسکتاپ ۳ ستون (گالری راست / اطلاعات وسط / کارت خرید چپ) */}
        <section className="bg-[var(--brand-surface)] rounded-3xl border border-[var(--brand-border)] p-4 sm:p-6 lg:p-8 shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
            {/* ستون راست: گالری تصاویر */}
            <div className="order-1 lg:col-span-5 space-y-3.5">
              <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-[#FAF2F3] border border-[#F4E9EB] group">
                <ProductVisual
                  src={activeSlide?.src}
                  alt={activeSlide?.alt ?? product.nameFa}
                  objectPosition={activeSlide?.objectPosition}
                  scale={activeSlide?.scale}
                  vectorKey={activeSlide?.vectorKey}
                  vectorView={activeSlide?.vectorView}
                  imageFilter={selectedColor?.imageFilter}
                  accentColor={selectedColor?.hex}
                  className="w-full h-full"
                />

                {product.discountPercent > 0 && (
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-xl text-xs font-bold text-white bg-[var(--brand-primary)] shadow-sm tabular-nums">
                    {toPersianDigits(product.discountPercent)}٪ تخفیف
                  </span>
                )}

                {activeSlide && (
                  <button
                    type="button"
                    onClick={() =>
                      onOpenZoom(
                        activeSlide,
                        product.nameFa,
                        selectedColor?.imageFilter,
                        selectedColor?.hex
                      )
                    }
                    className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/90 backdrop-blur-xs border border-[var(--brand-border)] text-xs font-semibold text-[var(--brand-text)] hover:bg-[var(--brand-primary)] hover:text-white hover:border-[var(--brand-primary)] transition-colors shadow-xs cursor-pointer"
                    aria-label="بزرگ‌نمایی تصویر محصول"
                  >
                    <ZoomIn className="w-3.5 h-3.5" />
                    <span>بزرگ‌نمایی</span>
                  </button>
                )}
              </div>

              {/* تصاویر کوچک هماهنگ از همان لباس */}
              <div className="grid grid-cols-4 gap-2.5">
                {product.gallery.map((slide, idx) => {
                  const isActive = idx === activeSlideIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setActiveSlideIndex(idx)}
                      className={`relative aspect-[4/3] rounded-xl overflow-hidden border-2 transition-all cursor-pointer focus-visible:outline-none ${
                        isActive
                          ? 'border-[var(--brand-primary)] ring-2 ring-[var(--brand-primary)]/20'
                          : 'border-[var(--brand-border)] hover:border-[#D6B8BD] opacity-85 hover:opacity-100'
                      }`}
                      aria-label={slide.label}
                      aria-pressed={isActive}
                    >
                      <ProductVisual
                        src={slide.src}
                        alt={slide.alt}
                        objectPosition={slide.objectPosition}
                        scale={slide.scale}
                        vectorKey={slide.vectorKey}
                        vectorView={slide.vectorView}
                        imageFilter={selectedColor?.imageFilter}
                        accentColor={selectedColor?.hex}
                        className="w-full h-full"
                      />
                    </button>
                  );
                })}
              </div>
              <p className="text-[11px] text-[var(--brand-muted)] text-center">
                {activeSlide?.label} — برای بزرگ‌نمایی روی دکمه گوشه تصویر کلیک کنید
              </p>
            </div>

            {/* ستون میانی: اطلاعات، ویژگی‌ها و انتخاب رنگ و سایز */}
            <div className="order-2 lg:col-span-4 space-y-5">
              {/* برند و کد محصول */}
              <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--brand-muted)]">
                <span className="font-semibold text-[var(--brand-primary)] font-latin">
                  {product.brand}
                </span>
                <span aria-hidden="true">·</span>
                <span>{categoryObj?.title}</span>
                <span aria-hidden="true">·</span>
                <span className="font-latin">SKU: {product.sku}</span>
              </div>

              {/* عنوان فارسی و لاتین */}
              <div>
                <h1 className="text-xl sm:text-2xl font-extrabold text-[var(--brand-text)] leading-snug">
                  {product.nameFa}
                </h1>
                <p className="text-xs sm:text-sm text-[var(--brand-muted)] font-latin mt-1 text-right">
                  {product.nameEn}
                </p>
              </div>

              {/* خلاصه ویژگی‌های مهم */}
              <div className="space-y-2.5 py-4 border-y border-[#F4E9EB]">
                <h2 className="text-xs font-bold text-[var(--brand-text)]">
                  ویژگی‌های دوخت و پارچه
                </h2>
                <ul className="space-y-2">
                  {product.highlights.map((hl, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-xs sm:text-[13px] text-[var(--brand-muted)] leading-5"
                    >
                      <span className="mt-0.5">
                        <HighlightIcon icon={hl.icon} />
                      </span>
                      <span>{hl.text}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* انتخاب رنگ با دایره رنگی و نام نوشتاری */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs sm:text-sm">
                  <span className="font-bold text-[var(--brand-text)]">
                    رنگ:{' '}
                    <span className="font-semibold text-[var(--brand-primary)]">
                      {selectedColor?.nameFa}
                    </span>
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  {product.colors.map((color) => {
                    const isSelected = color.id === selectedColorId;
                    return (
                      <button
                        key={color.id}
                        type="button"
                        onClick={() => {
                          setSelectedColorId(color.id);
                          setSelectionWarning(false);
                        }}
                        aria-pressed={isSelected}
                        className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-semibold transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] ${
                          isSelected
                            ? 'border-[var(--brand-primary)] bg-[var(--brand-primary-soft)] text-[var(--brand-primary)]'
                            : 'border-[var(--brand-border)] bg-white text-[var(--brand-text)] hover:border-[#D6B8BD]'
                        }`}
                      >
                        <span
                          className="w-4 h-4 rounded-full border border-black/15 flex items-center justify-center shrink-0"
                          style={{ backgroundColor: color.hex }}
                        >
                          {isSelected && (
                            <Check className="w-2.5 h-2.5 text-white drop-shadow-xs" strokeWidth={3} />
                          )}
                        </span>
                        <span>{color.nameFa}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* انتخاب سایز / رده سنی */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between text-xs sm:text-sm">
                  <span className="font-bold text-[var(--brand-text)]">
                    {product.optionsLabel}:{' '}
                    <span className="font-semibold text-[var(--brand-primary)]">
                      {selectedOption ? selectedOption.label : 'انتخاب نشده'}
                    </span>
                  </span>

                  {product.options.length > 1 && selectedOptionId && (
                    <button
                      type="button"
                      onClick={() => setSelectedOptionId(null)}
                      className="text-[11px] font-medium text-[var(--brand-muted)] hover:text-[var(--brand-primary)] underline cursor-pointer"
                    >
                      پاک کردن انتخاب
                    </button>
                  )}
                </div>

                <div className="flex flex-wrap gap-2">
                  {product.options.map((opt) => {
                    const isSelected = opt.id === selectedOptionId;
                    const variantForOpt = product.variants.find(
                      (v) => v.colorId === selectedColorId && v.optionId === opt.id
                    );
                    const optOutOfStock = variantForOpt ? variantForOpt.stock === 0 : false;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setSelectedOptionId(opt.id);
                          setSelectionWarning(false);
                        }}
                        aria-pressed={isSelected}
                        className={`px-3.5 py-2.5 rounded-xl border text-xs font-bold transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] ${
                          isSelected
                            ? 'border-[var(--brand-primary)] bg-[var(--brand-primary-soft)] text-[var(--brand-primary)] shadow-2xs'
                            : optOutOfStock
                            ? 'border-dashed border-[#DCC9CC] bg-[#FCF8F8] text-[#A28D92] hover:border-[#C2A4AA]'
                            : 'border-[var(--brand-border)] bg-white text-[var(--brand-text)] hover:border-[var(--brand-primary)]/50'
                        }`}
                      >
                        <span>{opt.label}</span>
                        {optOutOfStock && (
                          <span className="mr-1.5 text-[10px] font-medium">(ناموجود)</span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {(selectionWarning || !isCompleteSelection) && (
                  <p className="text-xs font-medium text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 flex items-center gap-1.5">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>برای افزودن به سبد خرید، انتخاب {product.optionsLabel} الزامی است.</span>
                  </p>
                )}
              </div>
            </div>

            {/* ستون چپ: کارت خرید */}
            <aside className="order-3 lg:col-span-3 lg:sticky lg:top-6">
              <div className="rounded-2xl border border-[var(--brand-border)] bg-[#FCF8F8] p-5 space-y-4">
                {/* قیمت و تخفیف */}
                <div className="space-y-1.5 pb-4 border-b border-[var(--brand-border)]">
                  {product.discountPercent > 0 && isCompleteSelection && (
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs text-[var(--brand-muted)] line-through tabular-nums">
                        {formatToman(basePrice)} تومان
                      </span>
                      <span className="px-2 py-0.5 rounded-lg text-[11px] font-bold text-white bg-[var(--brand-primary)] tabular-nums">
                        {toPersianDigits(product.discountPercent)}٪ تخفیف
                      </span>
                    </div>
                  )}

                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-xs font-medium text-[var(--brand-muted)]">
                      {isCompleteSelection ? 'قیمت نهایی' : 'شروع قیمت نمونه'}
                    </span>
                    <div className="flex items-baseline gap-1 text-[var(--brand-text)]">
                      <span className="text-2xl font-extrabold tabular-nums">
                        {formatToman(finalPrice)}
                      </span>
                      <span className="text-xs font-semibold text-[var(--brand-muted)]">
                        تومان
                      </span>
                    </div>
                  </div>
                </div>

                {/* وضعیت موجودی */}
                <div>
                  {!isCompleteSelection ? (
                    <div className="flex items-center gap-2 text-xs font-semibold text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2.5">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>سایز مورد نظر را انتخاب کنید</span>
                    </div>
                  ) : isInStock ? (
                    <div className="flex items-center justify-between text-xs font-bold text-[var(--brand-success)] bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2.5">
                      <span className="inline-flex items-center gap-1.5">
                        <Check className="w-4 h-4" />
                        <span>موجود در انبار نمونه</span>
                      </span>
                      <span className="tabular-nums">{toPersianDigits(stockCount)} عدد</span>
                    </div>
                  ) : (
                    <div className="flex items-start gap-2 text-xs font-bold text-[var(--brand-danger)] bg-red-50 border border-red-200 rounded-xl px-3 py-2.5 leading-5">
                      <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>این ترکیب رنگ و سایز در حال حاضر ناموجود است. گزینه دیگری را امتحان کنید.</span>
                    </div>
                  )}
                </div>

                {/* کنترل تعداد از ۱ تا سقف موجودی */}
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[var(--brand-text)]">تعداد</span>
                  <div className="inline-flex items-center rounded-xl border border-[var(--brand-border)] bg-white p-1">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.min(stockCount, q + 1))}
                      disabled={!isInStock || quantity >= stockCount}
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--brand-text)] hover:bg-[var(--brand-primary-soft)] hover:text-[var(--brand-primary)] disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
                      aria-label="افزایش تعداد"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                    <span className="w-9 text-center text-sm font-bold tabular-nums text-[var(--brand-text)]">
                      {toPersianDigits(quantity)}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      disabled={!isInStock || quantity <= 1}
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--brand-text)] hover:bg-[#FAF3F4] disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
                      aria-label="کاهش تعداد"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* دکمه اصلی افزودن به سبد خرید */}
                <button
                  type="button"
                  onClick={handleAddAction}
                  disabled={!isInStock}
                  className={`w-full py-3.5 px-4 rounded-2xl font-bold text-sm flex items-center justify-center gap-2 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--brand-primary)] ${
                    isInStock
                      ? 'bg-[var(--brand-primary)] text-white hover:brightness-110 shadow-md cursor-pointer'
                      : 'bg-[#EDE3E5] text-[#8E7A7E] cursor-not-allowed'
                  }`}
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>
                    {!isCompleteSelection
                      ? 'ابتدا سایز را انتخاب کنید'
                      : isInStock
                      ? 'افزودن به سبد خرید'
                      : 'ناموجود'}
                  </span>
                </button>

                {/* شرایط نمایشی ارسال و تعویض سایز */}
                <div className="pt-3 border-t border-[var(--brand-border)] space-y-2.5 text-xs text-[var(--brand-muted)]">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-[var(--brand-text)]">ارسال و ضمانت</span>
                    <span className="text-[11px] font-semibold text-[var(--brand-primary)]">
                      شرایط نمایشی
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Truck className="w-4 h-4 text-[var(--brand-primary)] shrink-0 mt-0.5" />
                    <span className="leading-5">
                      بسته‌بندی کاور مجلسی و ارسال نمونه در ۱ تا ۲ روز کاری (متن نمایشی)
                    </span>
                  </div>
                  <div className="flex items-start gap-2">
                    <ShieldCheck className="w-4 h-4 text-[var(--brand-primary)] shrink-0 mt-0.5" />
                    <span className="leading-5">
                      ۷ روز مهلت بررسی و امکان تعویض سایز در صورت سلامت اتیکت (شرایط نمایشی)
                    </span>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </section>

        {/* بخش پایین صفحه: تب‌های معرفی، مشخصات دوخت و پرسش‌های متداول */}
        <section
          aria-label="توضیحات تکمیلی محصول"
          className="bg-[var(--brand-surface)] rounded-3xl border border-[var(--brand-border)] overflow-hidden shadow-2xs"
        >
          {/* Tab Header */}
          <div
            role="tablist"
            className="flex items-center gap-1 sm:gap-2 p-3 sm:p-4 border-b border-[var(--brand-border)] bg-[#FCF8F8] overflow-x-auto no-scrollbar"
          >
            {[
              { id: 'intro', label: 'معرفی محصول' },
              { id: 'specs', label: 'مشخصات فنی و پارچه' },
              { id: 'faq', label: 'پرسش‌های متداول' },
            ].map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id as 'intro' | 'specs' | 'faq')}
                  className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[var(--brand-primary)] text-white shadow-xs'
                      : 'text-[var(--brand-muted)] hover:text-[var(--brand-text)] hover:bg-white'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="p-5 sm:p-8">
            {activeTab === 'intro' && (
              <div className="space-y-6">
                <div className="max-w-3xl space-y-3">
                  <h2 className="text-base sm:text-lg font-extrabold text-[var(--brand-text)]">
                    نگاهی به {product.nameFa}
                  </h2>
                  <p className="text-sm text-[var(--brand-muted)] leading-8">
                    {product.shortSummary}
                  </p>
                  <p className="text-sm text-[var(--brand-text)] leading-8">
                    {product.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 pt-2">
                  {product.highlights.map((hl, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-2xl border border-[var(--brand-border)] bg-[#FCF8F8] space-y-2"
                    >
                      <div className="w-9 h-9 rounded-xl bg-[var(--brand-primary-soft)] flex items-center justify-center">
                        <HighlightIcon icon={hl.icon} />
                      </div>
                      <p className="text-xs font-semibold text-[var(--brand-text)] leading-6">
                        {hl.text}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'specs' && (
              <div className="space-y-4">
                <h2 className="text-base sm:text-lg font-extrabold text-[var(--brand-text)]">
                  جدول مشخصات دوخت و پارچه {product.nameFa}
                </h2>
                <div className="rounded-2xl border border-[var(--brand-border)] overflow-hidden divide-y divide-[#F4E9EB]">
                  {product.specs.map((row, idx) => (
                    <div
                      key={idx}
                      className={`grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 px-4 sm:px-6 py-3.5 text-xs sm:text-sm ${
                        idx % 2 === 0 ? 'bg-white' : 'bg-[#FCF8F8]'
                      }`}
                    >
                      <div className="sm:col-span-4 font-bold text-[var(--brand-muted)]">
                        {row.label}
                      </div>
                      <div className="sm:col-span-8 font-medium text-[var(--brand-text)] tabular-nums">
                        {row.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'faq' && (
              <div className="space-y-3 max-w-3xl">
                <h2 className="text-base sm:text-lg font-extrabold text-[var(--brand-text)] mb-4">
                  پرسش‌های متداول درباره این مدل
                </h2>
                {product.faqs.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div
                      key={idx}
                      className="rounded-2xl border border-[var(--brand-border)] overflow-hidden bg-[#FCF8F8]"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="w-full flex items-center justify-between gap-3 px-5 py-4 text-right text-sm font-bold text-[var(--brand-text)] hover:text-[var(--brand-primary)] transition-colors cursor-pointer"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown
                          className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
                            isOpen ? 'rotate-180 text-[var(--brand-primary)]' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-4 pt-1 text-xs sm:text-sm text-[var(--brand-muted)] leading-7 border-t border-[var(--brand-border)] bg-white">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </section>

        {/* بخش دیدگاه‌ها با حالت خالی */}
        <section
          aria-label="دیدگاه کاربران"
          className="bg-[var(--brand-surface)] rounded-3xl border border-[var(--brand-border)] p-6 sm:p-8 shadow-2xs"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-base sm:text-lg font-extrabold text-[var(--brand-text)]">
              دیدگاه‌های کاربران
            </h2>
            <span className="text-xs text-[var(--brand-muted)]">پیش‌نمایش بدون دیدگاه جعلی</span>
          </div>

          <div className="rounded-2xl border border-dashed border-[#DFC9CD] bg-[#FCF8F8] py-10 px-4 text-center">
            <MessageSquareOff
              className="w-9 h-9 text-[#D4B8BD] mx-auto mb-3"
              strokeWidth={1.5}
            />
            <p className="text-sm font-bold text-[var(--brand-text)]">
              هنوز دیدگاهی ثبت نشده
            </p>
            <p className="text-xs text-[var(--brand-muted)] mt-1.5 max-w-md mx-auto leading-5">
              در این پیش‌نمایش از ثبت دیدگاه یا امتیاز ساختگی خودداری شده است تا ساختار واقعی بخش
              نظرات قابل مشاهده باشد.
            </p>
          </div>
        </section>

        {/* محصولات مرتبط */}
        {relatedProducts.length > 0 && (
          <section aria-label="محصولات مرتبط">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-lg sm:text-xl font-extrabold text-[var(--brand-text)]">
                مدل‌ها و اکسسوری‌های مرتبط
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {relatedProducts.map((rel) => (
                <ProductCard
                  key={rel.id}
                  product={rel}
                  onNavigateProduct={onNavigateProduct}
                  onQuickAdd={onQuickAdd}
                />
              ))}
            </div>
          </section>
        )}
      </div>

      {/* نوار خرید ثابت پایین صفحه در موبایل */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-[var(--brand-surface)]/95 backdrop-blur-md border-t border-[var(--brand-border)] px-4 py-2.5 shadow-lg">
        <div className="max-w-lg mx-auto flex items-center justify-between gap-3">
          <div className="min-w-0">
            {product.discountPercent > 0 && isCompleteSelection && (
              <span className="block text-[11px] text-[var(--brand-muted)] line-through tabular-nums">
                {formatToman(basePrice)}
              </span>
            )}
            <div className="flex items-baseline gap-1 text-[var(--brand-text)]">
              <span className="text-base font-extrabold tabular-nums">
                {formatToman(finalPrice)}
              </span>
              <span className="text-[11px] font-medium text-[var(--brand-muted)]">تومان</span>
            </div>
          </div>

          <button
            type="button"
            onClick={handleAddAction}
            disabled={!isInStock}
            className={`shrink-0 px-5 py-3 rounded-xl font-bold text-xs flex items-center gap-2 transition-all ${
              isInStock
                ? 'bg-[var(--brand-primary)] text-white shadow-sm'
                : 'bg-[#EDE3E5] text-[#8E7A7E] cursor-not-allowed'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            <span>
              {!isCompleteSelection
                ? 'انتخاب سایز'
                : isInStock
                ? 'افزودن به سبد خرید'
                : 'ناموجود'}
            </span>
          </button>
        </div>
      </div>
    </main>
  );
};
