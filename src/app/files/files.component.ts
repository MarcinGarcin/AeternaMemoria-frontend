import { Component } from '@angular/core';
import { FileService } from './file.service';

@Component({
  selector: 'app-files',
  imports: [],
  templateUrl: './files.component.html',
  styleUrl: './files.component.scss'
})
export class FilesComponent {
  files: any;

  constructor(
    private fileSvc: FileService,
    
  ) {}
  ngOnInit() {
    this.fileSvc.getFiles().subscribe((files) => {
      this.files = files;
    });
  }
}
