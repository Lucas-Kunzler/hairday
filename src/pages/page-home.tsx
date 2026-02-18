import Agenda from "../core-components/agenda";
import AgendamentoForm from "../core-components/agendamento";
import Logo from "../core-components/logo";

export default function PageHome() {
  return (
    <div className="relative p-3 flex gap-3 flex-col md:flex-row max-w-360 mx-auto">
      <Logo />
      <AgendamentoForm />
      <Agenda />
    </div>
  );
}
