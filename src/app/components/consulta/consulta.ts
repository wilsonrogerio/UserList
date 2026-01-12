import { Component, inject, OnInit } from '@angular/core';
import { FlexLayoutModule } from '@angular/flex-layout';
import { AngularMaterialModule } from '../../angular-material/angular-material/angular-material-module';
import { FormsModule } from '@angular/forms';
import { ClienteService } from '../../services/cliente.service';
import { Cliente } from '../cadastro/cliente';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { EndrecoService } from '../../services/endreco.service';
import { Observable } from 'rxjs';
import { Estado } from '../../interface/brasil-api-estados.interface';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-consulta',
  imports: [AngularMaterialModule, FlexLayoutModule, FormsModule, CommonModule],
  templateUrl: './consulta.html',
  styleUrl: './consulta.scss',
})
export class Consulta implements OnInit {
  private clientService = inject(ClienteService)
  private router = inject(Router)
  private _snackBar = inject(MatSnackBar);



  clientName: string = '';

  clientList: Cliente[] = []
  //Angular material
  displayedColumns: string[] = ['id', 'nome', 'cpf', 'email', 'dataNascimento', 'uf', 'municipio', 'edit'];

  ngOnInit(): void {
    this.clientList = this.clientService.searchClient('')

  }
  buscarClientByName() {
    this.clientList = this.clientService.searchClient(this.clientName)

  }

  // Funcao que edita o usuario a partir do id
  editUser(id: string) {
    //navega de rota levando o id como parametro na rota
    this.router.navigate(['/cadastro'], { queryParams: { 'id': id } })

  }

  changeState(client: Cliente) {
    client.active = false
  }

  removeClient(client: Cliente) {
    this.clientService.removeUser(client)
    this.clientList = this.clientService.searchClient('')
    this.openSnackBar("Removido com Sucesso")
  }
  openSnackBar(message: string) {
    this._snackBar.open(message, "OK");
  }




}
