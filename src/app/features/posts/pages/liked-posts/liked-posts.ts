import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { RouterModule } from '@angular/router';
import { PostCardComponent } from '../../components/posts-card/posts-card';
import { ConfirmDeleteModalComponent } from '../../components/confirm-delete-modal/confirm-delete-modal';
import { PostsStore } from '../../store/posts.store';

@Component({
  selector: 'app-liked-posts',
  imports: [
    CommonModule, 
    PostCardComponent, 
    MatIconModule,
    MatDialogModule,
    MatSnackBarModule,
    MatButtonModule,
    RouterModule
  ],
  templateUrl: `liked-posts.html`,
  styleUrl: `liked-posts.scss`
})
export class LikedPostsComponent {
  readonly store = inject(PostsStore);
  private readonly dialog = inject(MatDialog);
  private readonly snackBar = inject(MatSnackBar);

  handleLike(postId: number): void {
    this.store.unlikePost(postId);
    this.showToast('Post unliked');
  }

  handleEdit(postId: number): void {
    this.showToast(`Edit post ${postId} (mock)`);
  }

  handleDelete(postId: number): void {
    const dialogRef = this.dialog.open(ConfirmDeleteModalComponent, {
      width: '400px',
      data: { postId }
    });

    dialogRef.afterClosed().subscribe(confirmed => {
      if (confirmed) {
        this.store.deletePost(postId);
        this.showToast('Post deleted');
      }
    });
  }

  private showToast(message: string): void {
    this.snackBar.open(message, 'Close', {
      duration: 3000,
      horizontalPosition: 'right',
      verticalPosition: 'top'
    });
  }
}