import { cva, cx, type VariantProps } from "class-variance-authority";
import { textVariants } from "./text";
import { buttonIconVariants } from "./button";
import Icon from "./icon";
import UserSquare from "../assets/icons/UserSquare.svg?react";

export const inputTextVariants = cva(``, {
  variants: {
    size: {
      md: "font-text-md",
    },
    disabled: {
      true: "pointer-events-none",
    },
  },
  defaultVariants: {
    size: "md",
    disabled: false,
  },
});

interface InputTextProps
  extends
    VariantProps<typeof inputTextVariants>,
    Omit<React.ComponentProps<"input">, "size" | "disabled"> {}

export default function InputText({
  size,
  disabled,
  className,
  ...props
}: InputTextProps) {
  return (
    <div
      className="flex items-center gap-2 w-full p-3 border border-solid border-gray-500 focus:border-pink-base
        bg-transparent outline-none rounded-lg has-focus:border-yellow transition"
    >
      <Icon
        type="button"
        svg={UserSquare}
        size="md"
        className="pointer-events-none fill-yellow"
      />
      <input
        className={cx(
          inputTextVariants({ size, disabled }),
          textVariants(),
          buttonIconVariants(),
          className,
          "flex-1 outline-none",
        )}
        required
        autoFocus
        {...props}
        placeholder="Helena Souza"
      />
    </div>
  );
}
