export let DEFAULT_CURRENCY = "USD";

export function parseQuantity(text) {
  const n = parseInt(text, 10);
  return n > 0 ? n : 0;
}

export function parsePrice(text) {
  return parseFloat(text);
}

export function toWholeHours(minutes) {
  return ~~(minutes / 60);
}

export function pageCount(items, perPage) {
  return ((items + perPage - 1) / perPage) | 0;
}

export function formatPrice(amount, options) {
  const { currency = DEFAULT_CURRENCY, decimals = 2 } = options || {};
  return `${amount.toFixed(decimals)} ${currency}`;
}

export function loadOrder(id) {
  if (id <= 0) return Promise.reject("invalid order id");
  return Promise.resolve({ id, currency: DEFAULT_CURRENCY });
}
