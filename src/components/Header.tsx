import React, { useState, useRef, useEffect } from 'react';
import {
  Search,
  ShoppingCart,
  User,
  Menu,
  X,
  ChevronDown,
  Grid2x2,
  Sparkles,
  BookOpen,
  Baby,
  Crown,
  Shirt,
} from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import {
  CATEGORIES,
  CategoryId,
  PRODUCTS,
  Product,
  getProductMinPriceInfo,
} from '../data/storeData';
import { formatToman, toPersianDigits } from '../utils/format';
import { ProductVisual } from './ProductVisual';

export type NavFilterPreset =
  | { type: 'category'; category: CategoryId }
  | { type: 'group'; group: 'baby-toddler' | 'teen-accessories' }
  | { type: 'section'; sectionId: string };

interface HeaderProps {
  totalCartItems: number;
  onOpenCart: () => void;
  onOpenAccount: () => void;
  onGoHome: () => void;
  onNavigateProduct: (productId: string) => void;
  onApplyNavAction: (action: NavFilterPreset) => void;
  activeCategory: CategoryId | 'all';
}

export const Header: React.FC<HeaderProps> = ({
  totalCartItems,
  onOpenCart,
  onOpenAccount,
  onGoHome,
  onNavigateProduct,
  onApplyNavAction,
  activeCategory,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const searchContainerRef = useRef<HTMLDivElement>(null);
  const catMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target as Node)) {
        setIsSearchOpen(false);
      }
      if (catMenuRef.current && !catMenuRef.current.contains(e.target as Node)) {
        setIsCategoriesOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsSearchOpen(false);
        setIsCategoriesOpen(false);
        setIsMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const searchResults: Product[] = normalizedQuery
    ? PRODUCTS.filter((p) => {
        const catTitle = CATEGORIES.find((c) => c.id === p.category)?.title ?? '';
        return (
          p.nameFa.toLowerCase().includes(normalizedQuery) ||
          p.nameEn.toLowerCase().includes(normalizedQuery) ||
          p.brand.toLowerCase().includes(normalizedQuery) ||
          p.sku.toLowerCase().includes(normalizedQuery) ||
          p.shortSummary.toLowerCase().includes(normalizedQuery) ||
          catTitle.includes(normalizedQuery)
        );
      })
    : [];

  const handleSelectSearchProduct = (productId: string) => {
    setIsSearchOpen(false);
    setSearchQuery('');
    onNavigateProduct(productId);
  };

  const handleMenuAction = (action: NavFilterPreset) => {
    setIsCategoriesOpen(false);
    setIsMobileMenuOpen(false);
    onApplyNavAction(action);
  };

  return (
    <header className="w-full pt-3 sm:pt-4 pb-2 px-3 sm:px-6">
      <div className="max-w-[1280px] mx-auto space-y-2.5">
        {/* Top Rounded Header Bar */}
        <div className="bg-[var(--brand-surface)] rounded-2xl border border-[var(--brand-border)] shadow-xs px-3.5 sm:px-6 py-2.5 sm:py-3 flex flex-wrap md:flex-nowrap items-center justify-between gap-3 sm:gap-5">
          {/* Right Zone: Brand Logo (unchanged form/ratio/colors on matching blush backdrop) */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                onGoHome();
              }}
              className="flex items-center gap-2.5 rounded-2xl p-1 hover:opacity-95 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] cursor-pointer"
              aria-label={`صفحه اصلی ${BRAND_CONFIG.nameFa}`}
            >
              <span
                className="w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden border border-[#E7C6CB] shrink-0 shadow-2xs"
                style={{ backgroundColor: BRAND_CONFIG.logoBackdrop }}
              >
                <img
                  src={BRAND_CONFIG.logoUrl}
                  alt={`${BRAND_CONFIG.nameFa} - ${BRAND_CONFIG.nameEn}`}
                  className="w-full h-full object-cover object-center select-none"
                />
              </span>
              <span className="hidden sm:flex flex-col text-right leading-tight">
                <span className="text-base font-extrabold text-[var(--brand-text)]">
                  {BRAND_CONFIG.nameFa}
                </span>
                <span className="text-[11px] font-semibold tracking-wider text-[var(--brand-primary)] font-latin">
                  {BRAND_CONFIG.nameEn}
                </span>
              </span>
            </button>
          </div>

          {/* Center Zone: Large Rounded Live Search */}
          <div
            ref={searchContainerRef}
            className="relative order-3 md:order-2 w-full md:flex-1 md:max-w-xl"
          >
            <div className="relative flex items-center bg-[#FAF3F4] rounded-xl border border-transparent focus-within:bg-white focus-within:border-[var(--brand-primary)] focus-within:ring-2 focus-within:ring-[var(--brand-primary)]/15 transition-all">
              <Search className="w-4 h-4 sm:w-5 sm:h-5 text-[var(--brand-muted)] mr-3.5 shrink-0" />
              <input
                type="search"
                value={searchQuery}
                onFocus={() => setIsSearchOpen(true)}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setIsSearchOpen(true);
                }}
                placeholder={`جست‌وجو در مزون ${BRAND_CONFIG.nameFa} (مثلاً پرنسسی، مخمل، نوزادی، نوجوان...)`}
                className="w-full bg-transparent py-2.5 pl-3 pr-2.5 text-xs sm:text-sm text-[var(--brand-text)] placeholder:text-[var(--brand-muted)] focus:outline-none"
                aria-label="جست‌وجوی لباس‌های مجلسی"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="ml-2.5 p-1 rounded-lg text-[var(--brand-muted)] hover:text-[var(--brand-text)] hover:bg-[#F3E6E8] transition-colors"
                  aria-label="پاک کردن جست‌وجو"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Search Results Dropdown */}
            {isSearchOpen && normalizedQuery.length > 0 && (
              <div
                role="listbox"
                aria-label="نتایج جست‌وجو"
                className="absolute right-0 left-0 top-full mt-2 bg-[var(--brand-surface)] rounded-2xl border border-[var(--brand-border)] shadow-xl z-50 overflow-hidden max-h-[380px] overflow-y-auto"
              >
                {searchResults.length > 0 ? (
                  <div className="divide-y divide-[#F5EAEB]">
                    <div className="px-4 py-2 text-[11px] font-medium text-[var(--brand-muted)] bg-[#FCF8F8] flex items-center justify-between">
                      <span>نتایج یافت‌شده</span>
                      <span className="tabular-nums">{toPersianDigits(searchResults.length)} مدل</span>
                    </div>
                    {searchResults.map((item) => {
                      const { finalPrice } = getProductMinPriceInfo(item);
                      const catName =
                        CATEGORIES.find((c) => c.id === item.category)?.title ?? '';
                      const slide = item.gallery[0];
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleSelectSearchProduct(item.id)}
                          className="w-full flex items-center gap-3 px-4 py-2.5 text-right hover:bg-[var(--brand-primary-soft)]/70 transition-colors cursor-pointer"
                        >
                          <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0 border border-[var(--brand-border)]">
                            <ProductVisual
                              src={slide?.src}
                              alt={item.nameFa}
                              objectPosition={slide?.objectPosition}
                              scale={slide?.scale}
                              vectorKey={slide?.vectorKey}
                              accentColor={item.colors[0]?.hex}
                              className="w-full h-full"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-[var(--brand-text)] truncate">
                              {item.nameFa}
                            </p>
                            <p className="text-xs text-[var(--brand-muted)] flex items-center gap-1.5">
                              <span>{catName}</span>
                              <span aria-hidden="true">·</span>
                              <span className="font-latin">{item.brand}</span>
                            </p>
                          </div>
                          <div className="shrink-0 text-left">
                            <span className="text-sm font-bold text-[var(--brand-primary)] tabular-nums">
                              {formatToman(finalPrice)}
                            </span>
                            <span className="block text-[10px] text-[var(--brand-muted)]">تومان</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="px-6 py-8 text-center">
                    <Search className="w-8 h-8 text-[#D8C3C6] mx-auto mb-2" />
                    <p className="text-sm font-bold text-[var(--brand-text)]">
                      نتیجه‌ای یافت نشد
                    </p>
                    <p className="text-xs text-[var(--brand-muted)] mt-1">
                      عبارت «{searchQuery}» با مدلی مطابقت نداشت. می‌توانید «پرنسسی»، «مخمل»، «نوزادی» یا «نوجوان» را جست‌وجو کنید.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="mt-3 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[var(--brand-primary-soft)] text-[var(--brand-primary)] hover:bg-[var(--brand-primary)] hover:text-white transition-colors"
                    >
                      پاک کردن جست‌وجو
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Left Zone: Account & Cart + Mobile Menu Toggle */}
          <div className="order-2 md:order-3 flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenAccount}
              className="inline-flex items-center gap-2 px-3 py-2.5 rounded-xl border border-[var(--brand-border)] text-xs sm:text-sm font-semibold text-[var(--brand-text)] hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]"
              aria-label="حساب کاربری"
            >
              <User className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
              <span className="hidden sm:inline whitespace-nowrap">حساب کاربری</span>
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              className="relative inline-flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-[var(--brand-primary)] text-white text-xs sm:text-sm font-semibold hover:brightness-110 transition-all cursor-pointer shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--brand-primary)]"
              aria-label="سبد خرید"
            >
              <ShoppingCart className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
              <span className="hidden sm:inline whitespace-nowrap">سبد خرید</span>
              <span
                className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-md bg-white text-[var(--brand-primary)] text-xs font-extrabold tabular-nums"
                aria-label={`${totalCartItems} کالا در سبد`}
              >
                {toPersianDigits(totalCartItems)}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[var(--brand-border)] text-[var(--brand-text)] hover:border-[var(--brand-primary)] transition-colors"
              aria-label={isMobileMenuOpen ? 'بستن منو' : 'باز کردن منو'}
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Separate Rounded Horizontal Menu Bar (Desktop) */}
        <nav
          aria-label="منوی اصلی فروشگاه"
          className="hidden md:flex items-center justify-between bg-[var(--brand-surface)] rounded-2xl border border-[var(--brand-border)] px-5 py-2 shadow-2xs"
        >
          <div className="flex items-center gap-1 lg:gap-2">
            {/* Categories Dropdown Trigger */}
            <div ref={catMenuRef} className="relative">
              <button
                type="button"
                onClick={() => setIsCategoriesOpen((prev) => !prev)}
                aria-expanded={isCategoriesOpen}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isCategoriesOpen
                    ? 'bg-[var(--brand-primary)] text-white'
                    : 'bg-[var(--brand-primary-soft)] text-[var(--brand-primary)] hover:bg-[var(--brand-primary)] hover:text-white'
                }`}
              >
                <Grid2x2 className="w-4 h-4" />
                <span>دسته‌بندی کالاها</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    isCategoriesOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {isCategoriesOpen && (
                <div className="absolute right-0 top-full mt-2 w-80 bg-[var(--brand-surface)] rounded-2xl border border-[var(--brand-border)] shadow-xl p-2 z-50 grid grid-cols-1 gap-1">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => handleMenuAction({ type: 'category', category: cat.id })}
                      className={`w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-right text-sm transition-colors cursor-pointer ${
                        activeCategory === cat.id
                          ? 'bg-[var(--brand-primary-soft)] text-[var(--brand-primary)] font-bold'
                          : 'text-[var(--brand-text)] hover:bg-[#FCF6F7]'
                      }`}
                    >
                      <span className="shrink-0">{cat.title}</span>
                      <span className="text-[11px] text-[var(--brand-muted)] truncate">{cat.subtitle}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <span className="h-5 w-px bg-[var(--brand-border)] mx-1" aria-hidden="true" />

            <button
              type="button"
              onClick={() => handleMenuAction({ type: 'category', category: 'party-dress' })}
              className={`px-3 py-2 rounded-xl text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                activeCategory === 'party-dress'
                  ? 'text-[var(--brand-primary)] bg-[var(--brand-primary-soft)] font-bold'
                  : 'text-[var(--brand-text)] hover:text-[var(--brand-primary)] hover:bg-[#FCF6F7]'
              }`}
            >
              پیراهن مجلسی
            </button>

            <button
              type="button"
              onClick={() => handleMenuAction({ type: 'group', group: 'baby-toddler' })}
              className="px-3 py-2 rounded-xl text-sm font-medium text-[var(--brand-text)] hover:text-[var(--brand-primary)] hover:bg-[#FCF6F7] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              نوزادی و خردسال
            </button>

            <button
              type="button"
              onClick={() => handleMenuAction({ type: 'group', group: 'teen-accessories' })}
              className="px-3 py-2 rounded-xl text-sm font-medium text-[var(--brand-text)] hover:text-[var(--brand-primary)] hover:bg-[#FCF6F7] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              نوجوان و اکسسوری
            </button>

            <button
              type="button"
              onClick={() => handleMenuAction({ type: 'section', sectionId: 'special-offers' })}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-semibold text-[var(--brand-primary)] hover:bg-[var(--brand-primary-soft)] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span>پیشنهادهای ویژه</span>
            </button>

            <button
              type="button"
              onClick={() => handleMenuAction({ type: 'section', sectionId: 'magazine' })}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-sm font-medium text-[var(--brand-text)] hover:text-[var(--brand-primary)] hover:bg-[#FCF6F7] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <BookOpen className="w-4 h-4 text-[var(--brand-muted)]" />
              <span>راهنمای خرید</span>
            </button>
          </div>

          <span className="text-xs font-medium text-[var(--brand-muted)] whitespace-nowrap hidden lg:inline">
            {BRAND_CONFIG.slogan}
          </span>
        </nav>

        {/* Collapsible Mobile Menu Drawer */}
        {isMobileMenuOpen && (
          <nav
            aria-label="منوی موبایل"
            className="md:hidden bg-[var(--brand-surface)] rounded-2xl border border-[var(--brand-border)] shadow-lg p-3.5 space-y-3"
          >
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleMenuAction({ type: 'category', category: 'party-dress' })}
                className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-[#FAF3F4] text-sm font-semibold text-[var(--brand-text)] hover:bg-[var(--brand-primary-soft)] hover:text-[var(--brand-primary)]"
              >
                <Shirt className="w-4 h-4 text-[var(--brand-primary)]" />
                <span>پیراهن مجلسی</span>
              </button>
              <button
                type="button"
                onClick={() => handleMenuAction({ type: 'group', group: 'baby-toddler' })}
                className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-[#FAF3F4] text-sm font-semibold text-[var(--brand-text)] hover:bg-[var(--brand-primary-soft)] hover:text-[var(--brand-primary)]"
              >
                <Baby className="w-4 h-4 text-[var(--brand-primary)]" />
                <span>نوزادی و خردسال</span>
              </button>
              <button
                type="button"
                onClick={() => handleMenuAction({ type: 'group', group: 'teen-accessories' })}
                className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-[#FAF3F4] text-sm font-semibold text-[var(--brand-text)] hover:bg-[var(--brand-primary-soft)] hover:text-[var(--brand-primary)]"
              >
                <Crown className="w-4 h-4 text-[var(--brand-primary)]" />
                <span>نوجوان و اکسسوری</span>
              </button>
              <button
                type="button"
                onClick={() => handleMenuAction({ type: 'section', sectionId: 'special-offers' })}
                className="flex items-center gap-2 px-3 py-2.5 rounded-xl bg-[var(--brand-primary-soft)] text-sm font-bold text-[var(--brand-primary)]"
              >
                <Sparkles className="w-4 h-4" />
                <span>پیشنهادهای ویژه</span>
              </button>
            </div>
            <div className="pt-2 border-t border-[var(--brand-border)] flex flex-wrap gap-1.5">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleMenuAction({ type: 'category', category: cat.id })}
                  className="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-[#FAF3F4] text-[var(--brand-text)] hover:bg-[var(--brand-primary)] hover:text-white transition-colors"
                >
                  {cat.title}
                </button>
              ))}
              <button
                type="button"
                onClick={() => handleMenuAction({ type: 'section', sectionId: 'magazine' })}
                className="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-[#FAF3F4] text-[var(--brand-text)]"
              >
                راهنمای خرید
              </button>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};
