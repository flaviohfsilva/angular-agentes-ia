import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DeleteNoteModal } from '../../components/delete-note-modal/delete-note-modal';
import { NoteCard } from '../../components/note-card/note-card';
import { Note } from '../../models/note.interface';
import { NotesStateService } from '../../services/notes-state.service';

@Component({
  selector: 'app-notes-list',
  imports: [RouterLink, NoteCard, DeleteNoteModal],
  templateUrl: './notes-list.html',
  styleUrl: './notes-list.css',
})
export class NotesList {
  private readonly notesState = inject(NotesStateService);

  readonly notes = this.notesState.notes;
  readonly totalNotes = this.notesState.totalNotes;
  readonly noteToDelete = signal<Note | null>(null);

  openDeleteModal(note: Note): void {
    this.noteToDelete.set(note);
  }

  closeDeleteModal(): void {
    this.noteToDelete.set(null);
  }

  confirmDelete(noteId: string): void {
    this.notesState.removeNote(noteId);
    this.noteToDelete.set(null);
  }
}
