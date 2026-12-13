import { NextResponse } from "next/server"
import { cookies } from "next/headers"
import { getCart, updateCartItem, removeCartItem, isBigCommerceNotFound, commerceErrorStatus } from "@/lib/bigcommerce"
import { CART_COOKIE } from "@/lib/cart-cookie"

export const runtime = "nodejs"
const MAX_QUANTITY = 5
function isSafeItemId(itemId: string) {
  return (
    itemId.length > 0 &&
    itemId.length <= 128 &&
    !itemId.includes("/") &&
    !itemId.includes("\\") &&
    !/[\u0000-\u001f]/.test(itemId)
  )
}

async function cartId() {
  return (await cookies()).get(CART_COOKIE)?.value
}

export async function PATCH(request: Request, { params }: { params: Promise<{ itemId: string }> }) {
  try {
    const { itemId } = await params
    const body = (await request.json()) as { quantity?: unknown }
    const id = await cartId()
    const quantity = Number(body.quantity)
    if (!id || !isSafeItemId(itemId) || !Number.isInteger(quantity) || quantity < 1 || quantity > MAX_QUANTITY) {
      return NextResponse.json({ message: "Invalid cart update." }, { status: 400 })
    }

    const current = await getCart(id)
    const target = current.items.find((item) => item.id === itemId)
    if (!target) return NextResponse.json({ message: "Cart item not found." }, { status: 404 })
    const otherQuantity = current.items
      .filter((item) => item.id !== itemId && item.productId === target.productId && item.variantId === target.variantId)
      .reduce((total, item) => total + item.quantity, 0)
    if (otherQuantity + quantity > MAX_QUANTITY) {
      return NextResponse.json({ message: `Quantity cannot exceed ${MAX_QUANTITY}.` }, { status: 400 })
    }

    return NextResponse.json({
      cart: await updateCartItem(id, itemId, target.productId, target.variantId, quantity),
    })
  } catch (error) {
    return NextResponse.json(
      { message: "We couldn't update your cart. Please try again." },
      { status: commerceErrorStatus(error) },
    )
  }
}

export async function DELETE(_request: Request, { params }: { params: Promise<{ itemId: string }> }) {
  const cookieStore = await cookies()
  const id = cookieStore.get(CART_COOKIE)?.value
  const { itemId } = await params

  if (!id) return NextResponse.json({ cart: null })
  if (!isSafeItemId(itemId)) return NextResponse.json({ message: "Invalid cart request." }, { status: 400 })

  try {
    const current = await getCart(id)
    if (!current.items.some((item) => item.id === itemId)) {
      return NextResponse.json({ cart: current })
    }

    const cart = await removeCartItem(id, itemId)
    if (!cart) cookieStore.delete(CART_COOKIE)
    return NextResponse.json({ cart })
  } catch (error) {
    if (isBigCommerceNotFound(error)) {
      cookieStore.delete(CART_COOKIE)
      return NextResponse.json({ cart: null })
    }

    return NextResponse.json(
      { message: "We couldn't remove this item. Please try again." },
      { status: commerceErrorStatus(error) },
    )
  }
}
