import { type SQLiteDatabase } from 'expo-sqlite';
import { ScheduleItem, ScheduleInput } from '../types';

const SELECT = `
  SELECT c.*, s.name AS subject_name, s.color AS subject_color, s.room AS room
  FROM schedule c JOIN subjects s ON s.id = c.subject_id`;

export const scheduleRepo = {
  getByDay: (db: SQLiteDatabase, weekday: number) =>
    db.getAllAsync<ScheduleItem>(`${SELECT} WHERE c.weekday = ? ORDER BY c.start_time`, weekday),

  getById: (db: SQLiteDatabase, id: number) =>
    db.getFirstAsync<ScheduleItem>(`${SELECT} WHERE c.id = ?`, id),

  create: (db: SQLiteDatabase, c: ScheduleInput) =>
    db.runAsync(
      'INSERT INTO schedule (subject_id, weekday, start_time, end_time) VALUES (?, ?, ?, ?)',
      c.subject_id, c.weekday, c.start_time, c.end_time
    ),

  update: (db: SQLiteDatabase, id: number, c: ScheduleInput) =>
    db.runAsync(
      'UPDATE schedule SET subject_id=?, weekday=?, start_time=?, end_time=? WHERE id=?',
      c.subject_id, c.weekday, c.start_time, c.end_time, id
    ),

  remove: (db: SQLiteDatabase, id: number) =>
    db.runAsync('DELETE FROM schedule WHERE id = ?', id),
};
