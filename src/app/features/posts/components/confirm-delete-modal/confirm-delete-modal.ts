import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

interface DialogData {
  postId: number;
}

@Component({
  selector: 'app-confirm-delete-modal',
  imports: [CommonModule, MatDialogModule, MatButtonModule, MatIconModule],
  templateUrl: `confirm-delete-modal.html`,
  styleUrl: `confirm-delete-modal.scss`
})

export class ConfirmDeleteModalComponent {
  private readonly dialogRef = inject(MatDialogRef<ConfirmDeleteModalComponent>);
  readonly data = inject<DialogData>(MAT_DIALOG_DATA);

  onCancel(): void {
    this.dialogRef.close(false);
  }

  onConfirm(): void {
    this.dialogRef.close(true);
  }
}