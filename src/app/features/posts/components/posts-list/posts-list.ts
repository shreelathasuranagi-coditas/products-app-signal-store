import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatIconModule } from '@angular/material/icon';
import { PostCardComponent } from '../posts-card/posts-card';
import { ConfirmDeleteModalComponent } from '../confirm-delete-modal/confirm-delete-modal';
import { PostsStore } from '../../store/posts.store';

@Component({
  selector: 'app-posts-list-page',
  imports: [
    CommonModule, 
    PostCardComponent, 
    MatProgressSpinnerModule,
    MatDialogModule,
    MatSnackBarModule,
    MatIconModule
  ],
  templateUrl: `posts-list.html`,
  styleUrl: `posts-list.scss`
})
export class PostsListPageComponent implements OnInit {
  readonly store = inject(PostsStore);
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);

  ngOnInit(): void {
    this.store.loadPosts();
  }

  handleLike(postId: number): void {
    if (this.store.isPostLiked(postId)) {
      this.store.unlikePost(postId);
      this.showToast('Post unliked', 'default');
    } else {
      this.store.likePost(postId);
      this.showToast('Post liked', 'success');
    }
  }

  handleEdit(postId: number): void {
    this.showToast(`Edit post ${postId} (mock)`, 'default');
  }

  handleDelete(postId: number): void {
    const dialogRef = this.dialog.open(ConfirmDeleteModalComponent, {
      width: '400px',
      data: { postId }
    });

    dialogRef.afterClosed().subscribe(confirmed => {
      if (confirmed) {
        this.store.deletePost(postId);
        this.showToast('Post deleted', 'success');
      }
    });
  }

  private showToast(message: string, type: 'success' | 'default'): void {
    this.snackBar.open(message, 'Close', {
      duration: 3000,
      horizontalPosition: 'right',
      verticalPosition: 'top',
      panelClass: type === 'success' ? 'success-snackbar' : ''
    });
  }
}