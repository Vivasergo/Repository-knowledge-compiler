export function shippingCents(subtotalCents) {
  if (!Number.isSafeInteger(subtotalCents) || subtotalCents < 0) {
    throw new RangeError("Expected a non-negative subtotal in cents");
  }
  return subtotalCents >= 5000 ? 0 : 399;
}
