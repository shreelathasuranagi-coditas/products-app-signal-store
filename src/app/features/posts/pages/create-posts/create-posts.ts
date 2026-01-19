import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';
import { PostsStore } from '../../store/posts.store';
import { CreatePostDto } from '../../../../core/models/posts.model';

@Component({
  selector: 'app-create-post',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSnackBarModule,
    MatIconModule
  ],
  templateUrl: `create-posts.html`,
  styleUrl: `create-posts.scss`
})
export class CreatePostComponent {
  private readonly fb = inject(FormBuilder);
  private readonly store = inject(PostsStore);
  private readonly snackBar = inject(MatSnackBar);
  private readonly router = inject(Router);

  isSubmitting = false;

  postForm: FormGroup = this.fb.group({
    title: ['', [Validators.required]],
    body: ['', [Validators.required, Validators.minLength(10)]]
  });

  onSubmit(): void {
    if (this.postForm.valid) {
      this.isSubmitting = true;

      const postDto: CreatePostDto = {
        title: this.postForm.value.title,
        body: this.postForm.value.body,
        userId: 1
      };

      this.store.createPost(postDto);

      setTimeout(() => {
        this.isSubmitting = false;
        this.showToast('Post created successfully!');
        this.postForm.reset();
        this.router.navigate(['/posts']);
      }, 1000);
    }
  }

  onCancel(): void {
    this.router.navigate(['/posts']);
  }

  private showToast(message: string): void {
    this.snackBar.open(message, 'Close', {
      duration: 3500,
      horizontalPosition: 'right',
      verticalPosition: 'top',
      panelClass: 'success-snackbar'
    });
  }
}