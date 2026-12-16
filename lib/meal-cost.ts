// Use integer cents. Extras are totals for the whole group, including any taxes.
export function cost(values: string[]) {
  const [guests, rate, minimum, extras] = values;
  const positive = /^\d{1,5}$/;
  const currency = /^\d{1,6}(\.\d{1,2})?$/;
  if (!guests || !rate) return null;
  if (
    !positive.test(guests) ||
    +guests < 1 ||
    !positive.test(minimum || "0") ||
    !currency.test(rate) ||
    +rate <= 0 ||
    !currency.test(extras || "0")
  )
    return "invalid";
  const portions = Math.max(+guests, +minimum || 0);
  const total = portions * Math.round(+rate * 100) + Math.round((+extras || 0) * 100);
  return { portions, total, perPerson: Math.round(total / +guests) };
}
