import type { FeeLimits } from "./types";

export const DUBAI_FEE_RULES = {
  civil: {
    rate: 0.06,
    minimum: 500,
    tiers: [
      { upper: 500000, maximum: 20000 },
      { upper: 1000000, maximum: 30000 },
      { upper: Infinity, maximum: 40000 },
    ],
  },

  commercial: {
    threshold: 500000,
    registration: {
      rate: 0.06,
      minimum: 500,
      maximum: 5000,
    },
    subsequent: {
      rate: 0.06,
      minimum: 500,
      maximum: 15000,
    },
  },

  labour: {
    threshold: 100000,
    rate: 0.05,
    maximum: 20000,
  },

  execution: {
    rate: 0.02,
    minimum: 200,
    maximum: 5000,
    commercialRegistration: 1000,
    commercialSubsequent: 1000,
  },
} as const;

export function normalizeAmount(value: string): string {
  return value
    .trim()
    .replace(/[٠-٩]/g, digit =>
      String("٠١٢٣٤٥٦٧٨٩".indexOf(digit))
    )
    .replace(/[۰-۹]/g, digit =>
      String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit))
    )
    .replace(/٫/g, ".")
    .replace(/٬/g, ",");
}

export function parseAmount(value: string): number | null {
  const normalized = normalizeAmount(value);

  const valid =
    /^(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d{1,2})?$/.test(
      normalized
    );

  if (!valid) return null;

  const amount = Number(normalized.replace(/,/g, ""));

  if (
    !Number.isFinite(amount) ||
    amount <= 0 ||
    amount > 100000000000
  ) {
    return null;
  }

  return amount;
}

export function applyFee(
  amount: number,
  limits: FeeLimits
): number {
  const fils = Math.round(amount * 100);
  const basisPoints = Math.round(limits.rate * 10000);

  const calculatedFils = Math.round(
    (fils * basisPoints) / 10000
  );

  return Math.min(
    limits.maximum,
    Math.max(limits.minimum, calculatedFils / 100)
  );
}

// Convert integral fils and basis points directly so even a fraction of one fils rounds up.
export function wholeDirhamFee(amount:number, limits:FeeLimits) {
  const charge = Math.ceil(Math.round(amount*100)*Math.round(limits.rate*10000)/1000000);
  return Math.min(limits.maximum, Math.max(limits.minimum,charge));
}

export function civilFee(amount: number): number {
  const tier = DUBAI_FEE_RULES.civil.tiers.find(
    item => amount <= item.upper
  );

  return wholeDirhamFee(amount, {
    rate: DUBAI_FEE_RULES.civil.rate,
    minimum: DUBAI_FEE_RULES.civil.minimum,
    maximum: tier?.maximum ?? 40000,
  });
}