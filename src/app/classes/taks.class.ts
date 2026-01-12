// tarefa.model.ts
export class Tarefa {
  id: string;
  titulo: string;
  descricao?: string;
  concluida: boolean;
  dataCriacao: Date;
  dataConclusao?: Date;

  constructor(titulo: string, descricao?: string) {
    this.id = crypto.randomUUID(); // gera um UUID único
    this.titulo = titulo;
    this.descricao = descricao;
    this.concluida = false;
    this.dataCriacao = new Date();
  }

  concluir() {
    this.concluida = true;
    this.dataConclusao = new Date();
  }

  // Método estático para criar uma tarefa "vazia"
  static newTask(): Tarefa {
    return new Tarefa('', '');
  }
}
