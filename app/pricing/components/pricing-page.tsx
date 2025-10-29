"use client"

import { Check } from "lucide-react"
import { useRouter, usePathname, useSearchParams } from "next/navigation"
import { useModalContext } from "@/store/modal-store"
import { useEffect, useState, useMemo } from "react"
import { safeFormatPrice, toTitleCase } from "@/lib/utils"
import RazorpayScriptLoader from "@/components/RazorpayScriptLoader"
import { toast } from "sonner"

// Add Razorpay type to window if not present
declare global {
  interface Window {
    Razorpay: any
  }
}

// Helper function to replace placeholders with values
const replacePlaceholders = (text: string, params?: Record<string, any>): string => {
  if (!params) return text

  return text.replace(/\{\{(\w+)\}\}/g, (match, key) => {
    return params[key] !== undefined ? params[key] : match
  })
}

// Features object for different tiers
const tierFeatures = {
  free: {
    name: "Free",
    features: [
      "Simple GST Billing",
      "Ledger View, Payment History, Expense Tracking",
      "Multi Unit Stock Tracking",
      "Unlimited Firms",
      "{{device_limit}} Device Only",
      "Basic Support",
      "Auto Cloud Backup + Manual Option",
      "Export to Excel/PDF (Billing, GST, Stock)",
      "Save Customer Info",
      "Mobile/Web/Desktop (1 at a time)",
    ],
  },
  basic: {
    name: "Basic",
    features: [
      "Simple GST Billing",
      "Ledger View, Payment History, Expense Tracking",
      "Multi Unit Stock Tracking",
      "Unlimited Firms",
      "{{device_limit}} Device Only",
      "Basic Support",
      "Auto Cloud Backup + Manual Option",
      "Export to Excel/PDF (Billing, GST, Stock)",
      "Save Customer Info",
      "Mobile/Web/Desktop (1 at a time)",
    ],
  },
  premium: {
    name: "Premium",
    features: [
      "Advanced GST Billing + E-Way Bill + E-Invoice",
      "Ledger View, Payment History, Expense Tracking",
      "Low Stock Alerts, Batch/Expiry, Stock Reports",
      "Unlimited Firms",
      "{{device_limit}} Devices (Mobile + Web + Desktop)",
      "Role-Based Staff Access",
      "Auto Cloud Backup + Manual Option",
      "Export to Excel/PDF (Billing, GST, Stock)",
      "Customized Header (Logo, Title, Terms, Signature)",
      "Due Reminders via SMS/WhatsApp",
      "Priority Support (WhatsApp/Call)",
      "Use All Platforms with Real-Time Sync",
    ],
  },
}

interface PricingData {
  plans: any[]
  countries: any[]
  error: string | null
}

interface PricingPageWrapperProps {
  initialData: PricingData
}

