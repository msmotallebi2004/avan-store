const PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];

export function toPersianDigits(input: string | number): string {
  return String(input).replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)] ?? digit);
}

export function formatToman(amount: number): string {
  const rounded = Math.max(0, Math.round(amount));
  const formatted = rounded.toLocaleString('en-US');
  return toPersianDigits(formatted);
}

export function calculateFinalPrice(basePrice: number, discountPercent: number): number {
  if (!discountPercent || discountPercent <= 0) {
    return basePrice;
  }
  return Math.round((basePrice * (100 - discountPercent)) / 100);
}
