import { Component, inject, OnInit } from '@angular/core';
import { FlexLayoutModule } from '@angular/flex-layout'
import { AngularMaterialModule } from '../../angular-material/angular-material/angular-material-module';
import { FormsModule } from '@angular/forms';
import { MatInput } from "@angular/material/input";
import { Cliente } from './cliente';
import { ClienteService } from '../../services/cliente.service';
import { ActivatedRoute, Router } from '@angular/router';
import { NgxMaskDirective, provideNgxMask } from 'ngx-mask'
import { MatSnackBar } from '@angular/material/snack-bar';
import { EndrecoService } from '../../services/endreco.service';
import { Estado, Municipio } from '../../interface/brasil-api-estados.interface';
import { MatSelectChange } from '@angular/material/select';



@Component({
  selector: 'app-cadastro',
  imports: [FlexLayoutModule, AngularMaterialModule,
    FormsModule, MatInput, NgxMaskDirective,],
  providers: [provideNgxMask()],
  templateUrl: './cadastro.html',
  styleUrl: './cadastro.scss',
})
export class Cadastro implements OnInit {
  cliente$: Cliente = Cliente.newClient();
  atualizando: boolean = false;
  estados: Estado[] = []
  municipios: Municipio[] = []


  private clientService = inject(ClienteService)
  private endercoService = inject(EndrecoService)
  private _router = inject(Router)
  private _route = inject(ActivatedRoute)
  private _snackBar = inject(MatSnackBar);

  ngOnInit(): void {
    this._route.queryParamMap.subscribe(query => {
      const id = query.get('id')
      //Verifica se o id foi recebido da rota de editar usuario
      if (id) {
        //Chama a funcao passando o id como parametro
        let validClient = this.clientService.searchClientById(id)
        //caso ocorra tudo bem
        if (validClient) {
          this.atualizando = true;
          //Exibo as informacoes desse cliente
          this.cliente$ = validClient

          //Carrega as informacoes do municipio - antes vazias
          const mun = { value: validClient.uf }
          this.buscarMunicipio(mun as MatSelectChange) // Nescessaria a conversao
        }

      }
    })
    this.buscarEstado()
  }

  CreateClient() {
    //Verifico se a variavel esta valida para atualizar o usuario
    if (!this.atualizando) {
      //Salvo o cliente
      this.clientService.saveClient(this.cliente$)

      //Limpo a instancia de client
      this.cliente$ = Cliente.newClient()
      //mensagem de sucesso
      this.openSnackBar('Cadastrado com Sucesso')

    } else {
      //Recebo a resposta da funcao atualizar e navego caso seja verdadeira
      let updateUser = this.clientService.editUserById(this.cliente$)
      if (updateUser) {
        this.openSnackBar('Atualizado com Sucesso')
        this._router.navigate(['/consulta'])
      }
    }
  }

  buscarEstado() {
    this.endercoService.buscarEstado().subscribe(res => this.estados = res)
  }
  buscarMunicipio(ufSigla: MatSelectChange) {
    let ufSelecionada = ufSigla.value
    this.endercoService.buscarMunicipio(ufSelecionada).subscribe(res => this.municipios = res)
  }

  openSnackBar(message: string) {
    this._snackBar.open(message, "OK");
  }

}
