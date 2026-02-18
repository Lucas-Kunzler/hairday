import { cva, cx, type VariantProps } from "class-variance-authority";
import { textVariants } from "./text";
import Icon from "./icon";
import Calendar from "../assets/icons/CalendarBlank.svg?react";
import CaretDown from "../assets/icons/CaretDown.svg?react";
import { useRef, useState } from "react";

export const inputDateVariants = cva(
  `flex items-center justify-between gap-2 transition group`,
  {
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
  },
);

interface inputDateProps
  extends
    VariantProps<typeof inputDateVariants>,
    Omit<React.ComponentProps<"input">, "size" | "disabled"> {
  value?: string;
}

export default function InputDate({
  size,
  disabled,
  className,
  ...props
}: inputDateProps) {
  const inputRef = useRef(null);

  const [date, setDate] = useState<string>();

  const openCalendar = () => {
    const refInput = inputRef.current;
    if (!refInput) return;
    if (typeof refInput.showPicker === "function") refInput.showPicker();
    else {
      refInput.focus();
      refInput.click();
    }
  };
  return (
    <button
      className={cx(
        textVariants(),
        inputDateVariants({ size, disabled }),
        "cursor-pointer flex-1 focus-within:border-yellow-dark transition-colors p-3 rounded-lg border border-gray-500 flex items-center justify-between gap-2",
      )}
      type="button"
      onClick={openCalendar}
    >
      <div className="flex items-center justify-center gap-2">
        <Icon svg={Calendar} className="fill-yellow" />
        <input
          className={cx(
            inputDateVariants({ size, disabled }),
            textVariants(),
            className,
            "cursor-pointer w-full outline-none [&::-webkit-calendar-picker-indicator]:hidden [&::-webkit-inner-spin-button]:hidden [&::-webkit-outer-spin-button]:hidden font-sans text-base/6 font-normal text-gray-200 max-w-24",
          )}
          onChange={(event) => setDate(event?.target.value)}
          {...props}
          type="date"
          required
          ref={inputRef}
        />
      </div>
      <Icon svg={CaretDown} size="md" className="fill-gray-300" />
    </button>
  );
}
