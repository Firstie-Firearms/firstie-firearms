"use client"

import useSWR from "swr"
import { getCommerceProduct } from "@/lib/commerce-products"

export function useSelectedVariant(productKey?: string) {
  const { data, mutate } = useSWR<string | null>(
    productKey ? `selected-variant:${productKey}` : null,
    null,
    { fallbackData: null, revalidateOnFocus: false, revalidateOnReconnect: false },
  )
  return {
    selectedSku: data ?? null,
    setSelectedSku: (sku: string) => void mutate(sku, { revalidate: false }),
  }
}

export function variantSelectorId(productKey: string, placement: string) {
  return `variant-selector-${productKey}-${placement}`
}

export function focusVisibleVariantSelector(productKey: string) {
  const groups = document.querySelectorAll<HTMLElement>(`[data-variant-selector="${productKey}"]`)
  const visible = Array.from(groups).find((group) => group.offsetParent !== null)
  if (!visible) return
  visible.scrollIntoView({ behavior: "smooth", block: "center" })
  visible.querySelector<HTMLButtonElement>('[role="radio"]')?.focus({ preventScroll: true })
}

interface VariantSelectorProps {
  productKey: string
  gold: string
  placement: string
  className?: string
}

export function VariantSelector({ productKey, gold, placement, className = "" }: VariantSelectorProps) {
  const product = getCommerceProduct(productKey)
  const { selectedSku, setSelectedSku } = useSelectedVariant(productKey)
  if (!product?.variants?.length) return null

  const labelId = `${variantSelectorId(productKey, placement)}-label`
  const selected = product.variants.find((variant) => variant.sku === selectedSku)

  return (
    <div className={`flex flex-col gap-2 ${className}`} data-variant-selector={productKey}>
      <p id={labelId} className="text-sm font-semibold text-foreground">
        {product.optionName ?? "Option"}:{" "}
        <span className="font-normal text-muted-foreground">{selected?.label ?? "Select one"}</span>
      </p>
      <div role="radiogroup" aria-labelledby={labelId} className="flex flex-col gap-2">
        {product.variants.map((variant) => {
          const isSelected = variant.sku === selectedSku
          return (
            <button
              key={variant.sku}
              type="button"
              role="radio"
              aria-checked={isSelected}
              onClick={() => setSelectedSku(variant.sku)}
              className="flex items-center gap-3 rounded-sm border px-3 py-2 text-left text-sm text-foreground transition-colors hover:bg-foreground/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              style={{ borderColor: isSelected ? gold : "var(--border)", boxShadow: isSelected ? `inset 0 0 0 1px ${gold}` : undefined }}
            >
              <span
                aria-hidden="true"
                className="size-4 shrink-0 rounded-full border border-foreground/30"
                style={{ backgroundColor: variant.swatch }}
              />
              <span>{variant.label}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
