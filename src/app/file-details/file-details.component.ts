import { Component, Input, Output, EventEmitter } from '@angular/core';
import { IFile } from '../files/file.model';
import { NgIf } from '@angular/common';

@Component({
  selector: 'file-details',
  standalone: true,
  imports: [NgIf],
  templateUrl: './file-details.component.html',
  styleUrl: './file-details.component.scss'
})
export class FileDetailsComponent {
  @Input() file!: IFile;
  @Output() directoryClick = new EventEmitter<string>();
  @Output() downloadClick = new EventEmitter<{path: string, name: string}>();

  onGoClick() {
    if (this.file.type === 'directory') {
      this.directoryClick.emit(this.file.path);
    }
    else if (this.file.type === 'file') {
      this.downloadClick.emit({
        path: this.file.path, 
        name: this.file.name
      });
    }
  }
}