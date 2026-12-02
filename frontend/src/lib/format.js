const inr = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  maximumFractionDigits: 0,
});

/** 1299 → "₹1,299" */
export function formatPrice(amount) {
  return inr.format(Number(amount) || 0);
}

/** Percentage off, rounded down. Returns 0 when there is no real discount. */
export function discountPercent(price, discountPrice) {
  if (!discountPrice || discountPrice >= price) return 0;
  return Math.floor(((price - discountPrice) / price) * 100);
}

/** The price the customer pays (display only; the backend computes real totals). */
export function effectivePrice(product) {
  const { price, discountPrice } = product;
  return discountPrice && discountPrice < price ? discountPrice : price;
}
