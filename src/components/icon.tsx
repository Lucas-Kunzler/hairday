import React from "react";
import { cva, type VariantProps } from "class-variance-authority";

export const iconVariants = cva("", {
  variants: {
    size: {
      md: "w-5 h-5",
      sm: "w-4 h-4",
    },
    animate: {
      false: "",
      true: "animate-spin",
    },
  },
  defaultVariants: {
    size: "md",
    animate: false,
  },
});

interface IconProps
  extends React.ComponentProps<"svg">, VariantProps<typeof iconVariants> {
  svg: React.FC<React.ComponentProps<"svg">>;
}

export default function Icon({
  svg: SvgComponent,
  animate,
  className,
  size,
  ...props
}: IconProps) {
  return (
    <SvgComponent
      className={iconVariants({ animate, className, size })}
      {...props}
    />
  );
}
