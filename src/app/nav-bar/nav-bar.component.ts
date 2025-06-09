import { Component, EventEmitter, Output } from '@angular/core';
import { PathBarComponent } from '../path-bar/path-bar.component';

@Component({
  selector: 'nav-bar',
  standalone: true,
  imports: [PathBarComponent],
  templateUrl: './nav-bar.component.html',
  styleUrl: './nav-bar.component.scss'
})
export class NavBarComponent {
  @Output() homeClick = new EventEmitter<void>();
  @Output() parentClick = new EventEmitter<void>();

  onHomeClick() {
    this.homeClick.emit();
  }

  onParentClick() {
    this.parentClick.emit();
  }
}