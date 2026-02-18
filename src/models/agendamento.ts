export const AGENDAMENTO_KEY = "agendamento";

export enum AgendamentoState {
  Creating = "creating",
  Created = "created",
}

export interface Agendamento {
  id: string;
  data: string;
  hora: string;
  name: string;
  concluded?: boolean;
  state?: AgendamentoState;
}
