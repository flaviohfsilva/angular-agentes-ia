import { Routes } from '@angular/router';

export const NOTES_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/notes-list/notes-list').then((m) => m.NotesList),
  },
  {
    path: 'notes',
    loadComponent: () => import('./pages/note-form/note-form').then((m) => m.NoteForm),
  },
  {
    path: 'notes/:id/edit',
    loadComponent: () => import('./pages/note-form/note-form').then((m) => m.NoteForm),
  },
];
