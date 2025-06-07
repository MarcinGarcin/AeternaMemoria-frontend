import { Component } from '@angular/core';
import { FileService } from './file.service';
import { IFile } from './file.model';
import { NgFor } from '@angular/common';
import { FileDetailsComponent } from '../file-details/file-details.component'; 

@Component({
  selector: 'app-files',
  standalone: true,
  imports: [NgFor,FileDetailsComponent], 
  templateUrl: './files.component.html',
  styleUrls: ['./files.component.scss']
})
export class FilesComponent {
  files: IFile[] = [];

  constructor(private fileSvc: FileService) {}

  ngOnInit() {
    this.fileSvc.getFiles().subscribe({
      next: files => { this.files = files; }
    });
  }

  getFirstFile(): IFile| undefined {
    return this.files.length > 0 ? this.files[0] : undefined;
  }
}