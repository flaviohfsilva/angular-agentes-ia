import { Component, input, output } from '@angular/core';
import { Note } from '../../models/note.interface';

@Component({
  selector: 'app-delete-note-modal',
  imports: [],
  templateUrl: './delete-note-modal.html',
  styleUrl: './delete-note-modal.css',
})
export class DeleteNoteModal {
  readonly note = input<Note | null>(null);
  readonly cancelled = output<void>();
  readonly confirmed = output<string>();

  onCancel(): void {
    this.cancelled.emit();
  }

  onConfirm(): void {
    const selectedNote = this.note();
    if (!selectedNote) {
      return;
    }

    this.confirmed.emit(selectedNote.id);
  }
}
