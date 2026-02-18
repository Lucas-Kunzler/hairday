import { cva, type VariantProps } from "class-variance-authority";
import Icon from "./icon";
import Text from "./text";
import SpinnerIcon from "../assets/icons/spinner.svg?react";

export const buttonVariants = cva(
  `flex w-full items-center justify-center cursor-pointer 
  transition rounded-lg group gap-2 border-2 border-transparent
  `,
  {
    variants: {
      variant: {
        primary: "bg-yellow hover:border-yellow-light",
      },
      size: {
        md: "h-14 px-4",
      },
      disabled: {
        true: "opacity-30 pointer-events-none",
      },
      handling: {
        true: "pointer-events-none",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
      disabled: false,
      handling: false,
    },
  },
);

export const buttonTextVariants = cva("", {
  variants: {
    variant: {
      primary: "text-gray-900",
    },
  },
  defaultVariants: {
    variant: "primary",
  },
});

export const buttonIconVariants = cva("transition", {
  variants: {
    variant: {
      primary: "fill-yellow",
    },
    size: {
      md: "w-6 h-6",
    },
  },
  defaultVariants: {
    variant: "primary",
    size: "md",
  },
});

interface ButtonProps
  extends
    Omit<React.ComponentProps<"button">, "size" | "disabled">,
    VariantProps<typeof buttonVariants> {
  icon?: React.ComponentProps<typeof Icon>["svg"];
  handling?: boolean;
}

export default function Button({
  variant,
  size,
  disabled,
  className,
  children,
  handling,
  icon,
  ...props
}: ButtonProps) {
  return (
    <button
      className={buttonVariants({
        variant,
        size,
        disabled,
        handling,
        className,
      })}
      {...props}
    >
      {icon && (
        <Icon
          svg={handling ? SpinnerIcon : icon}
          animate={handling}
          className={buttonIconVariants({ variant, size })}
        />
      )}
      <Text variant="title-sm" className={buttonTextVariants({ variant })}>
        {children}
      </Text>
    </button>
  );
}
