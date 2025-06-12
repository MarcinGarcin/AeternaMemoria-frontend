import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  selector: 'form-switch',
  standalone: true,
  imports: [CommonModule], 
  templateUrl: './form-switch.component.html',
  styleUrl: './form-switch.component.scss'
})
export class FormSwitchComponent {

  isLoginActive = true;

  @Output() selectionChange = new EventEmitter<'login' | 'register'>();

  toggleSelection(): void {
    this.isLoginActive = !this.isLoginActive;
    this.selectionChange.emit(this.isLoginActive ? 'login' : 'register');
  }
}
