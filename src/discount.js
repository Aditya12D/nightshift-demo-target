// Discount helpers for the demo shop.

export function parseDiscount(text, capText) {
  const percent = Number.parseFloat(text);
  const cap = Number.parseFloat(capText);
  return Number.isNaN(percent) ? 0 : Math.min(percent, cap);
}

export function discountedCents(priceCents, percent) {
  return ~~(priceCents * (100 - percent) / 100);
}

export function loadCoupon(code) {
  if (!code) return Promise.reject("missing coupon code");
  return Promise.resolve({ code, percent: 10 });
}
