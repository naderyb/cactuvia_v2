import { z } from "zod";
import { MAX_CART_LINES, MAX_LINE_QUANTITY } from "@/types/cart";

export const cartLineSchema = z.object({
  productId: z
    .string()
    .min(1)
    .max(100)
    .regex(/^[a-z0-9-]+$/),
  quantity: z.number().int().min(1).max(MAX_LINE_QUANTITY),
});

export const cartRequestSchema = z
  .object({ lines: z.array(cartLineSchema).max(MAX_CART_LINES) })
  .strict();

export type CartRequest = z.infer<typeof cartRequestSchema>;
