export type Priority = 'alta' | 'media' | 'baja';

export interface Subject {
  id: number;
  name: string;
  teacher: string | null;
  room: string | null;
  color: string;
}
export type SubjectInput = Omit<Subject, 'id'>;

export interface Task {
  id: number;
  title: string;
  description: string | null;
  due_date: string; // YYYY-MM-DD
  priority: Priority;
  completed: number; // 0 | 1
  subject_id: number | null;
  subject_name?: string | null;
  subject_color?: string | null;
}
export type TaskInput = Omit<Task, 'id' | 'completed' | 'subject_name' | 'subject_color'>;

export interface ScheduleItem {
  id: number;
  subject_id: number;
  weekday: number; // 1 = Lunes ... 7 = Domingo
  start_time: string; // HH:MM
  end_time: string;
  subject_name?: string;
  subject_color?: string;
  room?: string | null;
}
export type ScheduleInput = Omit<ScheduleItem, 'id' | 'subject_name' | 'subject_color' | 'room'>;
