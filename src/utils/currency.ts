/** Converts monetary values from cents to standard currency units. */
export function centsToUnits(cents: number): number {
  return cents / 100;
}

/**
 * Formats a numeric value into a currency string (defaults to USD).
 *
 * @param value - The numeric amount to format.
 * @param currency - The ISO currency code (defaults to 'USD').
 * @returns The formatted currency string.
 */
export function formatCurrency(value: number, currency: string = 'USD'): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    maximumFractionDigits: 2,
  }).format(value);
}

/**
 * Formats a value as either currency or decimal, with zero fraction digits.
 *
 * @param value - The numeric value to format.
 * @param currency - Optional ISO currency code.
 * @returns The formatted string.
 */
export function formatValue(value: number, currency?: string): string {
  const options: Intl.NumberFormatOptions = currency
    ? { style: 'currency', currency, maximumFractionDigits: 0 }
    : { style: 'decimal', maximumFractionDigits: 0 };
  return new Intl.NumberFormat('en-US', options).format(value);
}
