import Icon from "../components/icon";
import LogoIcon from "../assets/images/Logo.svg?react";
import { cva, type VariantProps } from "class-variance-authority";
import React from "react";

const logoVariants = cva("bg-gray-600 rounded-br-xl absolute top-0 left-0", {
  variants: {
    size: {
      none: "",
      md: "px-5 py-3",
    },
  },
  defaultVariants: {
    size: "md",
  },
});

interface LogoProps
  extends VariantProps<typeof logoVariants>, React.ComponentProps<"div"> {
  as?: keyof React.JSX.IntrinsicElements;
}

export default function Logo({ as = "div", className, ...props }: LogoProps) {
  return React.createElement(
    as,
    {
      className: logoVariants({ size: "md", className }),
      ...props,
    },
    <Icon svg={LogoIcon} className="h-8 w-25" />,
  );
}
