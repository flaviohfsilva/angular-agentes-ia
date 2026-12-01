import { DatePipe } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Note } from '../../models/note.interface';

@Component({
  selector: 'app-note-card',
  imports: [DatePipe, RouterLink],
  templateUrl: './note-card.html',
  styleUrl: './note-card.css',
})
export class NoteCard {
  readonly note = input.required<Note>();
  readonly removeRequested = output<Note>();

  onRemoveClick(): void {
    this.removeRequested.emit(this.note());
  }
}
