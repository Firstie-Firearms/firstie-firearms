import type { Academy } from "@/types";

export type CommerceProductKey = `${Lowercase<Academy>}-${string}`;

export interface CommerceProductVariant {
  sku: string;
  label: string;
  swatch: string;
}

export interface CommerceProductMapping {
  key: CommerceProductKey;
  academy: Academy;
  year: string;
  sku: string;
  optionName?: string;
  variants?: CommerceProductVariant[];
}

// The dedicated checkout test route uses BigCommerce's $0 test product.
export const CHECKOUT_TEST_PRODUCT = {
  productId: 118,
  variantId: 83,
} as const

// Add future products here after creating the corresponding BigCommerce
// product/variant. Never place IDs inside visual components.
export const COMMERCE_PRODUCTS: Record<string, CommerceProductMapping> = {
  "usna-2027": {
    key: "usna-2027",
    academy: "USNA",
    year: "2027",
    sku: "USNA-2027-G19XV",
  },
  // BigCommerce product 113 / variant 78
  "usma-2027": {
    key: "usma-2027",
    academy: "USMA",
    year: "2027",
    sku: "USMA-2027-G19XV",
  },
  // BigCommerce product 114, "Color" option: variant 84 (Bolt Blue), 85 (Gold)
  "usafa-2027": {
    key: "usafa-2027",
    academy: "USAFA",
    year: "2027",
    sku: "USAFA-2027-G19XV",
    optionName: "Color",
    variants: [
      { sku: "USAFA-2027-G19XV-BLUE", label: "Bolt Blue", swatch: "#1f4fd1" },
      { sku: "USAFA-2027-G19XV-GOLD", label: "Gold - '27 Class Color", swatch: "#c9a24a" },
    ],
  },
};

export function getCommerceProduct(key: string) {
  return COMMERCE_PRODUCTS[key];
}

export function productHasVariants(key: string) {
  return (getCommerceProduct(key)?.variants?.length ?? 0) > 0;
}

export function isCommerceProductConfigured(key: string) {
  const product = getCommerceProduct(key);
  return Boolean(product?.sku);
}

export function commerceProductKey(
  academy: Academy,
  classYear: string,
): CommerceProductKey {
  const year = classYear.replace(/\D/g, "");
  return `${academy.toLowerCase() as Lowercase<Academy>}-${year}`;
}
