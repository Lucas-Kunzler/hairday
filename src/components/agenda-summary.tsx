import InputDate from "./input-date";
import Text from "./text";

type Props = {
  dataSelecionada: string;
  setDataSelecionada: React.Dispatch<React.SetStateAction<string>>;
};

export default function AgendaSummary({
  dataSelecionada,
  setDataSelecionada,
}: Props) {
  // console.log(dataSelecionada);

  return (
    <div className="flex items-center justify-between">
      <div className="gap-1 flex-col flex w-full">
        <Text variant="title-lg">Sua agenda</Text>
        <Text variant="text-sm" className="text-gray-300">
          Consulte os seus cortes de cabelo agendados por dia
        </Text>
      </div>
      <InputDate
        value={dataSelecionada}
        onChange={(e) => setDataSelecionada(e.target.value)}
      />
    </div>
  );
}
