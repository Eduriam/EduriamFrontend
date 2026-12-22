export const STRIPE_PUBLIC_KEY =
  import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY ||
  (import.meta.env.DEV
    ? "pk_test_51Nc3x5C4N1Cw0gvFtJbbekf056EZX4wMyIAeDNtg0oMasdcENWxcPMXMmNf8UTJXiftMFHgClWqvfJB9bUyo0awh00mbvyDkss"
    : undefined);

export const PLAN_PRICING_OPTIONS: {
  mode: "subscription" | "payment" | "setup";
  amount: number;
  currency: string;
} = {
  mode: "subscription",
  amount: 900, // A positive integer representing how much to charge in the smallest currency unit (e.g., 900 cents to charge $9.00).
  currency: "usd",
};

export const PAYMENT_SUCCESS_URL = new URL(
  "/subscribed",
  window.location.origin,
).href;
