export function formatCurrency(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(value);
}

export function buildOrderId() {
  const seed = String(Date.now()).slice(-5);
  return `UK-${seed}`;
}
