export interface OrderReceipt {
  reference: string;
  placedAt: string; // ISO date
  lines: { name: string; quantity: number; lineTotalDZD: number }[];
  totalDZD: number;
}

export type FieldErrors = Record<string, string[] | undefined>;
