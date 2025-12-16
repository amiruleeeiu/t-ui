import { ReactNode } from "react";
import Flex, { Align, Direction, Gap, Justify } from "../Flex/Flex";

interface CenterProps {
  children: ReactNode;
  direction?: Direction;
  align?: Align;
  justify?: Justify;
  wrap?: boolean;
  gap?: Gap;
  className?: string;
}

function Center({
  align = "center",
  justify = "center",
  ...props
}: CenterProps) {
  return (
    <Flex align={align} justify={justify} {...props}>
      {props.children}
    </Flex>
  );
}

export default Center;
