import React from 'react';
import { ArrowUp, Instagram, Send, Globe } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';

export interface FooterInfoPayload {
  title: string;
  body: string;
}

interface FooterProps {
  onGoHome: () => void;
  onOpenInfoModal: (info: FooterInfoPayload) => void;
  extraBottomPadding?: boolean;
}

export const Footer: React.FC<FooterProps> = ({
  onGoHome,
  onOpenInfoModal,
  extraBottomPadding = false,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      className={`mt-14 px-3 sm:px-6 ${
        extraBottomPadding ? 'pb-24 lg:pb-8' : 'pb-8'
      }`}
    >
      <div className="max-w-[1280px] mx-auto bg-[var(--brand-surface)] rounded-3xl border border-[var(--brand-border)] p-6 sm:p-10 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-8 border-b border-[var(--brand-border)]">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={onGoHome}
              className="w-14 h-14 rounded-full overflow-hidden border border-[#E7C6CB] shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--brand-primary)]"
              style={{ backgroundColor: BRAND_CONFIG.logoBackdrop }}
              aria-label={`بازگشت به صفحه اصلی ${BRAND_CONFIG.nameFa}`}
            >
              <img
                src={BRAND_CONFIG.logoUrl}
                alt={`${BRAND_CONFIG.nameFa} - ${BRAND_CONFIG.nameEn}`}
                className="w-full h-full object-cover object-center"
              />
            </button>
            <div>
              <p className="text-sm font-bold text-[var(--brand-text)]">
                فروشگاه آنلاین {BRAND_CONFIG.nameFa} ({BRAND_CONFIG.nameEn})
              </p>
              <p className="text-xs text-[var(--brand-muted)] mt-0.5">
                {BRAND_CONFIG.domain} · {BRAND_CONFIG.slogan}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[var(--brand-border)] text-xs font-semibold text-[var(--brand-text)] hover:border-[var(--brand-primary)] hover:text-[var(--brand-primary)] transition-colors cursor-pointer"
          >
            <span>بازگشت به بالا</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 py-8">
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-[var(--brand-text)]">
              درباره {BRAND_CONFIG.nameFa}
            </h4>
            <p className="text-xs leading-6 text-[var(--brand-muted)]">
              {BRAND_CONFIG.nameFa} ({BRAND_CONFIG.nameEn}) یک پیش‌نمایش فروشگاهی تخصصی برای معرفی
              لباس‌های مهمانی و مجلسی دخترانه از سایز ۳ ماه تا ۱۵ سال است که با تکیه بر لطافت پارچه،
              انتخاب آسان سایز و تجربه خرید راست‌به‌چپ طراحی شده است.
            </p>
          </div>

          <div className="space-y-2.5">
            <h4 className="text-sm font-bold text-[var(--brand-text)]">راهنمای خرید</h4>
            <ul className="space-y-2 text-xs text-[var(--brand-muted)]">
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onOpenInfoModal({
                      title: 'نحوه انتخاب سایز ۳ ماه تا ۱۵ سال',
                      body: 'در صفحه هر پیراهن، سایزهای استاندارد متناسب با رده سنی آن مدل (از ۳ تا ۲۴ ماه نوزادی تا ۸ تا ۱۵ سال نوجوان) درج شده‌اند و قیمت و موجودی هر ترکیب رنگ و سایز جداگانه نمایش داده می‌شود.',
                    })
                  }
                  className="hover:text-[var(--brand-primary)] transition-colors cursor-pointer"
                >
                  راهنمای انتخاب سایز و رده سنی
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onOpenInfoModal({
                      title: 'شرایط ارسال (نمونه)',
                      body: 'اطلاعات زمان ارسال و بسته‌بندی هدیه در کارت محصول به صورت نمونه نمایش داده شده‌اند تا ساختار چیدمان صفحه محصول بررسی شود.',
                    })
                  }
                  className="hover:text-[var(--brand-primary)] transition-colors cursor-pointer"
                >
                  شیوه‌های ارسال نمایشی
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onOpenInfoModal({
                      title: 'فرآیند انتخاب و افزودن به سبد',
                      body: 'در این پیش‌نمایش می‌توانید مدل‌ها را جست‌وجو یا فیلتر کنید، رنگ و سایز دلخواه را برگزینید و به سبد خرید آزمایشی بیفزایید. پرداخت واقعی فعال نیست.',
                    })
                  }
                  className="hover:text-[var(--brand-primary)] transition-colors cursor-pointer"
                >
                  فرآیند بررسی و سبد خرید نمونه
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h4 className="text-sm font-bold text-[var(--brand-text)]">خدمات مشتریان</h4>
            <ul className="space-y-2 text-xs text-[var(--brand-muted)]">
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onOpenInfoModal({
                      title: 'پشتیبانی و پاسخ‌گویی (پیش‌نمایش)',
                      body: `این نسخه صرفاً برای نمایش طراحی رابط کاربری و تجربه خرید برند ${BRAND_CONFIG.nameFa} آماده شده و فاقد اطلاعات تماس واقعی یا نشانی فیزیکی است.`,
                    })
                  }
                  className="hover:text-[var(--brand-primary)] transition-colors cursor-pointer"
                >
                  پرسش‌های متداول خریداران
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onOpenInfoModal({
                      title: 'ضمانت کیفیت دوخت و تعویض سایز (شرایط نمایشی)',
                      body: 'توضیحات مهلت بررسی و امکان تعویض سایز درج‌شده در صفحه جزئیات محصول، متن نمونه جهت تکمیل بخش‌های طراحی هستند.',
                    })
                  }
                  className="hover:text-[var(--brand-primary)] transition-colors cursor-pointer"
                >
                  شرایط نمایشی تعویض سایز
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    onOpenInfoModal({
                      title: 'حریم خصوصی کاربر',
                      body: 'سبد خرید آزمایشی تنها در حافظه مرورگر خود شما (localStorage) نگهداری می‌شود و هیچ اطلاعات شخصی دریافت یا ارسال نمی‌شود.',
                    })
                  }
                  className="hover:text-[var(--brand-primary)] transition-colors cursor-pointer"
                >
                  سیاست حریم خصوصی پیش‌نمایش
                </button>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold text-[var(--brand-text)]">شبکه‌های اجتماعی</h4>
            <p className="text-xs text-[var(--brand-muted)] leading-5">
              صفحات رسمی معرفی کلکسیون {BRAND_CONFIG.nameFa} در نسخه نهایی به حساب‌های شما متصل می‌شوند.
            </p>
            <div className="flex items-center gap-2.5">
              {[
                { label: `اینستاگرام ${BRAND_CONFIG.nameFa}`, icon: Instagram },
                { label: `تلگرام ${BRAND_CONFIG.nameFa}`, icon: Send },
                { label: `وب‌سایت ${BRAND_CONFIG.nameFa}`, icon: Globe },
              ].map(({ label, icon: Icon }) => (
                <button
                  key={label}
                  type="button"
                  onClick={() =>
                    onOpenInfoModal({
                      title: label,
                      body: 'لینک شبکه اجتماعی در این پیش‌نمایش طراحی به صورت نمایشی در نظر گرفته شده است.',
                    })
                  }
                  className="w-10 h-10 rounded-xl border border-[var(--brand-border)] flex items-center justify-center text-[var(--brand-muted)] hover:text-[var(--brand-primary)] hover:border-[var(--brand-primary)] hover:bg-[var(--brand-primary-soft)] transition-colors cursor-pointer"
                  aria-label={label}
                >
                  <Icon className="w-4 h-4" />
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-5 border-t border-[var(--brand-border)] flex flex-col sm:flex-row items-center justify-between gap-2 text-center sm:text-right">
          <p className="text-xs font-medium text-[var(--brand-muted)]">
            {BRAND_CONFIG.disclaimerNotice}
          </p>
          <p className="text-xs text-[var(--brand-muted)] font-latin">
            {BRAND_CONFIG.nameEn} Couture Concept Storefront
          </p>
        </div>
      </div>
    </footer>
  );
};
