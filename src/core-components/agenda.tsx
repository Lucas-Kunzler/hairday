import React from "react";
import AgendaList from "../components/agenda-list";
import AgendaSummary from "../components/agenda-summary";
import Card from "../components/card";
import { AGENDAMENTO_KEY, type Agendamento } from "../models/agendamento";
import useLocalStorage from "use-local-storage";

export default function Agenda() {
  const [agendamentos] = useLocalStorage<Agendamento[]>(AGENDAMENTO_KEY, []);

  const data = new Date();
  const dia = String(data.getDate()).padStart(2, "0");
  const mes = String(data.getMonth() + 1).padStart(2, "0"); // Mês +1 [12]
  const ano = data.getFullYear();

  const dataFormatada = `${ano}-${mes}-${dia}`;
  // console.log(dataFormatada);

  const [dataSelecionada, setDataSelecionada] =
    React.useState<string>(dataFormatada);

  const AgendaDaData = agendamentos.filter(
    (agendamento) => agendamento.data === dataSelecionada,
  );

  return (
    <Card variant="main">
      <div className="mx-auto flex flex-col gap-8 max-w-170.5">
        <AgendaSummary
          dataSelecionada={dataSelecionada}
          setDataSelecionada={setDataSelecionada}
        />
        <div className="flex flex-col flex-1 gap-3">
          <AgendaList AgendaDaData={AgendaDaData} />
        </div>
      </div>
    </Card>
  );
}
