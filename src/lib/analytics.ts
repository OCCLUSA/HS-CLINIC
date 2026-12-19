type Gtag = (...args: unknown[]) => void;

declare global {
  interface Window {
    gtag?: Gtag;
  }
}

type TrackingParams = Record<string, string | number | boolean | undefined>;

function trackEvent(eventName: string, params: TrackingParams = {}) {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;

  // Only classify the referring service. Never copy URLs or patient text into event labels.
  const fromChatGPT = /^https:\/\/(?:chatgpt\.com|chat\.openai\.com)\//i.test(document.referrer);
  window.gtag('event', eventName, {
    ...(fromChatGPT ? { referral_channel: 'chatgpt' } : {}),
    event_category: 'patient_contact',
    ...params,
  });
}

export function trackWhatsAppClick(source: string) {
  trackEvent('whatsapp_click', {
    event_label: source,
    contact_method: 'whatsapp',
  });
}

export function trackPhoneClick(source: string) {
  trackEvent('phone_click', {
    event_label: source,
    contact_method: 'phone',
  });
}

export function trackFormSubmit(formName: string) {
  trackEvent('form_submit', {
    event_label: formName,
    form_name: formName,
  });
}
