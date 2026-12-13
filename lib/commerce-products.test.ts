import { describe, expect, it } from "vitest"
import { COMMERCE_PRODUCTS } from "@/lib/commerce-products"

describe("2027 commerce product mappings", () => {
  it("uses each live BigCommerce product and variant", () => {
    expect(COMMERCE_PRODUCTS).toMatchObject({
      "usna-2027": { productId: 112, variantId: 77 },
      "usma-2027": { productId: 113, variantId: 78 },
      "usafa-2027": { productId: 114, variantId: 79 },
    })
  })
})
