import SunHorizon from "../assets/icons/SunHorizon.svg?react";
import CloudSun from "../assets/icons/CloudSun.svg?react";
import MoonStars from "../assets/icons/MoonStars.svg?react";
import Card from "./card";
import Icon from "./icon";
import Text from "./text";
import AgendaItem from "./agenda-item";
import { type Agendamento } from "../models/agendamento";

type Props = {
  AgendaDaData: Agendamento[];
};

export default function AgendaList({ AgendaDaData }: Props) {
  const manha = ["09:00", "10:00", "11:00", "12:00"];
  const tarde = ["13:00", "14:00", "15:00", "16:00", "17:00", "18:00"];
  const noite = ["19:00", "20:00", "21:00"];

  const agendamentomanha = AgendaDaData.filter((item) =>
    manha.includes(item.hora),
  ).sort((a, b) => a.hora.localeCompare(b.hora));

  const agendamentotarde = AgendaDaData.filter((item) =>
    tarde.includes(item.hora),
  ).sort((a, b) => a.hora.localeCompare(b.hora));

  const agendamentonoite = AgendaDaData.filter((item) =>
    noite.includes(item.hora),
  ).sort((a, b) => a.hora.localeCompare(b.hora));

  return (
    <>
      <Card variant="periodo">
        <div className="flex py-3 px-5 gap-3 items-center justify-between border border-0 border-b border-b-gray-600">
          <div className="flex gap-3">
            <Icon svg={SunHorizon} size="md" className="fill-yellow" />
            <Text variant="text-sm" className="text-gray-300">
              Manhã
            </Text>
          </div>
          <Text variant="text-sm" className="text-gray-400">
            9H - 12H
          </Text>
        </div>
        <div className="flex flex-col justify-start p-5 gap-0.5">
          {agendamentomanha.length === 0 ? (
            <Text variant="text-sm" className="text-gray-300">
              Você ainda não tem agendamentos cadastrados nesse período.
            </Text>
          ) : (
            agendamentomanha.map((dia) => <AgendaItem key={dia.id} dia={dia} />)
          )}
        </div>
      </Card>
      <Card variant="periodo">
        <div className="flex py-3 px-4 items-center justify-between border border-0 border-b border-b-gray-600">
          <div className="flex gap-3">
            <Icon svg={CloudSun} size="md" className="fill-yellow" />
            <Text variant="text-sm" className="text-gray-300">
              Tarde
            </Text>
          </div>
          <Text variant="text-sm" className="text-gray-400">
            13H - 18H
          </Text>
        </div>
        <div className="flex flex-col p-5 gap-0.5">
          {agendamentotarde.length === 0 ? (
            <Text variant="text-sm" className="text-gray-300">
              Você ainda não tem agendamentos cadastrados nesse período.
            </Text>
          ) : (
            agendamentotarde.map((dia) => <AgendaItem key={dia.id} dia={dia} />)
          )}
        </div>
      </Card>
      <Card variant="periodo">
        <div className="flex py-3 px-4 items-center justify-between border border-0 border-b border-b-gray-600">
          <div className="flex gap-3">
            <Icon svg={MoonStars} size="md" className="fill-yellow" />
            <Text variant="text-sm" className="text-gray-300">
              Noite
            </Text>
          </div>
          <Text variant="text-sm" className="text-gray-400">
            19H - 21H
          </Text>
        </div>
        <div className="flex flex-col p-5 gap-0.5">
          {agendamentonoite.length === 0 ? (
            <Text variant="text-sm" className="text-gray-300">
              Você ainda não tem agendamentos cadastrados nesse período.
            </Text>
          ) : (
            agendamentonoite.map((dia) => <AgendaItem key={dia.id} dia={dia} />)
          )}
        </div>
      </Card>
    </>
  );
}
