import { Component } from '@angular/core';
import { NavBarComponent } from '../nav-bar/nav-bar.component';
import { FilesComponent } from '../files/files.component';

@Component({
  selector: 'home-page',
  standalone: true,
  imports: [NavBarComponent, FilesComponent],
  templateUrl: './home-page.component.html',
  styleUrl: './home-page.component.scss'
})
export class HomePageComponent {

  ngOnInit() {
    console.log("HomePage loaded")
  }


}



