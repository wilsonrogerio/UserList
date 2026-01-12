import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Estado, Municipio } from '../interface/brasil-api-estados.interface';

@Injectable({
  providedIn: 'root',
})
export class EndrecoService {
  private _httpClient = inject(HttpClient)

  buscarEstado(): Observable<Estado[]> {
    return this._httpClient.get<Estado[]>(`https://brasilapi.com.br/api/ibge/uf/v1`)
  }

  buscarMunicipio(ufSelecionada: string): Observable<Municipio[]> {
    return this._httpClient.get<Municipio[]>(`https://brasilapi.com.br/api/ibge/municipios/v1/${ufSelecionada}?providers=dados-abertos-br,gov,wikipedia`)
  }
}
