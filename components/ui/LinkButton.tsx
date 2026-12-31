import { Button, type LinkButtonProps } from "./Button";

export function LinkButton(props: LinkButtonProps) {
  return <Button {...props} as="link" />;
}

export default LinkButton;
