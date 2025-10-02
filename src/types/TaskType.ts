export interface TaskType {
  id: number
  title: string;
  description: string;
  completed?: boolean;
  created_at?: Date;
  menu?: boolean;
}