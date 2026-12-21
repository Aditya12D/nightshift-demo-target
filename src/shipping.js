// Shipping helpers for the demo shop.

export function parseWeightGrams(input) {
  const grams = parseInt(input, 10);
  return Number.isNaN(grams) ? 0 : grams;
}

export function shippingCost(weightGrams) {
  if (weightGrams <= 0) {
    return 0;
  }
  return weightGrams <= 1000 ? 4.99 : 9.99;
}

export function deliveryCity(order) {
  return order && order.address && order.address.city;
}
