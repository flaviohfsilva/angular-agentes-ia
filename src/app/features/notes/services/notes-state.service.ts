import { computed, inject, Service, signal } from '@angular/core';
import { LOCAL_STORAGE } from '../../../core/tokens/local-storage.token';
import { INITIAL_NOTES } from '../constants/initial-notes.constant';
import { NOTES_STORAGE_KEY } from '../constants/notes-storage-key.constant';
import { Note } from '../models/note.interface';

@Service()
export class NotesStateService {
  private readonly storage = inject(LOCAL_STORAGE);
  private readonly _notes = signal<Array<Note>>(this.loadNotes());

  readonly notes = computed(() => this._notes());
  readonly totalNotes = computed(() => this._notes().length);

  getNoteById(id: string): Note | undefined {
    return this._notes().find((note) => note.id === id);
  }

  addNote(title: string, content: string): void {
    const newNote: Note = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
      title: title.trim(),
      content: content.trim(),
      updatedAt: new Date().toISOString(),
    };

    this.updateState([newNote, ...this._notes()]);
  }

  updateNote(id: string, title: string, content: string): void {
    const updatedNotes = this._notes().map((note) =>
      note.id === id
        ? {
            ...note,
            title: title.trim(),
            content: content.trim(),
            updatedAt: new Date().toISOString(),
          }
        : note,
    );

    this.updateState(updatedNotes);
  }

  removeNote(id: string): void {
    const remainingNotes = this._notes().filter((note) => note.id !== id);
    this.updateState(remainingNotes);
  }

  private updateState(notes: Array<Note>): void {
    this._notes.set(notes);
    this.persistNotes(notes);
  }

  private loadNotes(): Array<Note> {
    if (!this.storage) {
      return INITIAL_NOTES;
    }

    const raw = this.storage.getItem(NOTES_STORAGE_KEY);
    if (!raw) {
      this.persistNotes(INITIAL_NOTES);
      return INITIAL_NOTES;
    }

    try {
      const parsed: unknown = JSON.parse(raw);
      return Array.isArray(parsed) ? (parsed as Array<Note>) : INITIAL_NOTES;
    } catch {
      return INITIAL_NOTES;
    }
  }

  private persistNotes(notes: Array<Note>): void {
    if (!this.storage) {
      return;
    }

    this.storage.setItem(NOTES_STORAGE_KEY, JSON.stringify(notes));
  }
}
