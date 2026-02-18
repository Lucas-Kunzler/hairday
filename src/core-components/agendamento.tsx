import React from "react";
import Button from "../components/button";
import Card from "../components/card";
import InputDate from "../components/input-date";
import InputText from "../components/input-text";
import InputTime from "../components/input-time";
import Text from "../components/text";
import useAgendamento from "../hooks/use-agendamento";
import { type Agendamento } from "../models/agendamento";

interface AgendamentoItemProps {
  agendamento: Agendamento;
  loading?: boolean;
}

export default function AgendamentoForm({ agendamento }: AgendamentoItemProps) {
  const { createAgendamento } = useAgendamento();

  const [agendamentoName, setAgendamentoName] = React.useState(
    agendamento?.name || "",
  );

  const [agendamentoData, setAgendamentoData] = React.useState(
    agendamento?.data || "",
  );

  const [agendamentoHora, setAgendamentoHora] = React.useState(
    agendamento?.hora || "",
  );

  function handleChangeAgendamentoData(value: string) {
    setAgendamentoData(value);
  }

  function handleChangeAgendamentoName(e: React.ChangeEvent<HTMLInputElement>) {
    setAgendamentoName(e.target.value || "");
  }

  function handleNewAgendamento(
    agendamentoName: string,
    agendamentoData: string,
    agendamentoHora: string,
  ) {
    createAgendamento(agendamentoName, agendamentoData, agendamentoHora);
    setAgendamentoName("");
    setAgendamentoData("");
    setAgendamentoHora("");
  }

  interface timeProps {
    periodo: string;
    horas: string[];
  }

  const inputTimeConst: timeProps[] = [
    { periodo: "manha", horas: ["09:00", "10:00", "11:00", "12:00"] },
    {
      periodo: "tarde",
      horas: ["13:00", "14:00", "15:00", "16:00", "17:00", "18:00"],
    },
    { periodo: "noite", horas: ["19:00", "20:00", "21:00"] },
  ];

  function defineDia() {
    if (agendamentoData === "") return true;
  }

  return (
    <Card variant="aside">
      <div className="space-y-1 w-full flex flex-col gap-5">
        <div className="space-y-1 w-full flex flex-col">
          <Text variant="title-lg">Agende um atendimento</Text>
          <Text variant="text-sm" className="font-sans text-gray-300 leading-6">
            Selecione data, horário e informe o nome do cliente para criar o
            agendamento
          </Text>
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleNewAgendamento(
              agendamentoName,
              agendamentoData,
              agendamentoHora,
            );
          }}
          className="space-y-8"
        >
          <div className="flex flex-col gap-1.5 w-full">
            <Text variant="title-md" className="text-gray-200">
              Data
            </Text>
            <InputDate
              value={agendamentoData}
              onChange={(e) => handleChangeAgendamentoData(e.target.value)}
            />
          </div>
          <div className="flex flex-col gap-2.5">
            <Text variant="title-md" className="text-gray-200">
              Horários
            </Text>
            <Text variant="text-md" className="text-gray-300">
              Manhã
            </Text>
            <div className="grid grid-cols-4 gap-2">
              {inputTimeConst
                .filter((horario) => horario.periodo === "manha")
                .map((horario) =>
                  horario.horas.map((hora) => (
                    <InputTime
                      agendamentoData={agendamentoData}
                      disabled={defineDia()}
                      name="horario"
                      id={hora}
                      key={hora}
                      value={hora}
                      checked={agendamentoHora === hora}
                      onChange={() => setAgendamentoHora(hora)}
                    />
                  )),
                )}
            </div>
            <Text variant="text-md" className="text-gray-300">
              Tarde
            </Text>
            <div className="grid grid-cols-4 gap-2">
              {inputTimeConst
                .filter((horario) => horario.periodo === "tarde")
                .map((horario) =>
                  horario.horas.map((hora) => (
                    <InputTime
                      agendamentoData={agendamentoData}
                      disabled={defineDia()}
                      name="horario"
                      id={hora}
                      key={hora}
                      value={hora}
                      checked={agendamentoHora === hora}
                      onChange={() => setAgendamentoHora(hora)}
                    />
                  )),
                )}
            </div>
            <Text variant="text-md" className="text-gray-300">
              Noite
            </Text>
            <div className="grid grid-cols-4 gap-2">
              {inputTimeConst
                .filter((horario) => horario.periodo === "noite")
                .map((horario) =>
                  horario.horas.map((hora) => (
                    <InputTime
                      agendamentoData={agendamentoData}
                      disabled={defineDia()}
                      name="horario"
                      id={hora}
                      key={hora}
                      value={agendamentoHora}
                      checked={agendamentoHora === hora}
                      onChange={() => setAgendamentoHora(hora)}
                    />
                  )),
                )}
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <Text variant="title-md" className="text-gray-200">
              Cliente
            </Text>
            <InputText
              value={agendamentoName}
              onChange={handleChangeAgendamentoName}
              required
              className="capitalize"
            />
          </div>
          <Button type="submit">AGENDAR</Button>
        </form>
      </div>
    </Card>
  );
}
