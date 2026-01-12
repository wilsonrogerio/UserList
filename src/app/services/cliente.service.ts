import { Injectable } from '@angular/core';
import { Cliente } from '../components/cadastro/cliente';


@Injectable({
  providedIn: 'root',
})
export class ClienteService {

  static REPO_CLIENTES = "_CLIENTES"

  saveClient(cliente: Cliente) {
    //recebe o retorno da funcao 
    const storage = this.getStorage()

    //Injeta o novo cliente no array
    storage.push(cliente)

    //Transforma em um obj e salva
    localStorage.setItem(ClienteService.REPO_CLIENTES, JSON.stringify(storage))

  }

  searchClient(clientName: string): Cliente[] {
    let clients = this.getStorage()

    //caso nome esteja vazio retorno a lista completa
    if (!clientName) {
      return clients
    }
    // caso nome esteja copulado busco na lista e retorno o nome mesmo incompleto
    let validClient = clients.filter(client => client.nome?.toLocaleLowerCase().includes(clientName.toLocaleLowerCase()))
    return validClient

  }

  searchClientById(id: string): Cliente | undefined {
    let clients = this.getStorage();
    let validClient = clients.find(user => user.id === id)

    if (!validClient) {
      return undefined
    }
    return validClient

  }

  editUserById(userUpdate: Cliente) {
    const storage = this.getStorage()
    //Verifico se existe o usuario
    let userValid = storage.find(user => user.id === userUpdate.id)

    if (userValid) {
      //Tranformo o objeto salvo em um novo objeto -- ordem importa
      Object.assign(userValid, userUpdate)
      //Salvo o novo objeto
      localStorage.setItem(ClienteService.REPO_CLIENTES, JSON.stringify(storage))
      return true
    } else {
      return false
    }

  }

  removeUser(client: Cliente) {
    let storage = this.getStorage()
    // cria um novo array sem o cliente
    let newStorage = storage.filter(c => c.id !== client.id);

    //Salvo o novo objeto
    localStorage.setItem(ClienteService.REPO_CLIENTES, JSON.stringify(newStorage))

  }

  getStorage(): Cliente[] {
    //verifica se o localstorage esta populado
    const repoClientes = localStorage.getItem(ClienteService.REPO_CLIENTES)
    //caso sim transforma em um json e retorna
    if (repoClientes) {
      const clientes: Cliente[] = JSON.parse(repoClientes)
      return clientes
    }
    //Caso nao ele define achave como "_CLIENTES" e o valor como recebido
    const $clients: Cliente[] = []
    localStorage.setItem(ClienteService.REPO_CLIENTES, JSON.stringify($clients))
    return $clients
  }
}
