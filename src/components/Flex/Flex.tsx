import { cn } from "@/utils/cn";
import { ReactNode } from "react";

export type Direction = "row" | "column";
export type Align = "start" | "center" | "end" | "stretch" | "baseline";
export type Justify = "start" | "center" | "end" | "between" | "around" | "evenly";
export type Gap = "0" | "1" | "2" | "3" | "4" | "5" | "6" | "8" | "10";

interface FlexProps {
  children: ReactNode;
  direction?: Direction;
  align?: Align;
  justify?: Justify;
  wrap?: boolean;
  gap?: Gap;
  className?: string;
}

const Flex = ({
  children,
  direction = "row",
  align = "stretch",
  justify = "start",
  wrap = false,
  gap,
  className,
}: FlexProps) => {
  return (
    <div
      className={cn(
        "flex",
        direction === "column" ? "flex-col" : "flex-row",
        align !== "stretch" && `items-${align}`,
        justify !== "start" && `justify-${justify}`,
        wrap && "flex-wrap",
        gap && `gap-${gap}`,
        className
      )}
    >
      {children}
    </div>
  );
};

export default Flex;
