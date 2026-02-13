import { Slot } from "radix-ui";
import type * as React from "react";

type Props = {
  children: React.ReactNode;
  asChild?: boolean;
  className?: string;
};

export default function Wrapper({
  children,
  asChild = false,
  className,
}: Props) {
  const Comp = asChild ? Slot.Root : "div";
  return (
    <Comp
      data-slot="div"
      className={"max-w-6xl m-auto w-full px-8 " + className}
    >
      {children}
    </Comp>
  );
}

export function WrapperMain({ children }: Props) {
  return (
    <Wrapper asChild={true}>
      <main>{children}</main>
    </Wrapper>
  );
}
