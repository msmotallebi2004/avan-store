import React from 'react';
import { ShoppingBag, ArrowUpLeft } from 'lucide-react';
import { Product, getProductMinPriceInfo } from '../data/storeData';
import { formatToman, toPersianDigits } from '../utils/format';
import { ProductVisual } from './ProductVisual';

interface ProductCardProps {
  product: Product;
  onNavigateProduct: (productId: string) => void;
  onQuickAdd: (product: Product) => void;
  compact?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onNavigateProduct,
  onQuickAdd,
  compact = false,
}) => {
  const { basePrice, finalPrice, hasStock } = getProductMinPriceInfo(product);
  const primarySlide = product.gallery[0];
  const primaryColor = product.colors[0];

  const handleActionClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (product.requiresSelectionOnCard || product.options.length > 1 || product.colors.length > 1) {
      onNavigateProduct(product.id);
    } else {
      onQuickAdd(product);
    }
  };

  return (
    <article
      className={`group flex flex-col justify-between bg-[var(--brand-surface)] rounded-2xl border border-[var(--brand-border)] overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg ${
        compact ? 'p-3.5' : 'p-4'
      }`}
    >
      <div>
        <button
          type="button"
          onClick={() => onNavigateProduct(product.id)}
          className="relative block w-full aspect-[4/3] rounded-xl overflow-hidden bg-[#FAF2F3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] cursor-pointer"
          aria-label={product.nameFa}
        >
          <ProductVisual
            src={primarySlide?.src}
            alt={product.nameFa}
            objectPosition={primarySlide?.objectPosition}
            scale={primarySlide?.scale}
            vectorKey={primarySlide?.vectorKey}
            vectorView={primarySlide?.vectorView}
            accentColor={primaryColor?.hex}
            className="w-full h-full"
            imgClassName="group-hover:scale-[1.03]"
          />
          {product.discountPercent > 0 && (
            <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-lg text-xs font-bold text-white bg-[var(--brand-primary)] shadow-sm tabular-nums">
              {toPersianDigits(product.discountPercent)}٪ تخفیف
            </span>
          )}
        </button>

        {/* Color Swatches & Atelier Label */}
        <div className="flex items-center justify-between gap-2 mt-3 mb-2">
          <div className="flex items-center gap-1.5" aria-label="رنگ‌های موجود">
            {product.colors.map((color) => (
              <span
                key={color.id}
                title={color.nameFa}
                className="w-3.5 h-3.5 rounded-full border border-black/15 shadow-xs"
                style={{ backgroundColor: color.hex }}
              />
            ))}
          </div>
          <span className="text-[11px] font-medium text-[var(--brand-muted)] font-latin">
            {product.brand}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onNavigateProduct(product.id)}
          className="text-right w-full focus-visible:outline-none focus-visible:text-[var(--brand-primary)] cursor-pointer"
        >
          <h3 className="text-sm sm:text-[15px] font-bold text-[var(--brand-text)] leading-snug line-clamp-2 min-h-[2.6rem] group-hover:text-[var(--brand-primary)] transition-colors">
            {product.nameFa}
          </h3>
        </button>
      </div>

      <div className="mt-3 pt-3 border-t border-[#F4E9EB] flex items-end justify-between gap-2">
        <div className="flex flex-col min-w-0">
          {product.discountPercent > 0 ? (
            <span className="text-xs text-[var(--brand-muted)] line-through tabular-nums">
              {formatToman(basePrice)}
            </span>
          ) : (
            <span className="text-[11px] text-[var(--brand-muted)]">قیمت نمونه</span>
          )}
          <div className="flex items-baseline gap-1 text-[var(--brand-text)]">
            <span className="text-base sm:text-[17px] font-extrabold tabular-nums">
              {formatToman(finalPrice)}
            </span>
            <span className="text-[11px] font-medium text-[var(--brand-muted)]">تومان</span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleActionClick}
          disabled={!hasStock}
          className={`shrink-0 inline-flex items-center gap-1.5 rounded-xl font-semibold text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)] ${
            compact ? 'px-2.5 py-2' : 'px-3 py-2'
          } ${
            hasStock
              ? 'bg-[var(--brand-primary-soft)] text-[var(--brand-primary)] hover:bg-[var(--brand-primary)] hover:text-white cursor-pointer'
              : 'bg-[#FAF3F4] text-[#B8A5A9] cursor-not-allowed'
          }`}
          title={
            product.requiresSelectionOnCard || product.options.length > 1 || product.colors.length > 1
              ? 'انتخاب رنگ و سایز در صفحه محصول'
              : 'افزودن به سبد خرید'
          }
        >
          {!hasStock ? (
            <span>ناموجود</span>
          ) : product.requiresSelectionOnCard ||
            product.options.length > 1 ||
            product.colors.length > 1 ? (
            <>
              <span>انتخاب</span>
              <ArrowUpLeft className="w-3.5 h-3.5" />
            </>
          ) : (
            <>
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>افزودن</span>
            </>
          )}
        </button>
      </div>
    </article>
  );
};
