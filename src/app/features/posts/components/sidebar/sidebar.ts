import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatListModule } from '@angular/material/list';
import { MatTooltipModule } from '@angular/material/tooltip';

@Component({
  selector: 'app-sidebar',
  imports: [CommonModule, RouterModule, MatIconModule, MatButtonModule, MatListModule, MatTooltipModule],
  templateUrl: `sidebar.html`,
  styleUrl: `sidebar.scss`
})
export class SidebarComponent {
  isCollapsed = signal(false);

  toggleSidebar(): void {
    this.isCollapsed.update(value => !value);
  }
}