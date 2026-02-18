import useLocalStorage from "use-local-storage";
import {
  type Agendamento,
  AGENDAMENTO_KEY,
  AgendamentoState,
} from "../models/agendamento";
import { delay } from "../helpers/utils";
import React from "react";

export default function useAgendamento() {
  const [agendamentos, setAgendamento] = useLocalStorage<Agendamento[]>(
    AGENDAMENTO_KEY,
    [],
  );
  const [isUpdatingAgendamento, setIsUpdatingAgendamento] =
    React.useState(false);
  const [isDeletingAgendamento, setIsDeletingAgendamento] =
    React.useState(false);

  function createAgendamento(
    agendamentoName: string,
    agendamentoData: string,
    agendamentoHora: string,
  ) {
    setAgendamento([
      ...agendamentos,
      {
        id: Math.random().toString(36).substring(2, 9),
        name: agendamentoName,
        data: agendamentoData,
        hora: agendamentoHora,
        state: AgendamentoState.Creating,
      },
    ]);
  }

  async function updateAgendamento(
    id: string,
    payload: { name: Agendamento["name"] },
  ) {
    setIsUpdatingAgendamento(true);
    await delay(1000);

    setAgendamento(
      agendamentos.map((agendamento) =>
        agendamento.id === id
          ? { ...agendamento, state: AgendamentoState.Created, ...payload }
          : agendamento,
      ),
    );

    setIsUpdatingAgendamento(false);
  }

  async function deleteAgendamento(id: string) {
    setIsDeletingAgendamento(true);

    await delay(1000);
    setAgendamento(agendamentos.filter((agendamento) => agendamento.id !== id));
    setIsDeletingAgendamento(false);
  }

  return {
    createAgendamento,
    updateAgendamento,
    deleteAgendamento,
    isUpdatingAgendamento,
    isDeletingAgendamento,
  };
}
