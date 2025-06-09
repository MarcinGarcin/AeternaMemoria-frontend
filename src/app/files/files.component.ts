import { Component } from '@angular/core';
import { FileService } from './file.service';
import { IFile } from './file.model';
import { NgFor } from '@angular/common';
import { FileDetailsComponent } from '../file-details/file-details.component';

@Component({
  selector: 'app-files',
  standalone: true,
  imports: [NgFor, FileDetailsComponent], 
  templateUrl: './files.component.html',
  styleUrls: ['./files.component.scss']
})
export class FilesComponent {
  files: IFile[] = [];
  currentPath: string = ''; // Track current path

  constructor(private fileSvc: FileService) {}

  ngOnInit() {
    this.loadRootFiles();
  }

  loadRootFiles() {
    this.currentPath = '';
    this.fileSvc.getFiles().subscribe({
      next: files => { this.files = files; }
    });
  }

  getFilesByPath(path: string) {
    this.currentPath = path;
    this.fileSvc.getFilesByPath(path).subscribe({
      next: files => { this.files = files; }
    });
  }

  goToParentDirectory() {
    if (this.currentPath) {
      
      const pathSegments = this.currentPath.split('*').filter(segment => segment);
      pathSegments.pop(); // Remove last segment
      
      if (pathSegments.length === 0) {
        this.loadRootFiles(); // Go to root
      } else {
        const parentPath = pathSegments.join('/');
        this.getFilesByPath(parentPath);
      }
    }
  }

  getFirstFile(): IFile| undefined {
    return this.files.length > 0 ? this.files[0] : undefined;
  }
  
  downloadFileByPath(event: {path: string, name: string}) {
    this.fileSvc.downloadFileByPath(event.path).subscribe({
      next: (response) => {
        const blob = response;
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = event.name;
        
        document.body.appendChild(link);
        link.click();
        
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
      },
      error: (error) => {
        console.error('Download failed:', error);
      }
    });
  }
}