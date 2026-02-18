import { cva, type VariantProps } from "class-variance-authority";
import React from "react";

const cardVariants = cva("", {
  variants: {
    variant: {
      aside:
        "p-20 bg-gray-700 rounded-xl max-w-124.5 w-full flex flex-col gap-6",
      main: "w-full py-20",
      periodo:
        "flex flex-col w-full border border-solid border-gray-600 rounded-lg",
    },
  },
  defaultVariants: {
    variant: "main",
  },
});

interface CardProps
  extends VariantProps<typeof cardVariants>, React.ComponentProps<"div"> {
  as?: keyof React.JSX.IntrinsicElements;
}

export default function Card({
  as = "div",
  className,
  variant,
  children,
  ...props
}: CardProps) {
  return React.createElement(
    as,
    {
      className: cardVariants({ variant, className }),
      ...props,
    },
    children,
  );
}
