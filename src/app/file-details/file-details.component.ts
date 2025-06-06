import { Component, Input } from '@angular/core';
import { IFile } from '../files/file.model';
import { NgIf } from '@angular/common';

@Component({
  selector: 'file-details',
  imports: [NgIf],
  templateUrl: './file-details.component.html',
  styleUrl: './file-details.component.scss'
})
export class FileDetailsComponent {
  @Input() file!: IFile;

}
