// home-page.component.ts
import { Component, ViewChild } from '@angular/core';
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
  @ViewChild(FilesComponent) filesComponent!: FilesComponent;

  ngOnInit() {
    console.log("HomePage loaded");
  }

  onHomeClick() {
    this.filesComponent.loadRootFiles();
  }

  onParentClick() {
    this.filesComponent.goToParentDirectory();
  }
}