import React, { useEffect } from 'react';
import { X, UserCheck, BookOpen, Info, ArrowLeft } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { CategoryId, MagazineArticle, ProductGallerySlide } from '../data/storeData';
import { ProductVisual } from './ProductVisual';

export type ModalState =
  | { type: 'none' }
  | { type: 'account' }
  | { type: 'article'; article: MagazineArticle }
  | { type: 'info'; title: string; body: string }
  | {
      type: 'zoom';
      slide: ProductGallerySlide;
      title: string;
      imageFilter?: string;
      accentColor?: string;
    };

interface PreviewModalProps {
  modal: ModalState;
  onClose: () => void;
  onSelectCategory?: (category: CategoryId) => void;
}

export const PreviewModal: React.FC<PreviewModalProps> = ({
  modal,
  onClose,
  onSelectCategory,
}) => {
  useEffect(() => {
    if (modal.type === 'none') return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [modal.type, onClose]);

  if (modal.type === 'none') return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
    >
      <div
        onClick={onClose}
        className="fixed inset-0 bg-[#1B1014]/60 backdrop-blur-[2px]"
      />

      <div className="relative z-10 w-full max-w-lg bg-[var(--brand-surface)] rounded-3xl border border-[var(--brand-border)] shadow-2xl overflow-hidden">
        {modal.type === 'zoom' ? (
          <div className="p-4 sm:p-5">
            <div className="flex items-center justify-between gap-3 pb-3 mb-3 border-b border-[var(--brand-border)]">
              <h3 className="text-sm font-bold text-[var(--brand-text)] truncate">
                {modal.title} — {modal.slide.label}
              </h3>
              <button
                type="button"
                onClick={onClose}
                className="w-9 h-9 rounded-xl border border-[var(--brand-border)] flex items-center justify-center text-[var(--brand-muted)] hover:text-[var(--brand-text)] cursor-pointer"
                aria-label="بستن بزرگ‌نمایی"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden bg-[#FAF2F3]">
              <ProductVisual
                src={modal.slide.src}
                alt={modal.slide.alt}
                objectPosition={modal.slide.objectPosition}
                scale={modal.slide.scale}
                vectorKey={modal.slide.vectorKey}
                vectorView={modal.slide.vectorView}
                imageFilter={modal.imageFilter}
                accentColor={modal.accentColor}
                className="w-full h-full"
              />
            </div>
          </div>
        ) : (
          <div className="p-6">
            <div className="flex items-start justify-between gap-3 mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[var(--brand-primary-soft)] text-[var(--brand-primary)] flex items-center justify-center shrink-0">
                  {modal.type === 'account' && <UserCheck className="w-5 h-5" />}
                  {modal.type === 'article' && <BookOpen className="w-5 h-5" />}
                  {modal.type === 'info' && <Info className="w-5 h-5" />}
                </div>
                <div>
                  <h3 className="text-base font-bold text-[var(--brand-text)]">
                    {modal.type === 'account' && `حساب کاربری ${BRAND_CONFIG.nameFa}`}
                    {modal.type === 'article' && modal.article.title}
                    {modal.type === 'info' && modal.title}
                  </h3>
                  {modal.type === 'article' && (
                    <p className="text-xs text-[var(--brand-muted)] mt-0.5">
                      {modal.article.categoryLabel} · {modal.article.readTime}
                    </p>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-9 h-9 rounded-xl border border-[var(--brand-border)] flex items-center justify-center text-[var(--brand-muted)] hover:text-[var(--brand-text)] cursor-pointer"
                aria-label="بستن پنجره"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {modal.type === 'account' && (
              <div className="space-y-4">
                <p className="text-sm text-[var(--brand-muted)] leading-6">
                  این بخش صرفاً یک پنجره نمایشی برای دکمه «حساب کاربری» در هدر فروشگاه{' '}
                  {BRAND_CONFIG.nameFa} است. ورود واقعی، ذخیره پروفایل یا دریافت اطلاعات شخصی در این
                  پیش‌نمایش طراحی فعال نیست.
                </p>
                <div className="rounded-2xl bg-[#FCF8F8] border border-[var(--brand-border)] p-4 text-xs text-[var(--brand-text)] space-y-1.5">
                  <p className="font-bold">امکانات فعال در این پیش‌نمایش:</p>
                  <p className="text-[var(--brand-muted)]">
                    جست‌وجوی زنده مدل‌های مجلسی، فیلتر دسته‌بندی‌ها از ۳ ماه تا ۱۵ سال، بررسی تنوع رنگ و سایز در صفحه محصول و ذخیره موقت سبد خرید در مرورگر.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full py-2.5 rounded-xl bg-[var(--brand-primary)] text-white text-sm font-bold hover:brightness-110 transition-all cursor-pointer"
                >
                  متوجه شدم
                </button>
              </div>
            )}

            {modal.type === 'article' && (
              <div className="space-y-4">
                <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-[#FAF2F3]">
                  <ProductVisual
                    src={modal.article.imageSrc}
                    alt={modal.article.title}
                    vectorKey={modal.article.vectorKey}
                    className="w-full h-full"
                  />
                </div>
                <p className="text-sm text-[var(--brand-text)] leading-7">
                  {modal.article.summary}
                </p>
                <ul className="space-y-2 text-xs text-[var(--brand-muted)] leading-6 bg-[#FCF8F8] rounded-2xl p-4 border border-[var(--brand-border)]">
                  {modal.article.bullets.map((bullet, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--brand-primary)] mt-2 shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex items-center justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-4 py-2.5 rounded-xl border border-[var(--brand-border)] text-xs font-semibold text-[var(--brand-muted)] hover:text-[var(--brand-text)] cursor-pointer"
                  >
                    بستن
                  </button>
                  {onSelectCategory && (
                    <button
                      type="button"
                      onClick={() => {
                        const target = modal.article.targetCategory;
                        onClose();
                        onSelectCategory(target);
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[var(--brand-primary)] text-white text-xs font-bold hover:brightness-110 cursor-pointer"
                    >
                      <span>مشاهده مدل‌های مرتبط</span>
                      <ArrowLeft className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            )}

            {modal.type === 'info' && (
              <div className="space-y-4">
                <p className="text-sm text-[var(--brand-muted)] leading-7">{modal.body}</p>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full py-2.5 rounded-xl bg-[var(--brand-primary)] text-white text-sm font-bold hover:brightness-110 transition-all cursor-pointer"
                >
                  بستن
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
