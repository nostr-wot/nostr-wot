import { KeyIcon, LightningIcon, LockOutlineIcon, UserAddIcon } from "@/components/icons";

// Shared by the landing page and the SDK topic search.
export const docTasks = [
  { id: "sign", href: "/docs/sdk/core/signers", Icon: KeyIcon, tone: "bg-indigo-100 text-indigo-700" },
  { id: "profile", href: "/docs/sdk/core/data", Icon: UserAddIcon, tone: "bg-teal-100 text-teal-800" },
  { id: "messages", href: "/docs/sdk/dm/messages", Icon: LockOutlineIcon, tone: "bg-rose-100 text-rose-700" },
  { id: "payments", href: "/docs/sdk/wallet/payments", Icon: LightningIcon, tone: "bg-amber-100 text-amber-800" },
] as const;
