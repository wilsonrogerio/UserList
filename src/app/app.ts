import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { AngularMaterialModule } from './angular-material/angular-material/angular-material-module';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, AngularMaterialModule, RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected title = 'Angular-Material';
}
