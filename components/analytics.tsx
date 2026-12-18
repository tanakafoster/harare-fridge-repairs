"use client"

import Script from "next/script"
import { useEffect } from "react"

/**
 * Google Analytics 4, switched on only when NEXT_PUBLIC_GA_ID is set in the
 * hosting environment (Vercel > Project > Settings > Environment Variables).
 * With no ID nothing loads, so the site stays script-free by default.
 * Every call, WhatsApp and booking click is sent as a generate_lead event.
 */
const gaId = process.env.NEXT_PUBLIC_GA_ID

type Gtag = (...args: unknown[]) => void

function leadMethod(href: string) {
  if (href.startsWith("tel:")) return "phone"
  if (href.includes("wa.me/")) return "whatsapp"
  if (href.includes("/book-a-repair")) return "booking"
  return undefined
}

export function Analytics() {
  useEffect(() => {
    if (!gaId) return
    function onClick(event: MouseEvent) {
      const link = (event.target as Element | null)?.closest?.("a")
      const method = link ? leadMethod(link.getAttribute("href") ?? "") : undefined
      const gtag = (window as unknown as { gtag?: Gtag }).gtag
      if (method && gtag) gtag("event", "generate_lead", { method, page_path: window.location.pathname })
    }
    document.addEventListener("click", onClick)
    return () => document.removeEventListener("click", onClick)
  }, [])

  if (!gaId) return null
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
      <Script id="ga4" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${gaId}');`}
      </Script>
    </>
  )
}
