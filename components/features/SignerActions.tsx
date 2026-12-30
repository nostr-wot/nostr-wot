import { useTranslations } from "next-intl";
import { GlobeIcon, PhoneIcon } from "@/components/icons";
import { ExternalLinkButton, LinkButton } from "@/components/ui";
import { ANDROID_SIGNER_URL } from "@/lib/downloads";

export function SignerActions({ centered = false }: { centered?: boolean }) {
  const t = useTranslations("common");
  return (
    <div className={`mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap ${centered ? "mx-auto max-w-xs justify-center sm:max-w-none" : ""}`}>
      <LinkButton href="/download#browser" data-signer="browser">
        <span aria-hidden="true"><GlobeIcon className="size-5" /></span>
        {t("badge.browserExtension")}
      </LinkButton>
      <ExternalLinkButton href={ANDROID_SIGNER_URL} data-signer="android" variant="secondary">
        <PhoneIcon className="size-5 shrink-0" />
        {t("buttons.android")}
      </ExternalLinkButton>
    </div>
  );
}
