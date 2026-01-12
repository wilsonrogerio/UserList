import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatTableModule } from '@angular/material/table';
import { MatSelectModule } from '@angular/material/select';

// Responsavel pela importacao dos componentes e modulos do angular material

@NgModule({
  declarations: [],
  //Lista dos Modulos que sao importados
  imports: [
    CommonModule,
    MatButtonModule, MatToolbarModule, MatIconModule,
    MatCardModule, MatFormFieldModule, MatInputModule,
    MatTableModule, MatSelectModule

  ],
  // Lista dos Modulos que serao exportados
  exports: [MatButtonModule, MatToolbarModule, MatIconModule, MatCardModule,
    MatFormFieldModule, MatInputModule, MatTableModule, MatSelectModule
  ]
})
export class AngularMaterialModule { }
