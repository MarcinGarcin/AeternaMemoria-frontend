import { Component } from '@angular/core';
import { HomePageComponent } from './home-page/home-page.component';
import { LoginPageComponent } from "./login-page/login-page.component";

@Component({
  selector: 'app-root',
  imports: [ LoginPageComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'AeternaMemoria-frontend';
}
