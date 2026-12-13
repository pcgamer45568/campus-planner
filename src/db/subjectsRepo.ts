import { type SQLiteDatabase } from 'expo-sqlite';
import { Subject, SubjectInput } from '../types';

export const subjectsRepo = {
  getAll: (db: SQLiteDatabase) =>
    db.getAllAsync<Subject>('SELECT * FROM subjects ORDER BY name'),

  getById: (db: SQLiteDatabase, id: number) =>
    db.getFirstAsync<Subject>('SELECT * FROM subjects WHERE id = ?', id),

  create: (db: SQLiteDatabase, s: SubjectInput) =>
    db.runAsync(
      'INSERT INTO subjects (name, teacher, room, color) VALUES (?, ?, ?, ?)',
      s.name, s.teacher, s.room, s.color
    ),

  update: (db: SQLiteDatabase, id: number, s: SubjectInput) =>
    db.runAsync(
      'UPDATE subjects SET name=?, teacher=?, room=?, color=? WHERE id=?',
      s.name, s.teacher, s.room, s.color, id
    ),

  remove: (db: SQLiteDatabase, id: number) =>
    db.runAsync('DELETE FROM subjects WHERE id = ?', id),
};
