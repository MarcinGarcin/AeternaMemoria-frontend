import { Component } from '@angular/core';
import { PathBarComponent } from '../path-bar/path-bar.component';

@Component({
  selector: 'nav-bar',
  standalone: true,
  imports: [PathBarComponent],
  templateUrl: './nav-bar.component.html',
  styleUrl: './nav-bar.component.scss'
})
export class NavBarComponent {

}
