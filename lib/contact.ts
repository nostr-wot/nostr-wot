// Keep browser and server validation in sync.
export const CONTACT_LIMITS = {
  name: 255,
  email: 254,
  organization: 255,
  subject: 500,
  message: 5000,
} as const;
