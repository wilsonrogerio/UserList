export interface Tarefa {
  id: number;
  titulo: string;
  descricao?: string;
  concluida: boolean;
  prioridade?: 'baixa' | 'media' | 'alta';
  dataCriacao: Date;
  dataConclusao?: Date;
}
