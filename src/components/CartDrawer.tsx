import React, { useEffect } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, Info } from 'lucide-react';
import { getProductById } from '../data/storeData';
import { calculateFinalPrice, formatToman, toPersianDigits } from '../utils/format';
import { ProductVisual } from './ProductVisual';

export interface CartItem {
  key: string;
  productId: string;
  colorId: string;
  optionId: string;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
  onNavigateProduct: (productId: string) => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onNavigateProduct,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const resolvedItems = items
    .map((item) => {
      const product = getProductById(item.productId);
      if (!product) return null;
      const color = product.colors.find((c) => c.id === item.colorId) ?? product.colors[0];
      const option = product.options.find((o) => o.id === item.optionId) ?? product.options[0];
      const variant = product.variants.find(
        (v) => v.colorId === item.colorId && v.optionId === item.optionId
      );
      const maxStock = variant?.stock ?? 0;
      const unitBasePrice = variant?.price ?? 0;
      const unitFinalPrice = calculateFinalPrice(unitBasePrice, product.discountPercent);
      return {
        ...item,
        product,
        color,
        option,
        maxStock,
        unitFinalPrice,
        lineTotal: unitFinalPrice * item.quantity,
      };
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const totalCount = resolvedItems.reduce((acc, row) => acc + row.quantity, 0);
  const grandTotal = resolvedItems.reduce((acc, row) => acc + row.lineTotal, 0);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="سبد خرید"
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#1B1014]/55 backdrop-blur-[2px] transition-opacity"
      />

      {/* Drawer Panel */}
      <aside className="relative w-full max-w-md bg-[var(--brand-surface)] h-full shadow-2xl border-r border-[var(--brand-border)] flex flex-col z-10">
        {/* Drawer Header */}
        <div className="px-5 py-4 border-b border-[var(--brand-border)] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[var(--brand-primary-soft)] text-[var(--brand-primary)] flex items-center justify-center">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-[var(--brand-text)]">سبد خرید شما</h2>
              <p className="text-xs text-[var(--brand-muted)] tabular-nums">
                {toPersianDigits(totalCount)} کالا انتخاب شده
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-xl border border-[var(--brand-border)] flex items-center justify-center text-[var(--brand-muted)] hover:text-[var(--brand-text)] hover:border-[var(--brand-primary)] transition-colors cursor-pointer"
            aria-label="بستن سبد خرید"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3">
          {resolvedItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center px-4 py-12">
              <div className="w-16 h-16 rounded-2xl bg-[#FAF3F4] text-[var(--brand-primary)] flex items-center justify-center mb-4">
                <ShoppingBag className="w-8 h-8" strokeWidth={1.5} />
              </div>
              <h3 className="text-base font-bold text-[var(--brand-text)]">
                سبد خرید خالی است
              </h3>
              <p className="text-xs text-[var(--brand-muted)] mt-1.5 leading-5 max-w-xs">
                برای آزمایش سبد خرید مشترک بین صفحه اصلی و صفحه جزئیات، یکی از پیراهن‌های مجلسی یا اکسسوری‌ها را انتخاب و اضافه کنید.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-5 px-5 py-2.5 rounded-xl bg-[var(--brand-primary)] text-white text-xs font-bold hover:brightness-110 transition-all cursor-pointer"
              >
                بازگشت به فروشگاه
              </button>
            </div>
          ) : (
            resolvedItems.map((row) => {
              const slide = row.product.gallery[0];
              return (
                <div
                  key={row.key}
                  className="p-3.5 rounded-2xl border border-[var(--brand-border)] bg-[#FCF8F8] flex gap-3.5"
                >
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onNavigateProduct(row.product.id);
                    }}
                    className="w-20 h-20 rounded-xl overflow-hidden shrink-0 border border-[var(--brand-border)] bg-white cursor-pointer"
                  >
                    <ProductVisual
                      src={slide?.src}
                      alt={row.product.nameFa}
                      objectPosition={slide?.objectPosition}
                      scale={slide?.scale}
                      vectorKey={slide?.vectorKey}
                      accentColor={row.color?.hex}
                      imageFilter={row.color?.imageFilter}
                      className="w-full h-full"
                    />
                  </button>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            onClose();
                            onNavigateProduct(row.product.id);
                          }}
                          className="text-right text-sm font-bold text-[var(--brand-text)] hover:text-[var(--brand-primary)] line-clamp-2 transition-colors cursor-pointer"
                        >
                          {row.product.nameFa}
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(row.key)}
                          className="p-1.5 rounded-lg text-[var(--brand-muted)] hover:text-[var(--brand-danger)] hover:bg-red-50 transition-colors shrink-0 cursor-pointer"
                          aria-label={`حذف ${row.product.nameFa}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] text-[var(--brand-muted)]">
                        <span className="inline-flex items-center gap-1">
                          <span
                            className="w-2.5 h-2.5 rounded-full border border-black/15 inline-block"
                            style={{ backgroundColor: row.color?.hex }}
                          />
                          <span>{row.color?.nameFa}</span>
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{row.option?.label}</span>
                      </div>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-2">
                      {/* Quantity Stepper capped by variant stock */}
                      <div className="inline-flex items-center rounded-xl border border-[var(--brand-border)] bg-white p-0.5">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(row.key, 1)}
                          disabled={row.quantity >= row.maxStock}
                          className="w-7 h-7 rounded-lg flex items-center justify-center text-[var(--brand-text)] hover:bg-[var(--brand-primary-soft)] hover:text-[var(--brand-primary)] disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
                          aria-label="افزایش تعداد"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-7 text-center text-xs font-bold tabular-nums text-[var(--brand-text)]">
                          {toPersianDigits(row.quantity)}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(row.key, -1)}
                          disabled={row.quantity <= 1}
                          className="w-7 h-7 rounded-lg flex items-center justify-center text-[var(--brand-text)] hover:bg-[#FAF3F4] disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
                          aria-label="کاهش تعداد"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="text-left">
                        <span className="text-sm font-extrabold text-[var(--brand-text)] tabular-nums">
                          {formatToman(row.lineTotal)}
                        </span>
                        <span className="text-[10px] text-[var(--brand-muted)] mr-1">تومان</span>
                        {row.quantity > 1 && (
                          <span className="block text-[10px] text-[var(--brand-muted)] tabular-nums">
                            واحد: {formatToman(row.unitFinalPrice)} تومان
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer Summary */}
        {resolvedItems.length > 0 && (
          <div className="p-5 border-t border-[var(--brand-border)] bg-white space-y-3.5">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-[var(--brand-muted)]">جمع کل سبد</span>
              <div className="flex items-baseline gap-1">
                <span className="text-xl font-extrabold text-[var(--brand-text)] tabular-nums">
                  {formatToman(grandTotal)}
                </span>
                <span className="text-xs font-medium text-[var(--brand-muted)]">تومان</span>
              </div>
            </div>

            <div className="flex items-start gap-2 rounded-xl bg-[var(--brand-primary-soft)] px-3 py-2.5 text-[11px] leading-5 text-[var(--brand-text)]">
              <Info className="w-4 h-4 text-[var(--brand-primary)] shrink-0 mt-0.5" />
              <span>
                این پیش‌نمایش برای بررسی تجربه خرید است؛ پرداخت واقعی و ثبت اطلاعات شخصی در این
                نسخه انجام نمی‌شود.
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onClearCart}
                className="px-3.5 py-3 rounded-xl border border-[var(--brand-border)] text-xs font-semibold text-[var(--brand-muted)] hover:text-[var(--brand-danger)] hover:border-red-200 transition-colors cursor-pointer"
              >
                خالی کردن سبد
              </button>
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-3 px-4 rounded-xl bg-[var(--brand-primary)] text-white text-sm font-bold hover:brightness-110 transition-all cursor-pointer"
              >
                ادامه بررسی مدل‌ها
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
};
