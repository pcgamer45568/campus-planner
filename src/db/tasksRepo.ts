import { type SQLiteDatabase } from 'expo-sqlite';
import { Task, TaskInput } from '../types';
import { todayStr } from '../utils/date';

const SELECT = `
  SELECT t.*, s.name AS subject_name, s.color AS subject_color
  FROM tasks t LEFT JOIN subjects s ON s.id = t.subject_id`;

export const tasksRepo = {
  getAll: (db: SQLiteDatabase) =>
    db.getAllAsync<Task>(`${SELECT} ORDER BY t.completed, t.due_date`),

  getUpcoming: (db: SQLiteDatabase, limit = 5) =>
    db.getAllAsync<Task>(`${SELECT} WHERE t.completed = 0 ORDER BY t.due_date LIMIT ?`, limit),

  getById: (db: SQLiteDatabase, id: number) =>
    db.getFirstAsync<Task>(`${SELECT} WHERE t.id = ?`, id),

  create: (db: SQLiteDatabase, t: TaskInput) =>
    db.runAsync(
      'INSERT INTO tasks (title, description, due_date, priority, subject_id) VALUES (?, ?, ?, ?, ?)',
      t.title, t.description, t.due_date, t.priority, t.subject_id
    ),

  update: (db: SQLiteDatabase, id: number, t: TaskInput) =>
    db.runAsync(
      'UPDATE tasks SET title=?, description=?, due_date=?, priority=?, subject_id=? WHERE id=?',
      t.title, t.description, t.due_date, t.priority, t.subject_id, id
    ),

  toggle: (db: SQLiteDatabase, id: number) =>
    db.runAsync('UPDATE tasks SET completed = 1 - completed WHERE id = ?', id),

  remove: (db: SQLiteDatabase, id: number) =>
    db.runAsync('DELETE FROM tasks WHERE id = ?', id),

  stats: async (db: SQLiteDatabase) => {
    const t = todayStr();
    const r = await db.getFirstAsync<{ pending: number; overdue: number; today: number }>(
      `SELECT
        COALESCE(SUM(CASE WHEN completed = 0 THEN 1 ELSE 0 END), 0) AS pending,
        COALESCE(SUM(CASE WHEN completed = 0 AND due_date < ? THEN 1 ELSE 0 END), 0) AS overdue,
        COALESCE(SUM(CASE WHEN completed = 0 AND due_date = ? THEN 1 ELSE 0 END), 0) AS today
       FROM tasks`, t, t);
    return r ?? { pending: 0, overdue: 0, today: 0 };
  },
};
