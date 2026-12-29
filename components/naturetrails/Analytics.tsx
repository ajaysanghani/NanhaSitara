"use client";

import Script from "next/script";
import { useEffect } from "react";
import { track } from "@/lib/naturetrails/analytics";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

/** Loads Google Analytics only when an ID is set, then counts this page view. */
export function Analytics({ location }: { location?: string }) {
  useEffect(() => {
    if (location) track("trails_location_view", { location });
    else track("trails_page_view");
  }, [location]);

  if (!GA_ID) return null;
  return (
    <>
      <Script id="ga-init" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config',${JSON.stringify(GA_ID)});`}
      </Script>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`} strategy="afterInteractive" />
    </>
  );
}
