import type { ComponentChildren, JSX } from "preact";

type Props = {
  href: string;
  children: ComponentChildren;
} & JSX.IntrinsicElements["a"];

export function Link({ children, ...rest }: Props) {
  return <a {...rest}>{children}</a>;
}