export default function PricingPageWrapper({ initialData }: PricingPageWrapperProps) {
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const [plans, setPlans] = useState<any[]>([])
  const [countries, setCountries] = useState<any[]>([])
  const [error, setError] = useState<string | null>()
  const { openModal } = useModalContext()
  const [selectedCountry, setSelectedCountry] = useState<string>("")
  const [selectedDuration, setSelectedDuration] = useState<string>("3 Years")
  const [selectedDevices, setSelectedDevices] = useState<string>("Mobile + Desktop")
  const router = useRouter()
  const [couponCode, setCouponCode] = useState(searchParams.get("coupon_code") || "");

  // Initialize default values from initial data
  useEffect(() => {
    if (initialData.countries.length > 0 && !selectedCountry) {
      setSelectedCountry(initialData.plans[0]?.country_code || initialData.countries[0]?.country_code)
    }
    if (initialData.plans.length > 0) {
      setPlans(initialData.plans)
    }
    if (initialData.countries.length > 0) {
      setCountries(initialData.countries)
    }
    if (initialData.error) {
      setError(initialData.error)
    }
  }, [initialData])

  // Set default duration and device based on available plans
  useEffect(() => {
    if (plans.length > 0) {
      if (!selectedDuration || !plans.some((plan) => plan.duration === selectedDuration)) {
        setSelectedDuration(plans[0].duration)
      }
      if (!selectedDevices || !plans.some((plan) => String(plan.device_type) === selectedDevices)) {
        setSelectedDevices(String(plans[0].device_type))
      }
    }
  }, [plans])

  const filteredPlans = useMemo(() => {
    let filtered = plans

    if (selectedDuration) {
      filtered = filtered.filter(
        (plan: any) => plan.duration && plan.duration.trim().toLowerCase() === selectedDuration.trim().toLowerCase(),
      )
    }
    if (selectedDevices) {
      filtered = filtered.filter(
        (plan: any) => String(plan.device_type).trim().toLowerCase() === selectedDevices.trim().toLowerCase(),
      )
    }
    return filtered
  }, [plans, selectedDuration, selectedDevices])

  const uniqueDurations = useMemo(() => {
    const set = new Set<string>()
    plans.forEach((plan: any) => {
      if (plan.duration) set.add(plan.duration)
    })
    return Array.from(set)
  }, [plans])

  const uniqueDevices = useMemo(() => {
    const set = new Set<string>()
    plans.forEach((plan: any) => {
      if (plan.device_type) set.add(String(plan.device_type))
    })
    return Array.from(set)
  }, [plans])

  // Helper: treat as lifetime if duration is 'Lifetime'
  const isLifetime = (plan: any) => {
    if (!plan.duration) return false
    return plan.duration.toLowerCase() === "lifetime"
  }

  const getBadge = (plan: any) => {
    if (isLifetime(plan)) {
      return <div className="lifetime-badge">Best Value</div>
    }
    if (plan.tiar === "premium") {
      return <div className="popular-badge">Most Popular</div>
    }
    if (plan.tiar?.toLowerCase().includes("free")) {
      return (
        <div className="popular-badge" style={{ background: "#007bff" }}>
          Free Trial
        </div>
      )
    }
    return null
  }

  const getCardClass = (plan: any) => {
    if (isLifetime(plan)) return "price-card lifetime"
    return "price-card"
  }

  // Get features for a specific tier with dynamic values
  const getFeaturesForTier = (plan: any) => {
    const tierKey = plan.tier.toLowerCase()

    if (tierFeatures[tierKey as keyof typeof tierFeatures]) {
      const features = tierFeatures[tierKey as keyof typeof tierFeatures].features
      return features.map((feature) => replacePlaceholders(feature, plan))
    }
    return []
  }

  // Payment subscriber integration
  const handleSubscribe = async (plan: any) => {
    const customer_id = typeof window !== "undefined" && localStorage.getItem("customer_id")
    if (!customer_id) {
      // Show login modal, then retry after login
      await openModal("login", {
        onLogin: () => handleSubscribe(plan),
      })
      return
    }
    // Free plan: Direct activation
    if (Number(plan.discounted_price ?? plan.price) === 0) {
      openModal("download")
      return
    }
    // Paid plan: Razorpay flow
    try {
      const res = await fetch(`/api/subscription/create-order/`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ plan_id: plan.id, user_id: customer_id, coupon_code: couponCode.trim() || undefined }),
      })
      const data = await res.json()
      if (!data.order_id) {
        toast.error(data.error || "Order creation failed")
        if (data.error && data.error.toLowerCase().includes("coupon")) {
          toast.error(data.error)
        }
        return
      }
      const rzp = new window.Razorpay({
        key: data.razorpay_key,
        amount: data.amount,
        currency: data.currency,
        name: "Paper Bill",
        description: `Payment for ${data.plan.name}`,
        order_id: data.order_id,
        handler: async (response: any) => {
          await fetch(`/api/subscription/verify-payment/`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_order_id: response.razorpay_order_id,
              razorpay_signature: response.razorpay_signature,
              plan_id: plan.id,
              user: { id: customer_id },
              coupon_id: data.coupon_id || undefined,
            }),
          })
          toast.success("Subscription successful!")
          router.push("/pricing")
        },
        theme: { color: "#000000" },
      })
      rzp.open()
    } catch (err: any) {
      toast.error("Error: " + err.message)
    }
  }

  return (
    <>
      <RazorpayScriptLoader />
      <main className="pricing-page">
        <section className="pricing-header">
          <h1>Flexible Pricing for Every Need</h1>
          <p>Choose the perfect plan that fits your business requirements</p>
        </section>

        <section className="pricing-configurator">
          <div className="pricing-dropdowns">
            {/* Country Selector */}
            <div className="dropdown">
              <label style={{ fontWeight: 500 }}>Country:</label>
              <select
                value={selectedCountry}
                onChange={(e) => {
                  const newCountry = e.target.value
                  setSelectedCountry(newCountry)
                  // Update URL to trigger server-side refetch
                  const params = new URLSearchParams(searchParams.toString())
                  params.set("country", newCountry)
                  router.push(`${pathname}?${params.toString()}`)
                }}
                style={{ minWidth: 120, padding: "8px", borderRadius: 6, border: "1px solid #ccc", fontSize: "1rem" }}
              >
                {countries.map((c: any) => (
                  <option key={c.country_code} value={c.country_code}>
                    {c.country_name} ({c.currency_symbol})
                  </option>
                ))}
              </select>
            </div>
            {/* Duration Selector */}
            <div className="dropdown">
              <label style={{ fontWeight: 500 }}>Duration:</label>
              <select
                value={selectedDuration}
                onChange={(e) => setSelectedDuration(e.target.value)}
                style={{ minWidth: 120, padding: "8px", borderRadius: 6, border: "1px solid #ccc", fontSize: "1rem" }}
              >
                {uniqueDurations.map((d: string) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
            {/* Device Selector */}
            <div className="dropdown">
              <label style={{ fontWeight: 500 }}>Devices:</label>
              <select
                value={selectedDevices}
                onChange={(e) => setSelectedDevices(e.target.value)}
                style={{ minWidth: 120, padding: "8px", borderRadius: 6, border: "1px solid #ccc", fontSize: "1rem" }}
              >
                {uniqueDevices.map((d: string) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
            <div className="dropdown">
              <label style={{ fontWeight: 500 }}>Coupon:</label>
              <input
                type="text"
                placeholder="Enter coupon code"
                value={couponCode}
                onChange={e => setCouponCode(e.target.value)}
                style={{ minWidth: 120, padding: "8px", borderRadius: 6, border: "1px solid #ccc", fontSize: "1rem" }}
              />
            </div>
          </div>
        </section>

        <section className="pricing-section">
          <div className="pricing-container">
            <div className="pricing-grid" style={{ flexWrap: "wrap" }}>
              {error && (
                <div className="price-card error">
                  <h2>Error</h2>
                  <p>Sorry, we couldn't load the plans. Please try again later.</p>
                </div>
              )}
              {!error && filteredPlans.length === 0 && (
                <div className="price-card loading" aria-busy="true" aria-label="Loading plans">
                  <div
                    className="spinner"
                    style={{
                      margin: "2rem auto",
                      width: 40,
                      height: 40,
                      border: "4px solid #eee",
                      borderTop: "4px solid #007bff",
                      borderRadius: "50%",
                      animation: "spin 1s linear infinite",
                    }}
                  ></div>
                  <h2>No plans found</h2>
                </div>
              )}
              {!error &&
                filteredPlans.length > 0 &&
                filteredPlans
                  .slice()
                  .sort((a, b) => a.price - b.price)
                  .map((plan) => {
                    return (
                      <div className={getCardClass(plan)} key={plan.id}>
                        {getBadge(plan)}
                        <h2>{toTitleCase(plan.tier)}</h2>
                        <div className="price-container">
                          <span
                            className="price-amount"
                            aria-label={`Price: ${safeFormatPrice(plan.price, plan.country_code || "IN", plan.currency_code)}`}
                          >
                            {safeFormatPrice(plan.price, plan.country_code || "en-IN", plan.currency_code)}
                          </span>
                          <span className="price-period">
                            {isLifetime(plan) ? "(Lifetime)" : plan.duration ? `${plan.duration}` : ""}
                          </span>
                        </div>
                        <button className="choose-plan-btn" onClick={() => handleSubscribe(plan)}>
                          {plan.price === 0 ? "Start Free" : "Buy " + toTitleCase(plan.tier)}
                        </button>
                        <ul className="feature-list">
                          {getFeaturesForTier(plan).map((feature, idx) => (
                            <li key={idx}>
                              <Check size={16} /> {feature}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )
                  })}
            </div>
          </div>
        </section>
      </main>
    </>
  )
}
