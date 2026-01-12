import { v4 as uuid } from 'uuid'

export class Cliente {
  id?: string
  nome?: string
  cpf?: string
  dataNascimento?: string
  email?: string
  uf?: string
  municipio?: string
  active: boolean = true

  static newClient() {
    const cliente = new Cliente()
    cliente.id = crypto.randomUUID()
    return cliente
  }

}
// export class Cliente {
//   id: string
//   nome: string
//   cpf: string
//   dataNascimento: Date
//   email: string
//   uf: string
//   municipio: string
//   active: boolean

//   constructor(
//     nome: string,
//     cpf: string,
//     dataNascimento: Date,
//     email: string,
//     uf: string,
//     municipio: string,
//     active: boolean = true
//   ) {
//     this.id = crypto.randomUUID()
//     this.nome = nome
//     this.cpf = cpf
//     this.dataNascimento = dataNascimento
//     this.email = email
//     this.uf = uf
//     this.municipio = municipio
//     this.active = active
//   }

//   static newClient(
//     nome: string,
//     cpf: string,
//     dataNascimento: Date,
//     email: string,
//     uf: string,
//     municipio: string
//   ): Cliente {
//     return new Cliente(nome, cpf, dataNascimento, email, uf, municipio)
//   }
// }
