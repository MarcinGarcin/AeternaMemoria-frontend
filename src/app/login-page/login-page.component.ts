import { Component} from '@angular/core';
import { FormSwitchComponent } from '../form-switch/form-switch.component';

@Component({
  selector: 'login-page',
  standalone: true,
  imports: [FormSwitchComponent],
  templateUrl: './login-page.component.html',
  styleUrl: './login-page.component.scss'
})
export class LoginPageComponent {
  selectedOption: 'login' | 'register' = 'login';

  onAuthSelection(selection: 'login' | 'register') {
    this.selectedOption = selection;
    console.log(`Zmieniono wybór na: ${selection}`);
  }
   
}
