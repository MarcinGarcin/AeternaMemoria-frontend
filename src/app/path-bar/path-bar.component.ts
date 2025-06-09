// path-bar.component.ts
import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'path-bar',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './path-bar.component.html',
  styleUrl: './path-bar.component.scss'
})
export class PathBarComponent {
  //@Input() userName: string = 'User'; // Default value, will be overridden by parent
  //@Input() currentPath: string = '';
  @Output() pathChange = new EventEmitter<string>();

  onPathChange(event: Event) {
    const target = event.target as HTMLInputElement;
    this.pathChange.emit(target.value);
  }

  onPathKeyPress(event: KeyboardEvent) {
    if (event.key === 'Enter') {
      const target = event.target as HTMLInputElement;
      this.pathChange.emit(target.value);
    }
  }
}