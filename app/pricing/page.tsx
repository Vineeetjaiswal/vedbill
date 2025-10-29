import { siteConfig } from "@/lib/data"
import "./pricing.css"
import type { Metadata } from "next"
import PricingPageWrapper from "./components/pricing-page"
import { Suspense } from "react"
import PricingSkeleton from "./components/pricing-skeleton"
import { baseUrl } from "@/lib/utils"

export const metadata: Metadata = {
  title: `Pricing - ${siteConfig.name}`,
  description: `Explore flexible pricing plans for ${siteConfig.name}. Find the perfect billing solution for your business needs.`,
  openGraph: {
    title: `Pricing - ${siteConfig.name}`,
    description: `Explore flexible pricing plans for ${siteConfig.name}. Find the perfect billing solution for your business needs.`,
    url: `${siteConfig.url}/pricing`,
    siteName: siteConfig.name,
    images: [
      {
        url: "/assets/logo.png",
        width: 800,
        height: 600,
        alt: `${siteConfig.name} Logo`,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `Pricing - ${siteConfig.name}`,
    description: `Explore flexible pricing plans for ${siteConfig.name}. Find the perfect billing solution for your business needs.`,
    images: ["/assets/logo.png"],
  },
}

// Server-side function to fetch plans
async function fetchPlansData(countryCode?: string) {
  try {
    const url = countryCode
      ? `${baseUrl}/api/plans?country_code=${encodeURIComponent(countryCode)}`
      : `${baseUrl}/api/plans`

    const res = await fetch(url, {
      // Add cache revalidation for better performance
      next: { revalidate: 120 },
    })

    if (!res.ok) {
      throw new Error("Failed to fetch plans")
    }

    const data = await res.json()
    return {
      plans: data.plans || [],
      countries: data.countries || [],
      error: null,
    }
  } catch (error) {
    console.error("Error fetching plans:", error)
    return {
      plans: [],
      countries: [],
      error: error instanceof Error ? error.message : "Failed to load plans",
    }
  }
}

// Server component that fetches data
async function PricingContent({ searchParams }: { searchParams: Promise<{ country?: string }> }) {
  const { country } = await searchParams

  const data = await fetchPlansData(country)

  return <PricingPageWrapper initialData={data} />
}

export default async function PricingPage({
  searchParams,
}: {
  searchParams: Promise<{ country?: string }>
}) {
  return (
    <Suspense fallback={<PricingSkeleton />}>
      <PricingContent searchParams={searchParams} />
    </Suspense>
  )
}
