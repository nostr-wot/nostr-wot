import Script from "next/script";

declare global {
  interface Window {
    grecaptcha: {
      ready: (callback: () => void) => void;
      execute: (siteKey: string, options: { action: string }) => Promise<string>;
    };
  }
}

const siteKey = process.env.NEXT_PUBLIC_RECAPTCHA_SITE_KEY;

export function RecaptchaScript() {
  return siteKey ? <Script src={`https://www.google.com/recaptcha/api.js?render=${siteKey}`} strategy="afterInteractive" /> : null;
}

export async function requestToken(action: "testflight" | "contact") {
  if (!siteKey) return "";
  if (!window.grecaptcha) throw new Error("reCAPTCHA unavailable");
  let timer: ReturnType<typeof setTimeout> | undefined;
  try {
    return await Promise.race([
      new Promise<string>((resolve, reject) => {
        window.grecaptcha.ready(() => {
          window.grecaptcha.execute(siteKey, { action }).then(resolve, reject);
        });
      }),
      new Promise<never>((_, reject) => {
        timer = setTimeout(() => reject(new Error("reCAPTCHA timeout")), 10000);
      }),
    ]);
  } finally {
    clearTimeout(timer);
  }
}
