import React from "react";
import { cva, type VariantProps } from "class-variance-authority";

export const textVariants = cva("font-sans text-gray-100", {
  variants: {
    variant: {
      "title-lg": "text-2xl font-bold leading-8",
      "title-md": "text-base font-bold leading-6",
      "title-sm": "text-sm font-bold leading-5",
      "text-md": "text-base font-normal leading-6",
      "text-sm": "text-sm font-normal leading-5",
    },
    defaultVariants: {
      variant: "text-md",
    },
  },
});

interface TextProps extends VariantProps<typeof textVariants> {
  as?: keyof React.JSX.IntrinsicElements;
  className?: string;
  children?: React.ReactNode;
}

export default function Text({
  as = "span",
  variant,
  className,
  children,
  ...props
}: TextProps) {
  return React.createElement(
    as,
    {
      className: textVariants({ variant, className }),
      ...props,
    },
    children,
  );
}
