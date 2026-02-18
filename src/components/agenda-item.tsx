import ButtonIcon from "./button-icon";
import Text from "./text";
import Trash from "../assets/icons/Trash.svg?react";
import type { Agendamento } from "../models/agendamento";
import useAgendamento from "../hooks/use-agendamento";

type Props = {
  dia: Agendamento;
};

export default function AgendaItem({ dia }: Props) {
  const { deleteAgendamento } = useAgendamento();
  return (
    <div className="grid grid-cols-1 w-full items-center">
      {dia === undefined ? (
        <Text variant="text-md" className="w-full text-gray-200">
          Você ainda não tem agendamentos cadastrados nesse período.
        </Text>
      ) : (
        <div className="flex gap-5 w-full h-8 items-center">
          <Text variant="title-md" className="text-gray-200 w-13">
            {dia.hora}
          </Text>
          <Text variant="text-md" className="w-full text-gray-200">
            {dia.name}
          </Text>
          <ButtonIcon
            icon={Trash}
            variant="primary"
            onClick={() => deleteAgendamento(dia.id)}
          ></ButtonIcon>
        </div>
      )}
    </div>
  );
}
