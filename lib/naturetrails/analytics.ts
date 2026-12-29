type Params = Record<string, string | number | boolean>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (command: "event", name: string, params?: Params) => void;
  }
}

/**
 * Sends one event to Google Analytics when NEXT_PUBLIC_GA_ID is set, and always to dataLayer
 * so another tool can pick it up. Never pass names, contact details or free text.
 *
 * Events: trails_page_view, trails_location_view, trails_audience_select, trails_form_start,
 * trails_form_submit, trails_enquiry_received, trails_form_error, trails_whatsapp_click, trails_share.
 */
export function track(name: string, params: Params = {}) {
  if (typeof window === "undefined") return;
  if (window.gtag) window.gtag("event", name, params);
  else (window.dataLayer ??= []).push({ event: name, ...params });
}
