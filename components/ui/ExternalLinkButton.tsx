import { Button, type LinkButtonProps } from "./Button";

export function ExternalLinkButton(props: Omit<LinkButtonProps, "target" | "rel">) {
  return <Button {...props} as="link" external />;
}

export default ExternalLinkButton;
