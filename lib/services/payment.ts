import Razorpay from "razorpay"
import crypto from "crypto"
import { convertFromSmallestUnit, convertToSmallestUnit } from "../utils"

const instance = new Razorpay({
  key_id: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID as string,
  key_secret: process.env.RAZORPAY_KEY_SECRET as string,
})

/**
 * Creates an order on Razorpay.
 *
 * @param amount - Amount in the specified currency (e.g., 500 for ₹500), converted to smallest unit.
 * @param receipt - Unique receipt identifier.
 * @param currency - Currency code for the payment (defaults to INR for Razorpay)
 * @param paymentCapture - Set to 1 to auto-capture payment.
 * @returns Promise resolving to the created order details.
 */
export const createOrder = async (amount: number, receipt: string, currency = "INR", paymentCapture = 1) => {
  // Convert to smallest currency unit while preserving precision
  const amountInSmallestUnit = convertToSmallestUnit(amount, currency)
  const options = {
    amount: amountInSmallestUnit,
    currency,
    receipt,
    payment_capture: paymentCapture,
  }
  return instance.orders.create(options)
}

/**
 * Fetches order details using the order ID.
 *
 * @param orderId - Razorpay order ID.
 * @returns Promise resolving to the order details.
 */
export const fetchOrder = async (orderId: string) => {
  return instance.orders.fetch(orderId)
}

/**
 * Verifies the payment signature sent from Razorpay Checkout.
 *
 * @param params - Object with razorpay_order_id, razorpay_payment_id, and razorpay_signature.
 * @returns True if signature is valid.
 */
export const verifyPaymentSignature = (params: {
  orderId: string
  razorpay_payment_id: string
  razorpay_signature: string
}) => {
  const { orderId, razorpay_payment_id, razorpay_signature } = params
  const generatedSignature = crypto
    .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET as string)
    .update(`${orderId}|${razorpay_payment_id}`)
    .digest("hex")

  return generatedSignature === razorpay_signature
}

/**
 * Captures a payment.
 *
 * @param paymentId - Razorpay payment ID.
 * @param amount - Amount in the specified currency, converted to smallest unit.
 * @param currency - Currency code for the payment (defaults to INR for Razorpay)
 * @returns Promise resolving to the capture result.
 */
export const capturePayment = async (paymentId: string, amount: number, currency = "INR") => {
  // Convert to smallest currency unit while preserving precision
  const amountInSmallestUnit = convertToSmallestUnit(amount, currency)
  return instance.payments.capture(paymentId, amountInSmallestUnit, currency)
}

/**
 * Initiates a refund.
 *
 * @param paymentId - Razorpay payment ID.
 * @param amount - (Optional) Refund amount in the original currency. Full refund if not provided.
 * @returns Promise resolving to the refund details.
 */
export const refundPayment = async (paymentId: string, amount?: number, currency = "INR") => {
  const options: { amount?: number } = {}
  if (amount) {
    // Convert to smallest currency unit while preserving precision
    options.amount = convertToSmallestUnit(amount, currency)
  }
  return instance.payments.refund(paymentId, options)
}

/**
 * Verifies a webhook signature from Razorpay.
 *
 * @param payload - Raw request payload as string.
 * @param signature - Signature from Razorpay header.
 * @returns True if webhook signature is valid.
 */
export const verifyWebhookSignature = (payload: string, secret: string, signature: string) => {
  const generatedSignature = crypto.createHmac("sha256", secret).update(payload, "utf8").digest("hex")
  return generatedSignature === signature
}

export default {
  //   instance,
  createOrder,
  fetchOrder,
  verifyPaymentSignature,
  capturePayment,
  refundPayment,
  verifyWebhookSignature,
}