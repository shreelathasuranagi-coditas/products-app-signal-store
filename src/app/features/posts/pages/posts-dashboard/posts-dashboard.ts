import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { SidebarComponent } from '../../components/sidebar/sidebar';

@Component({
  selector: 'app-posts-dashboard',
  imports: [CommonModule, RouterModule, SidebarComponent],
  templateUrl: `posts-dashboard.html`,
  styleUrl: `posts-dashboard.scss`
})
export class PostsDashboardComponent {}