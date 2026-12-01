import { Component, computed, effect, inject, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { NotesStateService } from '../../services/notes-state.service';

@Component({
  selector: 'app-note-form',
  imports: [FormsModule, RouterLink],
  templateUrl: './note-form.html',
  styleUrl: './note-form.css',
})
export class NoteForm {
  private readonly notesState = inject(NotesStateService);
  private readonly router = inject(Router);

  readonly id = input<string>();
  readonly title = signal('');
  readonly content = signal('');

  readonly isEditMode = computed(() => Boolean(this.id()));
  readonly pageTitle = computed(() =>
    this.isEditMode() ? 'Editar anotação' : 'Nova anotação',
  );
  readonly isValid = computed(
    () => this.title().trim().length > 0 && this.content().trim().length > 0,
  );

  constructor() {
    effect(() => {
      const noteId = this.id();
      if (!noteId) {
        this.title.set('');
        this.content.set('');
        return;
      }

      const existingNote = this.notesState.getNoteById(noteId);
      if (!existingNote) {
        void this.router.navigate(['/']);
        return;
      }

      this.title.set(existingNote.title);
      this.content.set(existingNote.content);
    });
  }

  onSubmit(): void {
    if (!this.isValid()) {
      return;
    }

    const noteId = this.id();
    if (noteId) {
      this.notesState.updateNote(noteId, this.title(), this.content());
    } else {
      this.notesState.addNote(this.title(), this.content());
    }

    void this.router.navigate(['/']);
  }
}
