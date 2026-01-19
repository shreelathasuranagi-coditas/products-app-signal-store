import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatChipsModule } from '@angular/material/chips';
import { Post } from '../../../../core/models/posts.model';

@Component({
  selector: 'app-post-card',
  imports: [
    CommonModule, 
    MatCardModule, 
    MatButtonModule, 
    MatIconModule, 
    MatChipsModule
  ],
  templateUrl: `posts-card.html`,
  styleUrl: `posts-card.scss`
})

export class PostCardComponent {
  post = input.required<Post>();
  isLiked = input.required<boolean>();

  like = output<number>();
  edit = output<number>();
  delete = output<number>();

  onLikeClick(): void {
    this.like.emit(this.post().id);
  }

  onEditClick(): void {
    this.edit.emit(this.post().id);
  }

  onDeleteClick(): void {
    this.delete.emit(this.post().id);
  }
}