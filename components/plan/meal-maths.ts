// Money is in integer cents. Blanks carry a different meaning from an explicit zero.
export function cents(input: string): number | null {
  const clean = input.trim();
  if (!/^\d{1,5}(?:\.\d{1,2})?$/.test(clean)) return null;
  const [whole, fraction = ""] = clean.split(".");
  return Number(whole) * 100 + Number(fraction.padEnd(2, "0"));
}

export type Quote = {
  adult: string;
  child: string;
  min: string;
  max: string;
  below: string;
  above: string;
  fees: string;
};

export function familyTotal(adults: number, children: number[], quote: Quote, height: boolean) {
  const rate = cents(quote.adult);
  if (!rate) return { error: "Enter the adult price." } as const;
  const [min, max] = [Number(quote.min), Number(quote.max)];
  const limit = height ? 240 : 18;
  if (children.length && (![quote.min, quote.max].every(v => /^\d{1,3}$/.test(v)) || min > max || max > limit)) {
    return { error: "Check both ends of the child band." } as const;
  }
  let kids = 0;
  for (const n of children) {
    const charge = cents(n < min ? quote.below : n > max ? quote.above : quote.child);
    if (charge === null) {
      return { error: n < min ? "Check the rate below the band." : n > max ? "Check the rate above the band." : "Enter the child price." } as const;
    }
    kids += charge;
  }
  const subtotal = adults * rate + kids;
  const fees = cents(quote.fees);
  return { adults: adults * rate, kids, subtotal, total: fees === null ? null : subtotal + fees } as const;
}

export function orderWindow<T extends {last: number, close: number}>(rows: T[], arrival: number, wait: number) {
  const projected = arrival + wait;
  return {
    projected,
    orders: rows.filter(row => row.last > projected).length,
    closing: rows.filter(row => row.close > projected).length,
  };
}

export function bowlBill(first: number, second: number, additions: string) {
  const extras = cents(additions);
  if (extras === null) return null;
  const total = first + second + extras;
  return { total, left: 1000 - total };
}
