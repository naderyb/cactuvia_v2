import "server-only";
import { createMockRepository } from "./mock-repository";
import type { ProductRepository } from "./repository";

// The single swap point. When Payload arrives, return its adapter here.
export const productRepository: ProductRepository = createMockRepository();
