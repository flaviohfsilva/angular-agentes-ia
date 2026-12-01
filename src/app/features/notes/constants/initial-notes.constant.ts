import { Note } from '../models/note.interface';

export const INITIAL_NOTES: Note[] = [
  {
    id: '1',
    title: 'Reunião de planejamento',
    content: 'Revisar escopo da sprint, definir prioridades e alinhar entregas da semana.',
    updatedAt: '2026-12-01T10:00:00.000Z',
  },
  {
    id: '2',
    title: 'Estudos de Angular 22',
    content: 'Praticar gerenciamento de estado com Signals, computed e controle de fluxo nativo.',
    updatedAt: '2026-12-01T14:30:00.000Z',
  },
];
