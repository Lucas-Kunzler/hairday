import { cva, cx, type VariantProps } from "class-variance-authority";
import { textVariants } from "./text";
import useLocalStorage from "use-local-storage";
import { AGENDAMENTO_KEY, type Agendamento } from "../models/agendamento";
import React from "react";

const inputTimeVariants = cva(``, {
  variants: {
    size: {
      md: "font-text-md",
    },
    disabled: {
      true: "pointer-events-none bg-transparent text-gray-500 border-gray-600",
    },
  },
  defaultVariants: {
    size: "md",
    disabled: false,
  },
});

interface InputTimeProps
  extends
    VariantProps<typeof inputTimeVariants>,
    Omit<React.ComponentProps<"input">, "size" | "disabled"> {
  agendamentoData: string;
}

export default function InputTime({
  size,
  disabled,
  className,
  agendamentoData,
  ...props
}: InputTimeProps) {
  const [agendamentos] = useLocalStorage<Agendamento[]>(AGENDAMENTO_KEY, []);

  const agendamentosDoDia = agendamentos.filter(
    (agendamento) => agendamento.data === agendamentoData,
  );

  const horariosOcupados = agendamentosDoDia.map((a) => a.hora);
  // console.log(horariosOcupados);

  function estaOcupado(horario: string): boolean {
    return horariosOcupados.includes(horario);
  }

  return (
    <label
      htmlFor={props.id?.toString()}
      className={cx(
        textVariants(),
        inputTimeVariants({ size, disabled }),
        "w-full text-center py-2 px-5 rounded-lg border hover:bg-gray-500 has-disabled:pointer-events-none has-disabled:bg-transparent has-disabled:text-gray-500 has-disabled:border-gray-600 has-checked:border-yellow has-checked:text-yellow has-checked:pointer-events-none border-gray-500 bg-gray-600 transition-colors cursor-pointer font-sans text-base/6 font-normal text-gray-200",
      )}
    >
      {props.id}
      <input
        className={cx(
          inputTimeVariants({ size, disabled }),
          textVariants(),
          className,
          "outline-none",
        )}
        {...props}
        hidden
        type="radio"
        disabled={estaOcupado(props.id as string)}
        id={props.id?.toString()}
        required
      />
    </label>
  );
}
